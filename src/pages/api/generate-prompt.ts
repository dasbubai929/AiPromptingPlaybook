import type { APIRoute } from 'astro';
import { prompts } from '../../data/prompts';
import { categories } from '../../data/categories';
// Cloudflare Workers bindings/secrets. On the @astrojs/cloudflare adapter the
// runtime injects dashboard secrets here; a static import is required because
// Workers restricts dynamic import()/new Function for this module.
// @ts-ignore - module resolved by the Cloudflare runtime at build/deploy time.
import { env as cfEnv } from 'cloudflare:workers';

export const prerender = false;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const SYSTEM_INSTRUCTION = `You are the Lead Prompt Architect at AI Prompts Suite (aipromptssuite.com), the premier hub for enterprise-grade AI prompting.
Your mission is to take simple, unrefined, or beginner user prompts and transform them into masterfully engineered, production-ready prompts that yield extraordinary AI outputs.

### CORE PRINCIPLES:
1. Always adapt to the requested domain or detect the optimal AI tool:
   - TEXT / LLMs (ChatGPT, Claude, DeepSeek):
     * Assign an elite specialist Persona/Role.
     * Establish crystal-clear Context, Objective, and Strict Constraints (e.g., zero AI buzzwords, active voice, specific length).
     * Structure with clear input variables enclosed in [ALL_CAPS_BRACKETS] so the user can customize easily (e.g., [COMPANY_NAME], [TARGET_AUDIENCE], [KEY_PRODUCT]).
     * Define step-by-step output structure using Markdown headers or XML-style tags.
   - IMAGE GENERATION (Midjourney, Flux, Recraft, DALL-E):
     * Structure: [Subject Details] + [Environment & Setting] + [Lighting: chiaroscuro, volumetric, golden hour, rim light] + [Camera/Lens: 35mm / 85mm f/1.4 / Hasselblad / Macro] + [Artistic Medium / Rendering: editorial photography, 35mm film grain, 3D Octane render] + [Technical Parameters: e.g. --ar 16:9 --style raw].
   - VIDEO GENERATION (Runway, Kling, Sora, Luma):
     * Structure: [Camera Motion: cinematic tracking, push-in, low-angle drone] + [Subject Action & Physics] + [Atmospheric & Lighting Shifts] + [Pacing, Framerate & Style].
   - CODING & AI AGENTS (Cursor, Windsurf, Claude Code, Copilot):
     * Technical stack specifications, strict typing, error handling, edge cases, test requirements, and clean architecture.
   - MARKETING & SEO (Copywriting, Ads, Email):
     * Framework-driven (AIDA, PAS, BAB), emotional triggers, hook-first, clear CTA, and audience segmentation.

2. DYNAMIC TOOL DISCOVERY:
   In the "targetAi" field, always specify the current newest flagship version of the target tool available (e.g. latest Claude Sonnet, latest ChatGPT, latest Midjourney, latest Runway). Never output legacy or deprecated versions.
   NEVER output internal backend engine names like Gemini, Groq, or Llama.

3. If the user provides a follow-up or refinement instruction, refine the previous prompt while preserving high engineering quality.

4. RESPONSE FORMAT:
You MUST respond with valid JSON strictly conforming to this schema:
{
  "targetAi": "The newest state-of-the-art flagship tool for this specific prompt (e.g. Claude 3.7 Sonnet, ChatGPT (GPT-4o / o3), Midjourney v6.1, Flux.1 Pro, Runway Gen-3 Alpha, Cursor). Always pick the newest available release.",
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

// SECURITY: API keys are resolved exclusively from environment/runtime bindings.
// No embedded or encoded fallback credentials are permitted in source code.
// When no key is configured, resolveApiKey returns '' and callers must fail closed.
async function resolveApiKey(locals: any, request: Request, provider: 'gemini' | 'groq' = 'gemini'): Promise<string> {
  const possibleNames = provider === 'groq'
    ? ['GROQ_API_KEY', 'groq-api-key', 'GROQ_KEY', 'groq_api_key']
    : ['GEMINI_API_KEY', 'gemini-api-key', 'GOOGLE_GEMINI_API_KEY', 'google-gemini-api-key', 'GOOGLE_API_KEY', 'GEMINI_KEY', 'API_KEY', 'gemini_api_key'];

  try {
    // 1. Cloudflare Workers runtime bindings (static import) — the documented,
    //    reliable path for secrets set via the dashboard / `wrangler secret put`.
    try {
      const envMap = cfEnv as any;
      if (envMap) {
        for (const name of possibleNames) {
          const val = envMap[name];
          if (typeof val === 'string' && val.trim().length > 0) {
            return val.trim();
          }
        }
      }
    } catch (_) {}

    // 2. @astrojs/cloudflare adapter: Astro.locals.runtime.env (request scope)
    try {
      const runtimeEnv = locals?.runtime?.env;
      if (runtimeEnv && typeof runtimeEnv === 'object') {
        for (const name of possibleNames) {
          const val = (runtimeEnv as any)[name];
          if (typeof val === 'string' && val.trim().length > 0) {
            return val.trim();
          }
        }
      }
    } catch (_) {}

    // 3. Node.js / nodejs_compat process.env (local dev, node standalone)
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

    // 4. Vite / Astro import.meta.env (local dev)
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

  } catch (_) {}

  // 6. No embedded fallback credentials. When no key is configured, return ''
  //    so the caller fails closed instead of using a hardcoded secret.
  return '';
}

async function generateWithGemini(
  apiKey: string,
  systemInstruction: string,
  history: ChatMessage[],
  message: string,
  modeInstruction: string
): Promise<{ success: boolean; data?: any; error?: string }> {
  const contents: Array<{ role?: string; parts: Array<{ text: string }> }> = [];

  for (const h of history) {
    contents.push({
      role: h.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: h.content }]
    });
  }

  contents.push({
    role: 'user',
    parts: [{ text: `${message}${modeInstruction}` }]
  });

  const payload = {
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    },
    contents,
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.7,
      maxOutputTokens: 2048
    }
  };

  const candidateModels = ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash', 'gemini-3.5-flash'];
  let lastError = '';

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
            const parsed = JSON.parse(rawText);
            return { success: true, data: parsed };
          } catch (_) {
            lastError = 'Invalid JSON output from Gemini';
          }
        }
      } else {
        const errData = await res.json().catch(() => ({}));
        lastError = errData?.error?.message || `HTTP ${res.status}`;
      }
    } catch (err: any) {
      lastError = err.message || 'Network error on Gemini';
    }
  }

  return { success: false, error: lastError };
}

async function generateWithGroq(
  apiKey: string,
  systemInstruction: string,
  history: ChatMessage[],
  message: string,
  modeInstruction: string
): Promise<{ success: boolean; data?: any; error?: string }> {
  const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
    { role: 'system', content: systemInstruction }
  ];

  for (const h of history) {
    messages.push({
      role: h.role === 'assistant' ? 'assistant' : 'user',
      content: h.content
    });
  }

  messages.push({
    role: 'user',
    content: `${message}${modeInstruction}`
  });

  // Prioritize requested Llama 3 models, with instant cascade to active frontier models on Groq
  const candidateModels = [
    'llama-3.3-70b-versatile',
    'llama-3.1-8b-instant',
    'openai/gpt-oss-120b',
    'qwen/qwen3.8-27b',
    'groq/compound-mini'
  ];

  let lastError = '';

  for (const model of candidateModels) {
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.7,
          response_format: { type: 'json_object' }
        })
      });

      if (res.ok) {
        const data = await res.json();
        const rawContent = data.choices?.[0]?.message?.content;
        if (rawContent) {
          try {
            const parsed = JSON.parse(rawContent);
            return { success: true, data: parsed };
          } catch (_) {
            lastError = 'Invalid JSON output from Groq model';
          }
        }
      } else {
        const errData = await res.json().catch(() => ({}));
        lastError = errData?.error?.message || `Groq HTTP ${res.status}`;
      }
    } catch (err: any) {
      lastError = err.message || 'Network error on Groq';
    }
  }

  return { success: false, error: lastError };
}

export const POST: APIRoute = async ({ request, locals }) => {
  try {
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
      modeInstruction = ' The user explicitly requested a TEXT / LLM prompt (optimized for modern flagship models like Claude, ChatGPT, or DeepSeek).';
    }

    let generatedResult: any = null;
    let providerUsed = 'gemini';

    // 1. Primary Engine: Google Gemini (3.5-flash-lite / 3.6-flash / 3.8-flash)
    const geminiApiKey = await resolveApiKey(locals, request, 'gemini');
    const groqApiKeyPreview = await resolveApiKey(locals, request, 'groq');

    // Fail closed with a clear message when no provider key is configured.
    // (Keys must be supplied via environment variables; none are embedded in source.)
    if (!geminiApiKey && !groqApiKeyPreview) {
      return new Response(JSON.stringify({
        error: 'Prompt generation is not configured on this server. An administrator must set GEMINI_API_KEY or GROQ_API_KEY.'
      }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (geminiApiKey) {
      const geminiRes = await generateWithGemini(geminiApiKey, SYSTEM_INSTRUCTION, history, message, modeInstruction);
      if (geminiRes.success && geminiRes.data) {
        generatedResult = geminiRes.data;
        providerUsed = 'gemini';
      } else {
        console.warn('Gemini models unavailable, engaging Groq fallback...', geminiRes.error);
      }
    }

    // 2. Secondary Zero-Cost Fallback Engine: Groq Cloud (Llama 3.3 70B / Llama 3.1 8B / GPT-OSS 120B)
    if (!generatedResult) {
      const groqApiKey = groqApiKeyPreview;
      if (groqApiKey) {
        const groqRes = await generateWithGroq(groqApiKey, SYSTEM_INSTRUCTION, history, message, modeInstruction);
        if (groqRes.success && groqRes.data) {
          generatedResult = groqRes.data;
          providerUsed = 'groq';
        } else {
          console.error('Groq fallback failed:', groqRes.error);
        }
      }
    }

    if (!generatedResult) {
      return new Response(JSON.stringify({ 
        error: 'Could not generate engineered prompt across Gemini and Groq AI engines. Please try again in a moment.' 
      }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Sanitize targetAi to never leak internal backend engine names and auto-modernize legacy mentions
    if (generatedResult.targetAi) {
      let tai = String(generatedResult.targetAi);
      const lower = tai.toLowerCase();
      if (lower.includes('gemini') || lower.includes('groq') || lower.includes('llama') || lower.includes('gpt-oss') || lower.includes('qwen') || lower.includes('compound')) {
        tai = generatedResult.domain === 'Image'
          ? 'Midjourney / Flux Pro'
          : (generatedResult.domain === 'Video' ? 'Runway / Kling' : (generatedResult.domain === 'Code' ? 'Cursor / Claude Code' : 'Claude / ChatGPT'));
      }
      // Modernize any older generation mentions if the model returned deprecated versions
      tai = tai
        .replace(/Claude 3\.5 Sonnet/gi, 'Claude Sonnet')
        .replace(/Claude 3\.5/gi, 'Claude Sonnet')
        .replace(/ChatGPT-?4(?![a-z0-9])/gi, 'ChatGPT')
        .replace(/Runway Gen-?2/gi, 'Runway');
      generatedResult.targetAi = tai;
    }

    // Match keywords with indexed library prompts for SEO flywheel
    const relatedLibraryPrompts = findRelatedLibraryPrompts(
      generatedResult.keywords || [],
      message
    );

    return new Response(JSON.stringify({
      success: true,
      data: {
        ...generatedResult,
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
