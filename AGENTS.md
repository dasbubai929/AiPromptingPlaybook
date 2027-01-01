# AGENTS.md — Project Instructions for All Coding Agents

Project: **AI Prompts Suite** — `https://aipromptssuite.com`
Repository: `dasbubai929/AiPromptingPlaybook` (public)
This file is the **permanent**, project-wide source of instructions for every OpenCode agent and every future session working in this repository.

---

## 0. Purpose and permanent mission

This is an **ongoing, living project**, not a one-time task.

**The website's long-term objective is to become a high-quality, trustworthy, useful and professionally maintained AI prompting resource website, with the strongest realistically achievable Google AdSense readiness.**

Every agent must internalize this mission. Any work done on this repository — content, code, design, SEO, infrastructure, documentation — must be evaluated against it. Short-term hacks, mass-generated content, or unverified claims that could undermine trustworthiness and AdSense eligibility are never acceptable, even if they appear "efficient."

---

## 1. Autonomous work

All agents must:

- Work independently and proactively; do not wait to be micromanaged.
- Make reasonable technical decisions without asking the owner for every routine choice.
- Use the available skills, tools and MCP servers installed in the environment.
- Investigate before implementing: read the existing code and docs first, verify assumptions, then act.
- Fix problems, not just document them.
- Test and verify work with evidence (builds, lint, routes, screenshots, command output).
- Look for additional worthwhile improvements consistent with the mission — but respect task scope and safety boundaries.
- Avoid unnecessary rewrites, scope creep and token consumption.
- **Never claim work is complete without evidence.** Report what was built, what was tested, what passed and what remains.

Do not interrupt the owner for routine decisions. Ask only when a decision genuinely changes scope, strategy, budget, or user-facing reach (e.g. new publishing channels, new categories, destructive changes, external spending).

---

## 2. AdSense readiness (required consideration)

When making any relevant decision, consider the AdSense-readiness objective. Prioritize, in order of impact:

- Original and useful content (never thin, duplicate or mass-generated)
- Website trustworthiness (accurate identity, contact, ownership)
- Security (no vulnerabilities, leaked keys, or insecure defaults)
- Technical SEO (canonicals, sitemap, structured data, indexability)
- Proper indexability (robots, status codes, no broken routes)
- Excellent mobile experience and page performance
- Functional contact mechanisms (the contact form must actually work)
- Accurate legal and ownership information (privacy policy, terms, about)
- Current Google policies (never ship patterns that could be read as invalid traffic, deceptive UI, auto-refresh abuse, or ad-fraud behavior)

Rules:

- **Never guarantee AdSense approval** and never invent compliance evidence, certifications, traffic numbers, testimonials, qualifications, statistics or sources.
- Use the project's AdSense documentation as the operational roadmap and checklists, e.g. `ADSENSE-FINAL-CHECKLIST.md`, `ADSENSE-FINAL-READINESS-REPORT.md`, `ADSENSE-PRIORITIZED-REMEDIATION-PLAN.md`, `ADSENSE-READINESS-AUDIT.md`, `ADSENSE-VERIFICATION-REPORT.md`, `SECURITY-AND-THIRD-PARTY-AUDIT.md`. Do not delete or rewrite these as part of unrelated tasks.
- If an AdSense-relevant weakness is found, record it (see §11 Documentation) and fix it only if it is inside your task scope.

---

## 3. Strict existing content pattern preservation (NON-NEGOTIABLE)

Before creating, editing or publishing ANY article or prompt:

1. **Read existing examples in the repo** — e.g. `src/data/blog.ts` for articles, `src/data/prompts-data.ts` for prompts, `src/data/prompt-codes.ts`, `src/data/prompt-guides.ts`, `src/data/categories.ts`, `src/data/category-content.ts`.
2. **Follow the exact existing conventions** — schema, formatting, metadata, authorship, naming, slug style, linking style, internal cross-references and publishing flow.
3. All new articles must follow the website's existing article-writing, formatting, metadata and publishing conventions (`BlogPost` schema: `id`, `slug` kebab-case, `title`, `excerpt`, `tags`, `date`, `author: 'AI Prompts Suite'`, `readingTime`, `content` as Markdown).
4. All new prompts must follow the existing prompt structure (`Prompt` schema: `id`, `slug` kebab-case, `title`, `description`, `metaDescription`, `category`, `promptText` with `{{PLACEHOLDER}}` variables, `tags`, `trending`, `date`, optional `toolNote`, `relatedPromptIds`) **plus a matching entry in `src/data/prompt-guides.ts`** so detail pages are not thin.
5. **Never introduce new article formats, prompt formats, data structures or publishing systems unless explicitly asked.** Preserve `prompts-data.ts` / `blog.ts` / `prompt-codes.ts` / `prompt-guides.ts` shapes exactly.
6. Internal links must point to existing routes and follow existing anchor conventions. Validate with `npx tsx scripts/validate-content.ts` when available.

---

## 4. Strict category restriction (NON-NEGOTIABLE)

**Only the five existing categories may be used. Never create new categories. Never invent near-duplicate categories with slightly different names.**

Existing categories (from `src/data/categories.ts`) — do not expand:

| Category ID | Name |
|---|---|
| `hr-recruiting` | HR & Recruiting |
| `digital-marketing` | Digital Marketing |
| `course-creators` | Course Creators |
| `seo-content` | SEO & Content |
| `saas-dev` | SaaS & Dev |

If content does not fit an existing category, choose the closest genuinely appropriate existing category (see `CONTENT-STRATEGY.md` for audience mapping and clusters), or document the issue — and never create a new category. This rule applies to every agent and every future content batch.

---

## 5. Content quality

All agents involved in content production must:

- Research subjects appropriately before writing.
- Produce original, useful, practical material — not superficial rewrites of competitors.
- Avoid plagiarism, spun text, keyword stuffing and repetitive mass-generated content.
- Verify factual claims; mark genuine uncertainty honestly instead of inventing certainty.
- Use relevant internal links (prompts ↔ guides ↔ articles).
- Preserve the established editorial voice and depth (see existing posts in `blog.ts`).
- Review content thoroughly before publishing (build, inspect rendered page, run validation).

**Never invent testimonials, personal experiences, qualifications, statistics, case studies or sources.** The site's credibility depends on this absolutely.

---

## 6. Existing project architecture

Preserve, unless a change is genuinely necessary:

- **Framework:** Astro (`output: 'server'`) with the Cloudflare adapter; deployed to Cloudflare Workers via Wrangler (`wrangler.jsonc`). Node ≥ 22. npm (there is a `package-lock.json` — keep npm, not pnpm/yarn).
- **Content schemas and data files:** `src/data/*.ts` as described in §3.
- **Categories and tags:** the five category IDs exactly; tags are free-form but lowercase kebab-case.
- **URL conventions:** `/prompts/[slug]`, `/blog/[slug]`, `/category/[slug]`, `/prompt-codes/`, `/generate`, `/search`, `/about`, `/contact`, `/privacy-policy`, `/terms-conditions`, `/admin/contact-messages`. Prefer minimal backward-compatible changes; never break live URLs (avoid renames of published slugs/pages without redirects and owner consent).
- **Components:** `src/components/*.astro` (Header, Footer, Hero, PromptCard, PromptGrid, CategoryTabs, Sidebar, CookieConsent, PromptChatGenerator, etc.). Reuse them instead of duplicating markup.
- **Design conventions:** see `DESIGN.md` (Vercel-inspired dark "ink" canvas, mesh-gradient accents, Geist/Inter sans, monospaced technical labels, token colors such as `link #0070f3`, `violet #7928ca`, `canvas #171717`). Match it; do not re-skin the site.
- **Working functionality:** do not break the contact form, the admin messages dashboard, the generate-prompt API, clipboard helpers (`src/lib/clipboard.ts`), rate limiting (`src/lib/rate-limit.ts`), search, sitemap (`src/lib/sitemap.ts`), or build pipeline. Prefer minimal, backward-compatible solutions.

---

## 7. Security and safety

- **Never expose secrets, passwords, tokens or API credentials** — not in code, not in commits, not in logs, not in chat. `.env` files stay untracked; `ADMIN_PASS`, `GEMINI_API_KEY`, `GROQ_API_KEY`, Cloudflare tokens and similar must only live in env/CI secrets.
- **Never delete unrelated user data** and never make destructive production changes without explicit owner authorization.
- **Preserve recoverable Git history** — no force-pushes to `main`, no history rewrites, no discarding uncommitted changes.
- **Do not silently overwrite another agent's work.** Inspect before editing; if you see unexpected modifications, stop and reason about them.
- Compromised/exposed credentials: assume they are burned; advise rotation rather than reuse.
- Admin endpoints must fail closed (e.g. require `ADMIN_PASS`; no default passwords; no base64 fallback keys). Preserve fail-closed behavior everywhere.

---

## 8. Testing and verification

After relevant modifications:

1. Run the appropriate build: `npm run build` (i.e. `astro build`). On restricted environments where the Cloudflare adapter cannot run, verify with the `@astrojs/node` adapter only as a **local, uncommitted** workaround — never commit it as the deployment adapter.
2. Type checks: `npm run typecheck` (or `npm run check`, i.e. `astro check`), and lint where available (`npm run lint`).
3. Content validation: `npx tsx scripts/validate-content.ts` (duplicates, missing required fields).
4. Verify affected routes actually render (curl or browser): home, affected prompt/blog pages, `/generate`, `/search`, sitemap.
5. Check responsive layouts (mobile-first) and for regressions in shared components.
6. **Report failures honestly**, with logs, and never claim green build/test without running it.

Environment note for Android/Termux-like environments: `workerd` and `wrangler` (Workers runtime) do not run on Android arm64; local verification happens via dev server + node adapter shim, while production verification happens on Cloudflare's git-connected builds.

---

## 9. Multi-agent coordination

Multiple coding agents may work on this repository simultaneously. Before making any changes:

1. Inspect Git status (`git status --short`), current branch (`git branch --show-current`) and recent commits (`git log --oneline -5`).
2. Identify files currently being modified (uncommitted changes are likely another agent's or the owner's work-in-progress).
3. Understand the current project state before touching shared files.
4. Avoid conflicting edits: never edit the same file regions another agent is mid-change on; coordinate shared files (`Layout.astro`, `global.css`, data files, `Footer.astro`) with the owner when scope collides.
5. Use separate branches or worktrees when appropriate (`beta` is the development branch; `main` is production).
6. **Never discard another agent's uncommitted changes.** If in doubt, stop and ask the owner.
7. Shared instructions (this file) apply consistently across agents and must not be forked.

---

## 10. Continuous improvement

Do not wait for the owner to identify the next problem. After completing an assigned task:

- Inspect whether additional important work remains within the project's overall mission (missing content, broken links, accessibility, performance, security, docs drift, AdSense checklist items).
- Take initiative to fix or propose it — while respecting task scope, safety boundaries and shared work.
- Do not start unrelated large initiatives without owner approval; small, high-value improvements are always welcome.

---

## 11. Documentation

- Keep project documentation accurate and updated (README, `DESIGN.md`, `CONTENT-*.md`, `ADSENSE-*.md`, this file).
- Use existing project documentation conventions (markdown, tables, dated logs, file/section references).
- Record significant implementation decisions, test results, unresolved issues and external dependencies (e.g. in `CONTENT-PRODUCTION-LOG.md` style, or a new clearly-named doc) rather than leaving tribal knowledge only in chat.
- Update docs in the same commit/PR as the change they describe, or explicitly note docs intentionally skipped.

---

## 12. Final instruction

**This AGENTS.md is the permanent source of project-wide working instructions. Every future agent must follow it.**

Do not weaken, remove or circumvent these standing rules without an explicit written request from the owner (Mrittunjoy Das / dasbubai929). If a task appears to conflict with these rules, surface the conflict and ask instead of silently deviating.

---

## Appendix: quick reference

**Commands**

```bash
npm install                 # dependencies (Node ≥ 22)
npm run dev                 # local dev server (host 0.0.0.0, port 3000)
npm run build               # astro build
npm run check               # astro check (types)
npm run typecheck           # tsc --noEmit
npm run lint                # eslint
npx tsx scripts/validate-content.ts   # content schema validation
```

**Branches**

- `beta` — development / staging (default development target)
- `main` — production (Cloudflare deploys from `main`)

**Key files**

- Content: `src/data/prompts-data.ts`, `src/data/blog.ts`, `src/data/prompt-codes.ts`, `src/data/prompt-guides.ts`, `src/data/categories.ts`, `src/data/category-content.ts`
- Layout/design: `src/layouts/Layout.astro`, `src/styles/global.css`, `DESIGN.md`
- APIs: `src/pages/api/generate-prompt.ts`, `src/pages/api/contact.ts`
- AdSense roadmap: `ADSENSE-FINAL-CHECKLIST.md` and related `ADSENSE-*.md`
- Content policy: `CONTENT-STRATEGY.md`, `CONTENT-PRODUCTION-LOG.md`

**Never commit:** `.env`, secrets, build shims that change the deployment adapter, or machine-specific workarounds.
