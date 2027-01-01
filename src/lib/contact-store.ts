/**
 * Persistent, file-backed store for contact form submissions.
 *
 * Replaces the previous in-memory Map (which lost every message on restart).
 * Submissions are appended to a JSON Lines file so they survive server restarts
 * on any deployment with a writable filesystem (the current @astrojs/node
 * standalone target). Override the location with CONTACT_DATA_DIR.
 *
 * NOTE: On ephemeral/read-only filesystems (e.g. some serverless runtimes)
 * writes will fail; callers should treat a throw as "persist failed" and can
 * still forward the message via CONTACT_WEBHOOK_URL.
 */

import { promises as fs } from 'fs';
import path from 'path';

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  submittedAt: string;
  ip?: string;
}

const DATA_DIR = process.env.CONTACT_DATA_DIR || path.join(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'contact-submissions.jsonl');

async function ensureDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

/** Append a single submission. Throws if the filesystem is not writable. */
export async function saveSubmission(sub: ContactSubmission): Promise<void> {
  await ensureDir();
  await fs.appendFile(STORE_FILE, JSON.stringify(sub) + '\n', 'utf-8');
}

/** Read all submissions (newest handling is left to the caller). */
export async function listSubmissions(): Promise<ContactSubmission[]> {
  try {
    const raw = await fs.readFile(STORE_FILE, 'utf-8');
    const out: ContactSubmission[] = [];
    for (const line of raw.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      try {
        out.push(JSON.parse(trimmed));
      } catch {
        // skip malformed lines rather than failing the whole list
      }
    }
    return out;
  } catch {
    return [];
  }
}

/** Rewrite the whole store (used by delete/clear operations). */
async function rewriteFile(subs: ContactSubmission[]): Promise<void> {
  await ensureDir();
  const body = subs.map((s) => JSON.stringify(s)).join('\n');
  await fs.writeFile(STORE_FILE, body ? body + '\n' : '', 'utf-8');
}

/** Delete one submission by id. */
export async function deleteSubmission(id: string): Promise<void> {
  const subs = await listSubmissions();
  await rewriteFile(subs.filter((s) => s.id !== id));
}

/** Delete every submission. */
export async function clearAllSubmissions(): Promise<void> {
  await rewriteFile([]);
}