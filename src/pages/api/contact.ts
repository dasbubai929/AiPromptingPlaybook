import type { APIRoute } from 'astro';
import { saveSubmission, type ContactSubmission } from '../../lib/contact-store';
import { checkRateLimit } from '../../lib/rate-limit';
import { SITE_URL } from '../../consts';

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clientIp(request: Request): string {
  const fwd = request.headers.get('x-forwarded-for');
  return (fwd ? fwd.split(',')[0] : request.headers.get('x-real-ip') || '').trim() || 'unknown';
}

/**
 * Lightweight CSRF protection (defense-in-depth on top of Astro's built-in
 * cross-site POST protection): when an Origin or Referer header is present it
 * must match the host the request was addressed to, or the canonical site host.
 * This works for production, preview deployments, and local testing while still
 * rejecting genuinely cross-site origins. The honeypot field is a second layer.
 */
function originAllowed(request: Request): boolean {
  const header = request.headers.get('origin') || request.headers.get('referer');
  if (!header) return true; // Astro's built-in protection handles header-less cases
  try {
    const originHost = new URL(header).host;
    const requestHost = new URL(request.url).host;
    const siteHost = new URL(SITE_URL).host;
    return originHost === requestHost || originHost === siteHost;
  } catch {
    return false;
  }
}

export const POST: APIRoute = async ({ request }) => {
  try {
    // 1. CSRF origin check
    if (!originAllowed(request)) {
      return new Response(JSON.stringify({ error: 'Forbidden' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 2. Rate limiting: 5 submissions per minute per IP
    const ip = clientIp(request);
    if (checkRateLimit(`contact:${ip}`, 5, 60_000)) {
      return new Response(
        JSON.stringify({ error: 'Too many messages sent from this address. Please try again later.' }),
        { status: 429, headers: { 'Content-Type': 'application/json', 'Retry-After': '60' } }
      );
    }

    const formData = await request.formData();

    // 3. Honeypot: silently accept bot submissions without storing them
    const honeypot = formData.get('website');
    if (honeypot) {
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 4. Server-side validation
    const name = (formData.get('name')?.toString() || '').trim();
    const email = (formData.get('email')?.toString() || '').trim();
    const subject = (formData.get('subject')?.toString() || '').trim();
    const message = (formData.get('message')?.toString() || '').trim();

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: 'Missing required fields.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (name.length > 200 || email.length > 320 || message.length > 5000) {
      return new Response(JSON.stringify({ error: 'One or more fields exceed the allowed length.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (!EMAIL_RE.test(email)) {
      return new Response(JSON.stringify({ error: 'Please provide a valid email address.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const submission: ContactSubmission = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
      name,
      email,
      subject,
      message,
      submittedAt: new Date().toISOString(),
      ip,
    };

    // 5. Persist durably (survives restarts). A storage failure must not lose
    //    the message if a webhook is configured, so we attempt the webhook too.
    let persisted = false;
    try {
      await saveSubmission(submission);
      persisted = true;
    } catch (err) {
      console.error('Contact storage failed:', err);
    }

    // 6. Optional forwarding to an owner-configured endpoint (email service,
    //    Formspree, Resend, Slack/Discord webhook, etc.). No credentials are
    //    embedded; the owner supplies CONTACT_WEBHOOK_URL.
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'contact_form', submission }),
        });
      } catch (err) {
        console.error('Contact webhook delivery failed:', err);
      }
    }

    if (!persisted && !webhookUrl) {
      // Nothing was stored and nothing was forwarded — be honest about it.
      return new Response(
        JSON.stringify({ error: 'We could not process your message right now. Please email us directly.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(JSON.stringify({ success: true, message: 'Message sent successfully.' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: 'Server error. Please try again later.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};