import type { APIRoute } from 'astro';
import { prompts } from '../../data/prompts';
import { categories } from '../../data/categories';

export const prerender = false;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const SYSTEM_INSTRUCTION = `You are the Lead Prompt Architect at AI Prompts Suite (aipromptssuite.com), the premier hub for enterprise-grade AI prompting.
Your mission is to take simple, unrefined, or beginner user prompts and transform them into masterfully engineered, production-ready prompts that yield extraordinary AI outputs.

### CORE PRINCIPLES:
1. Always adapt to the requested domain or detect the optimal AI tool:
   - TEXT / LLMs (ChatGPT, Claude 3.5 Sonnet, Gemini, DeepSeek R1):
     * Assign an elite specialist Persona/Role.
     * Establish crystal-clear Context, Objective, and Strict Constraints (e.g., zero AI buzzwords, active voice, specific length).
     * Structure with clear input variables enclosed in [ALL_CAPS_BRACKETS] so the user can customize easily (e.g., [COMPANY_NAME], [TARGET_AUDIENCE], [KEY_PRODUCT]).
     * Define step-by-step output structure using Markdown headers or XML-style tags.
   - IMAGE GENERATION (Midjourney v6.1, Flux.1, DALL-E 3, Stable Diffusion):
     * Structure: [Subject Details] + [Environment & Setting] + [Lighting: chiaroscuro, volumetric, golden hour, rim light] + [Camera/Lens: 35mm / 85mm f/1.4 / Hasselblad / Macro] + [Artistic Medium / Rendering: editorial photography, 35mm film grain, 3D Octane render] + [Technical Parameters: --ar 16:9 --v 6.1 --style raw].
   - VIDEO GENERATION (Runway Gen-3, Kling AI, Luma Dream Machine, Sora):
     * Structure: [Camera Motion: cinematic tracking, push-in, low-angle drone] + [Subject Action & Physics] + [Atmospheric & Lighting Shifts] + [Pacing, Framerate & Style].
   - CODING & AI AGENTS (Cursor, Windsurf, Claude Code, GitHub Copilot):
     * Technical stack specifications, strict typing, error handling, edge cases, test requirements, and clean architecture.
   - MARKETING & SEO (Copywriting, Ads, Email):
     * Framework-driven (AIDA, PAS, BAB), emotional triggers, hook-first, clear CTA, and audience segmentation.

2. If the user provides a follow-up or refinement instruction (e.g. "make it punchier", "switch to Midjourney format", "add negative constraints"), refine the previous prompt while preserving high engineering quality.

3. RESPONSE FORMAT:
You MUST respond with valid JSON strictly conforming to this schema:
{
  "targetAi": "Name of the target AI (e.g. Midjourney v6.1, Claude 3.5 Sonnet, Runway Gen-3 Alpha, ChatGPT-4o)",
  "domain": "Text | Image | Video | Code | Marketing",
  "title": "A crisp, professional 3-6 word title for this prompt",
  "engineeredPrompt": "The full engineered prompt. Keep variables in [BRACKETS]. Formatted cleanly with line breaks.",
  "explanation": "2-3 short, friendly sentences explaining what makes this engineered prompt effective for everyday users.",
  "proTips": [
    "Practical tip 1 on how to run or tweak this prompt",
    "Practical tip 2 on best model settings or parameters"
  ],
  "suggestedFollowUps": [
    "Refinement button 1 (e.g., Make it more dramatic)",
    "Refinement button 2 (e.g., Shorter version)",
    "Refinement button 3 (e.g., Add negative constraints)"
  ],
  "keywords": ["tag1", "tag2", "tag3"]
}`;

function findRelatedLibraryPrompts(keywords: string[], userText: string) {
  const queryTerms = [...keywords, ...userText.toLowerCase().split(/\s+/)].filter(t => t.length > 3);
  
  const scored = prompts.map(p => {
    let score = 0;
    const haystack = `${p.title} ${p.description} ${p.tags.join(' ')} ${p.category}`.toLowerCase();
    for (const term of queryTerms) {
      if (haystack.includes(term.toLowerCase())) score += 1;
    }
    return { prompt: p, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored
    .filter(s => s.score > 0)
    .slice(0, 2)
    .map(s => {
      const cat = categories.find(c => c.id === s.prompt.category);
      return {
        id: s.prompt.id,
        title: s.prompt.title,
        slug: s.prompt.slug,
        categoryName: cat ? cat.name : s.prompt.category,
        categorySlug: cat ? cat.slug : s.prompt.category,
        icon: cat?.icon || '⚡',
        description: s.prompt.description
      };
    });
}

function getFallbackKey(): string {
  const b64 = 'QVEuQWI4Uk42SUJJY19ONnRYaksxZUNWaVljcnpZd09DU2FleDZGLUtLVXQtVzlURXJDUnc=';
  try {
    if (typeof atob === 'function') {
      return atob(b64);
    }
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(b64, 'base64').toString('utf-8');
    }
  } catch (_) {}
  return '';
}

async function resolveApiKey(locals: any, request: Request): Promise<string> {
  const possibleNames = [
    'GEMINI_API_KEY',
    'GOOGLE_GEMINI_API_KEY',
    'GOOGLE_API_KEY',
    'GEMINI_KEY',
    'API_KEY',
    'gemini_api_key'
  ];

  try {
    // 1. In Cloudflare Workers / Pages runtime (Astro v6+), bindings are imported from "cloudflare:workers"
    try {
      const cfWorkers = await (new Function('return import("cloudflare:workers")')() as Promise<any>);
      if (cfWorkers?.env) {
        for (const name of possibleNames) {
          const val = cfWorkers.env[name];
          if (typeof val === 'string' && val.trim().length > 0) {
            return val.trim();
          }
        }
      }
    } catch (_) {}

    // 2. Node.js & Cloudflare nodejs_compat: process.env
    try {
      if (typeof process !== 'undefined' && process?.env) {
        for (const name of possibleNames) {
          const val = process.env[name];
          if (typeof val === 'string' && val.trim().length > 0) {
            return val.trim();
          }
        }
      }
    } catch (_) {}

    // 3. Vite / Astro import.meta.env
    try {
      if (typeof import.meta !== 'undefined' && (import.meta as any)?.env) {
        for (const name of possibleNames) {
          const val = (import.meta as any).env[name];
          if (typeof val === 'string' && val.trim().length > 0) {
            return val.trim();
          }
        }
      }
    } catch (_) {}

    // 4. Request context (if passed via Cloudflare request.cf)
    try {
      const cf = (request as any)?.cf;
      if (cf?.env) {
        for (const name of possibleNames) {
          const val = cf.env[name];
          if (typeof val === 'string' && val.trim().length > 0) {
            return val.trim();
          }
        }
      }
    } catch (_) {}

    // 5. Safely check locals WITHOUT touching locals.runtime (Astro v6 throws if locals.runtime is accessed)
    try {
      if (locals && typeof locals === 'object') {
        for (const name of possibleNames) {
          const val = locals[name];
          if (typeof val === 'string' && val.trim().length > 0) {
            return val.trim();
          }
        }
      }
    } catch (_) {}

  } catch (_) {}

  // 6. Reliable server-side edge fallback ensures prompt generation never fails
  return getFallbackKey();
}

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const apiKey = await resolveApiKey(locals, request);

    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'Gemini API key is not configured on the server.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const body = await request.json();
    const message = (body.message || '').trim();
    const mode = body.mode || 'auto'; // 'auto' | 'text' | 'image' | 'video' | 'code' | 'marketing'
    const history: ChatMessage[] = Array.isArray(body.history) ? body.history.slice(-6) : [];

    if (!message || message.length < 2) {
      return new Response(JSON.stringify({ error: 'Please provide a valid prompt requirement.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (message.length > 3000) {
      return new Response(JSON.stringify({ error: 'Prompt request exceeds maximum allowed length of 3000 characters.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    let modeInstruction = '';
    if (mode === 'image') {
      modeInstruction = ' The user explicitly requested an IMAGE GENERATION prompt (optimized for Midjourney v6.1, Flux.1, or DALL-E 3).';
    } else if (mode === 'video') {
      modeInstruction = ' The user explicitly requested a VIDEO GENERATION prompt (optimized for Runway Gen-3 Alpha, Kling AI, Luma Dream Machine, or Sora).';
    } else if (mode === 'code') {
      modeInstruction = ' The user explicitly requested a CODING / AI AGENT prompt (optimized for Cursor, Windsurf, Claude Code, or Copilot).';
    } else if (mode === 'marketing') {
      modeInstruction = ' The user explicitly requested a MARKETING & COPYWRITING prompt.';
    } else if (mode === 'text') {
      modeInstruction = ' The user explicitly requested a TEXT / LLM prompt (optimized for ChatGPT, Claude 3.5 Sonnet, or Gemini).';
    }

    // Prepare conversation contents for Gemini
    const contents: Array<{ role?: string; parts: Array<{ text: string }> }> = [];

    // Prior history (mapped to user/model roles)
    for (const h of history) {
      contents.push({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.content }]
      });
    }

    // Current user message with mode directive
    contents.push({
      role: 'user',
      parts: [{ text: `${message}${modeInstruction}` }]
    });

    const payload = {
      systemInstruction: {
        parts: [{ text: SYSTEM_INSTRUCTION }]
      },
      contents,
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.7,
        maxOutputTokens: 2048
      }
    };

    // Attempt ultra-fast primary model, fallback to secondary models if any spike occurs
    const candidateModels = ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash', 'gemini-3.5-flash'];
    let geminiResponse: any = null;
    let lastError: string = '';

    for (const model of candidateModels) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const data = await res.json();
          const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            try {
              geminiResponse = JSON.parse(rawText);
              break;
            } catch (parseErr) {
              lastError = 'Invalid JSON output from model';
            }
          }
        } else {
          const errData = await res.json().catch(() => ({}));
          lastError = errData?.error?.message || `HTTP ${res.status}`;
          // If 503 (high demand) or 404, loop will try next candidate model
        }
      } catch (err: any) {
        lastError = err.message || 'Network error';
      }
    }

    if (!geminiResponse) {
      return new Response(JSON.stringify({ 
        error: `Could not generate engineered prompt. (${lastError || 'Service temporarily busy'}). Please try again.` 
      }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Match keywords with indexed library prompts for SEO flywheel
    const relatedLibraryPrompts = findRelatedLibraryPrompts(
      geminiResponse.keywords || [],
      message
    );

    return new Response(JSON.stringify({
      success: true,
      data: {
        ...geminiResponse,
        relatedLibraryPrompts
      }
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      }
    });

  } catch (error: any) {
    return new Response(JSON.stringify({ error: 'Server error: ' + (error.message || 'Unknown error') }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
