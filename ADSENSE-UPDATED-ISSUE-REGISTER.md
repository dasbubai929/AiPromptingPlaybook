# AdSense Updated Issue Register

Statuses after the autonomous remediation pass. Every "Resolved" item was verified
against a production build and/or runtime behavior, not just edited in source.
The original audit documents remain as historical references.

**Legend:** RESOLVED (fixed + verified) · RESOLVED (code) / OWNER (needs deploy) ·
BLOCKED (external dependency) · OPEN (recommended, not done)

| ID | Issue | Severity | Status | Evidence / Notes |
|----|-------|----------|--------|------------------|
| P0-1 | Competing `quge5.com` ad tag site-wide | P0 | **RESOLVED** | Tag removed from `Layout.astro`; `BaseLayout.astro` (dead code, also had it) deleted. No `quge5` refs in source/build. |
| P0-2 | Duplicate legal URLs (`/privacy`, `/terms`) | P0 | **RESOLVED** | 301 redirects to canonical pages; sitemap deduped; duplicate `sitemap-0.xml.ts` removed. Runtime 301 confirmed. |
| P0-3 | Base64-encoded fallback API keys | P0 | **RESOLVED (code) / OWNER (rotation)** | Keys removed from `generate-prompt.ts`; API fails closed (503). **Keys remain in public git history — owner must rotate.** |
| P1-1 | Contact form in-memory only (no persistence) | P1 | **RESOLVED (code) / OWNER (email)** | Persistent JSONL storage + validation + rate limit + CSRF + optional webhook. Runtime verified. Email delivery needs `CONTACT_WEBHOOK_URL`. |
| P1-2 | No cookie consent banner | P1 | **RESOLVED** | `CookieConsent.astro` added; Google Analytics gated behind acceptance. Runtime verified. |
| P1-3 | Canonical default bug (homepage canonical) | P1 | **RESOLVED** | Canonical now defaults to each page's own URL. Runtime verified on `/`, `/about`, `/prompts/*`. |
| P1-4 | Third-party `3nbf4.com` service worker | P1 | **RESOLVED** | `public/sw.js` deleted; no registration remains. |
| P1-5 | Admin route not noindexed / weak auth | P1 | **RESOLVED (code) / OWNER (env)** | `noindex` added; fail-closed auth, random UUID session, secure cookie flags, login rate limiting. `ADMIN_PASS` must be set in deploy env. |
| P2-1 | Large hero images (~1.6MB) | P2 | **RESOLVED** | Corrupted avatar regenerated: 8KB WebP + 37KB PNG; `<picture>` + dimensions; corrupted `.jpg` duplicate removed. |
| P2-2 | No rate limiting on APIs | P2 | **RESOLVED** | Per-IP sliding-window limiting on contact (5/min) and admin login (5/5min). |
| P2-3 | No CSRF protection beyond honeypot | P2 | **RESOLVED** | Origin/Referer same-origin check added (defense-in-depth over Astro's built-in cross-site POST protection + honeypot). |
| P2-3b | Admin cookie lacked `secure`/`sameSite` | P2 | **RESOLVED** | `HttpOnly` + `SameSite=Lax` + `Secure` (over HTTPS). Runtime header confirmed. |
| P2-4 | Blog author is org, not named | P2 | **OPEN (deferred)** | Left as organization to avoid fabricating author credentials; optional E-E-A-T enhancement. |
| P2-5 | Prompt-codes thin per-code content | P2 | **MITIGATED** | Single reference page (not 99 thin pages); added explanatory intro + how-to. Acceptable as a cheatsheet resource. |
| P2-5b | No cookie categorization in privacy policy | P2 | **RESOLVED** | Necessary/analytics/advertising categories + consent + contact-data disclosures added. |
| P2-6 | Search page thin/empty results indexing | P2 | **OPEN (minor)** | Search is a client-side utility page; low indexing value. Optional `noindex` for empty queries. |
| P3-1 | Advanced schema (BreadcrumbList/FAQPage/HowTo) | P3 | **OPEN** | Existing WebSite/Article/Blog/CollectionPage/ContactPage/AboutPage/WebApplication retained. Optional enhancement. |
| P3-2 | More long-form blog articles | P3 | **OPEN** | 12 existing posts are solid; growth opportunity, not a blocker. |
| P3-3 | Image alt text on card icons | P3 | **OPEN (minor)** | Decorative icons; low impact. |
| P3-4 | Systematic internal linking | P3 | **OPEN** | Some linking exists (related prompts, guides, footer); could be expanded. |
| P3-5 | Prerender static content pages | P3 | **OPEN (recommended)** | Home/about/contact/legal/prompt-codes are SSR; prerendering would improve TTFB/LCP and crawl reliability. Not done to avoid risk without live testing. |

## Newly discovered during this pass (added to project)

| ID | Issue | Severity | Status | Notes |
|----|-------|----------|--------|-------|
| NEW-1 | Repo is **PUBLIC**; committed API keys exposed in git history | P0 | **OWNER ACTION** | Remove-from-source is not enough; rotate the Gemini/Groq keys. Consider history scrubbing if the repo stays public. |
| NEW-2 | Founder avatar file was **corrupted** (invalid PNG signature) and 1.6MB | P2 | **RESOLVED** | Regenerated optimized WebP/PNG; format and size fixed. |
| NEW-3 | Duplicate sitemap endpoints (`sitemap.xml` + `sitemap-0.xml`) served identical content | P3 | **RESOLVED** | Consolidated to a single sitemap; robots.txt updated. |
| NEW-4 | Pre-existing type errors in `scripts/validate-content.ts` | P3 | **RESOLVED** | Fixed; `astro check` now 0 errors. |

## Owner-action summary (external dependencies)

1. Rotate exposed Gemini/Groq API keys (public repo history).
2. Set deployment env vars: `ADMIN_PASS`, `GEMINI_API_KEY`, `GROQ_API_KEY`, optional `CONTACT_WEBHOOK_URL`.
3. Create AdSense account → obtain publisher ID → add `public/ads.txt` → add ad code **after approval**.
4. Deploy the committed changes (not pushed by the agent).
5. Verify live HTTPS / no mixed content; submit to AdSense.
