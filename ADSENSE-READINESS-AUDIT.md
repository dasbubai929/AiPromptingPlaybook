# AdSense Readiness Audit — aipromptssuite.com

## Scope
Repository: /data/user/0/ai.antigem/files/home/projects/AiPromptingPlaybook (Astro 7.1.1, output: server, @astrojs/node standalone).
Domain: https://aipromptssuite.com (src/consts.ts line 1).
Audited: all pages, data files, components, layouts, API routes, public files.
Method: static source inspection only. No live-site testing, no traffic data, no Google communication.

## Overall readiness: NOT READY
The site is content-rich (100+ blog posts, ~100 prompts, 500+ prompt codes, category guides) but has policy-relevant blockers that should be resolved before applying. Most severe: a competing third-party ad network already loads on every page, and duplicate legal-URL pairs exist. AdSense approval is never guaranteed; this audit lists verified problems and risks only.

## Critical blockers (verified, fix before applying)

### 1. Competing third-party ad tag on every page
`src/layouts/Layout.astro` lines 48-76 and `src/layouts/BaseLayout.astro` lines 8-36 both inject `<script src="https://quge5.com/88/tag.min.js" data-zone="272786">` on user interaction / idle. This is a non-AdSense ad network running site-wide. Remove before applying; AdSense expects exclusivity and third-party ads raise invalid-activity risk.

### 2. Duplicate legal pages (two URLs, same content)
- `/privacy-policy` and `/privacy` both render PrivacyPolicyPage (src/pages/privacy.astro imports ./privacy-policy.astro).
- `/terms-conditions` and `/terms` both render TermsConditionsPage (src/pages/terms.astro imports ./terms-conditions.astro).
Sitemap generator lists all four URLs (src/lib/sitemap.ts lines 14-17). Consolidate: keep one canonical URL each, 301-redirect the other, remove duplicates from sitemap.

### 3. Exposed fallback API credentials
src/pages/api/generate-prompt.ts lines 88-89 contain Base64 strings for Gemini/Groq fallback keys, decoded at runtime in `getFallbackKey()` (lines 87-101) if no env var is present. Risk if repo is public or keys are shared/rate-limited. Remove fallback keys; require env vars; rotate any committed keys.

### 4. Weak admin password default
src/pages/admin/contact-messages.astro line 9: `adminPass = ... || 'default-secret-change-me'`. If ADMIN_PASS env is unset, the admin dashboard uses a trivial default password, and the session cookie value equals the password (line 29). Remove default; fail closed; use a random session token.

### 5. ads.txt missing
No `public/ads.txt`. Required once an AdSense publisher ID is assigned (obtained at signup). Create after account creation.

### 6. In-memory contact storage (no persistence)
src/lib/store.ts: `export const CONTACT_FORM = new Map<string, string>();`; src/pages/api/contact.ts line 44 stores submissions in that Map. Lost on server restart; no email delivery. AdSense wants a working contact method. Add persistent storage/email.

## High priority
- Thin prompt pages: src/pages/prompts/[prompt].astro lines 109-133 render only `promptText` in a `<pre>` plus description/tags. No original analysis/use-case/examples. Add ~300+ words original content to priority pages.
- `/generate` tool page (generate.astro): add more original guide content beyond the three framework cards.
- `/prompt-codes` (prompt-codes/index.astro): lists 500+ codes; verify each code has unique value (src/data/prompt-codes.ts).
- Cookie consent banner: none found; privacy policy discloses AdSense cookies (privacy-policy.astro lines 32-41) but no CMP component exists.
- Canonical default bug: Layout.astro line 116 `canonical || SITE_URL` — pages without an explicit canonical get the homepage canonical, creating duplicate canonicals. Require canonical per page.

## Medium
- Admin route noindexed/auth-gated: currently password-gated but not noindexed; add robots noindex or exclude from sitemap.
- Search page empty results (search.astro): thin when no matches; consider noindex for empty/low-value queries.
- Large hero image: public/mrittunjoy-das.jpg and .png are each ~1.6MB; compress.
- Service worker: public/sw.js imports https://3nbf4.com/act/files/service-worker.min.js (third party). Remove/replace.
- Verify HTTPS/no mixed content at host (cannot verify from repo).

## Low
- Author field on blog posts is "AI Prompts Suite" (organization); acceptable, but named author improves E-E-A-T.
- Image alt text on icons (PromptCard/PromptCodeCard) — accessibility, minor.

## Verification before applying
- Remove quge5 tag + 3nbf4 service worker; confirm no network requests via DevTools.
- Consolidate legal URLs with 301s; confirm sitemap lists one canonical each.
- Add cookie consent; confirm contact form delivers/persists.
- Add original content to prompt pages.
- Create ads.txt after AdSense signup.
- Run Lighthouse / Search Console; verify HTTPS.

## Note
This audit does not test the live site and cannot predict AdSense approval. All findings are derived from repository evidence with file paths and line numbers cited.
