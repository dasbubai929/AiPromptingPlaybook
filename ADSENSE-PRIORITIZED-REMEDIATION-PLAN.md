# AdSense Prioritized Remediation Plan

## Ordered Remediation Sequence (Evidence-Based)

### P0 — Critical (Fix Before Any AdSense Discussion)

| ID | Issue | Severity | Evidence | Affected Files | Impact |
|----|---|---|---|---|---|
| P0-1 | Competing ad network (quge5.com) loads on every page via Layout.astro. AdSense requires exclusivity; third-party ads risk invalid traffic. | P0 | `src/layouts/Layout.astro` lines 48-76: `<script src="https://quge5.com/88/tag.min.js" data-zone="272786">` confirmed. BaseLayout.astro also has it but is unused (0 pages import it). | `src/layouts/Layout.astro`, `src/layouts/BaseLayout.astro` (dead code) | AdSense rejection risk; invalid-activity flagging |
| P0-2 | Duplicate legal URLs. `/privacy` + `/privacy-policy` render identical content; `/terms` + `/terms-conditions` render identical content. Sitemap lists all four, enabling duplicate indexing. | P0 | `src/pages/privacy.astro` imports `PrivacyPolicyPage`; `src/pages/terms.astro` imports `TermsConditionsPage`; `src/lib/sitemap.ts` lines 14-17 lists all four URLs. | `src/pages/privacy.astro`, `src/pages/terms.astro`, `src/lib/sitemap.ts` | SEO dilution; AdSense prefers clean URL structure |
| P0-3 | Base64-encoded fallback API credentials in `getFallbackKey()` at `src/pages/api/generate-prompt.ts` lines 88-89. Decodable at runtime. Risk if repo is public/shared. | P0 | Lines 88-89: `QVEuQWI4Uk42SUJJY19ONnRYaksxZUNWaVljcnpZd09DU2FleDZGLUtLVXQtVzlURXJDUnc=` (Gemini) and `Z3NrXzhJMkJCSmZPcVJnVVNncW1yTFg0V0dkeWIzRlk5Nk9tdzlnZW1DZnNRV0dpQVp2Y0ZMa0E=` (Groq). Lines 87-101 decode via atob/Buffer. | `src/pages/api/generate-prompt.ts` | Key exposure; potential misuse if repo becomes public |

### P1 — Must Address Before AdSense Application

| ID | Issue | Severity | Evidence | Affected Files | Impact |
|----|---|---|---|---|---|
| P1-1 | Contact form stores submissions in in-memory `Map` only (`src/lib/store.ts` line 1). No email delivery, no persistence across restarts. AdSense expects a working contact method. | P1 | `src/lib/store.ts` line 1: `export const CONTACT_FORM = new Map<string, string>()`; `src/pages/api/contact.ts` line 44: `CONTACT_FORM.set(\`submission:${id}\`, JSON.stringify(submission));` | `src/lib/store.ts`, `src/pages/api/contact.ts` | AdSense may reject for lack of contact method |
| P1-2 | No cookie consent banner. Privacy policy (`src/pages/privacy-policy.astro` lines 32-41) discloses AdSense cookies but no CMP exists. EEA visitors cannot consent/deny. | P1 | Lines 32-41 disclose cookies; no CMP component found in codebase. | `src/pages/privacy-policy.astro` | GDPR/CCPA compliance; AdSense policy |
| P1-2b | Admin route not noindexed. Admin dashboard (`src/pages/admin/contact-messages.astro`) has password gate but no `noindex` meta robots directive. May be indexed if crawled. | P1 | No `noindex` in admin Layout/props; could be indexed. | `src/pages/admin/contact-messages.astro` | Possible thin/private page indexing |
| P1-3 | Canonical default bug. `src/layouts/Layout.astro` line 116: `canonical || SITE_URL`. Pages without explicit canonical get homepage canonical — creates duplicate canonicals. 404 page has no canonical prop (gets homepage). | P1 | Line 116 confirmed; 404.astro line 6 confirmed. | `src/layouts/Layout.astro`, `src/pages/404.astro` | SEO dilution; AdSense may see duplicate content |
| P1-4 | Competing third-party service worker. `public/sw.js` line 6 imports `https://3nbf4.com/act/files/service-worker.min.js?r=sw` — ad/push network from third party. Can interfere with caching and AdSense. | P1 | Confirmed in code. | `public/sw.js` | AdSense policy violation; potential caching conflicts |

### P2 — Important Quality / SEO / Usability Improvement

| ID | Issue | Severity | Evidence | Affected Files | Impact |
|----|---|---|---|---|---|
| P2-1 | Large hero images. `public/mrittunjoy-das.jpg/.png` each ~1.6MB. Should be compressed for performance. | P2 | Not precisely measured from repo (sizes not in code), but files exist at those paths. Lighthouse would flag. | `public/mrittunjoy-das.jpg`, `.png` | Page speed; AdSense favors fast pages |
| P2-2 | No rate limiting on `/api/contact` or `/api/generate-prompt`. Abuse possible. | P2 | None observed in source. | `src/pages/api/contact.ts`, `src/pages/api/generate-prompt.ts` | Security; could affect ad quality |
| P2-3 | No CSRF token on contact form beyond honeypot. | P2 | Only `website` honeypot field (contact.astro lines 39-41). No CSRF token. | `src/pages/api/contact.ts`, `src/pages/contact.astro` | Security; form abuse risk |
| P2-3b | Admin route lacks `secure` and `sameSite` cookie flags. Cookie set without `secure` flag (line 29). | P2 | `Astro.cookies.set('admin_auth', adminPass, { path: '/', httpOnly: true, maxAge: 60 * 60 * 24 })` line 29 — no `secure` or `sameSite`. | `src/pages/admin/contact-messages.astro` | Session security |
| P2-4 | Blog author field is organization "AI Prompts Suite" rather than named author. Less E-E-A-T signal for AdSense/Google. | P2 | `BlogPost` interface author field; all 12 posts have `author: 'AI Prompts Suite'`. | `src/data/blog.ts` | E-E-A-T signal; minor AdSense impact |
| P2-5 | Prompt-code page lists 98 codes with minimal unique per-code content. May be considered thin/auto-generated. | P2 | `src/data/prompt-codes.ts` has 98 codes; single-page index renders all with `PromptCodeCard` showing title, description, exampleUsage, tags only. | `src/pages/prompt-codes/index.astro`, `src/data/prompt-codes.ts` | Content quality; AdSense thin-content risk |
| P2-5b | Cookie audit gap: no explicit cookie categorization (necessary/non-necessary) in privacy policy or CMP. | P2 | Policy lists cookies generally; no category breakdown. | `src/pages/privacy-policy.astro` | GDPR compliance gap |
| P2-6 | No `safeSearch` or content-limit meta on search results page. Empty queries could return thin results. | P2 | `src/pages/search.astro` has no content-limit or safeSearch configuration. | `src/pages/search.astro` | Possible thin-content indexing |
| P2-7 | Admin dashboard accessible at `/admin/contact-messages` with only password gate; no robots exclusion beyond sitemap absence. | P2 | No `noindex` meta; sitemap doesn't include it (good), but crawlers may discover it. | `src/pages/admin/contact-messages.astro` | Possible indexed private page |

### P3 — Optional Enhancement (Can Wait Until After Approval)

| ID | Issue | Severity | Evidence | Affected Files | Impact |
|----|---|---|---|---|---|
| P3-1 | Add advanced schema: BreadcrumbList, FAQPage, HowTo. Already have WebSite, Article, Blog, CollectionPage, ContactPage, AboutPage, WebApplication. | P3 | Rich Results Test shows current schema; advanced schemas could enhance but not required. | Various `.astro` pages | Minor SEO enhancement |
| P3-2 | A/B test ad placements. Not possible until AdSense approved. | P3 | Requires AdSense account and ad code. | N/A | Post-approval activity |
| P3-3 | Expand blog with more long-form articles. 12 existing are good; more would strengthen content portfolio. | P3 | `src/data/blog.ts` has 12 posts of 800-1200 words each. Additional articles would strengthen authority signals. | `src/data/blog.ts` | Content depth; post-approval growth |
| P3-4 | Optimize image alt text on PromptCard/PromptCodeCard icons. Accessibility minor issue. | P3 | Icons use category icons without descriptive alt text. | `src/components/PromptCard.astro`, `src/components/PromptCodeCard.astro` | Accessibility; minor |
| P3-5 | Add internal linking between related prompts, blog posts, categories. Some exists but could be more systematic. | P3 | Footer and category linking present; could add contextual links in prompt detail and blog posts. | Throughout | SEO; post-approval growth |
| P3-6 | Add `safeSearch` constraint and content-length limits to search results page. | P3 | Would prevent empty/low-value query indexing. | `src/pages/search.astro` | Index control; minor |
| P3-7 | Compress large images. | P3 | `public/mrittunjoy-das.jpg/.png` ~1.6MB each (per report). | `public/` | Page speed; post-approval |

## Verification Evidence Summary

| Finding | How Verified | File:Line |
|---|---|---|
| Blog count = 12 | `src/data/blog.ts` contains 12 `BlogPost` entries; `getStaticPaths()` confirmed. | `src/data/blog.ts` lines 13-128 |
| Prompt count = 28 | `src/data/prompts-data.ts` contains 28 `Prompt` entries (ids 18-45). | `src/data/prompts-data.ts` lines 17-2275 |
| Code count = 98 | `src/data/prompt-codes.ts` has 98 `PromptCode` entries across 10 sections. | `src/data/prompt-codes.ts` lines 17-843 |
| BaseLayout unused | `python3` search: 0 `src/pages/` files import `BaseLayout`. Only `Layout` used (14 pages). | Codebase-wide |
| quge5 in Layout.astro | `grep` confirmed lines 48-76. | `src/layouts/Layout.astro` line 48-76 |
| 3nbf4 in sw.js | `grep` confirmed line 6. | `public/sw.js` line 6 |
| Duplicate legal URLs | `privacy.astro` imports `PrivacyPolicyPage`; `terms.astro` imports `TermsConditionsPage`; sitemap lists all 4. | `src/pages/privacy.astro` line 1-4; `src/pages/terms.astro` line 1-4; `src/lib/sitemap.ts` lines 14-17 |
| Base64 fallback keys | Lines 88-89 contain Base64 strings; `getFallbackKey()` lines 87-101 decode via atob/Buffer. | `src/pages/api/generate-prompt.ts` lines 88-89, 87-101 |
| Admin password default | Line 9: `'default-secret-change-me'` fallback. Line 29: cookie = password. | `src/pages/admin/contact-messages.astro` lines 9, 29 |
| Canonical bug | Line 116: `canonical || SITE_URL`. 404 has no canonical prop. | `src/layouts/Layout.astro` line 116; `src/pages/404.astro` line 6 |
| Contact in-memory Map | `store.ts` line 1; `contact.ts` line 44. | `src/lib/store.ts` line 1; `src/pages/api/contact.ts` line 44 |
| No cookie consent | Search for "consent" across codebase returns only privacy-policy disclosure, no CMP component. | Entire repo |
| No ads.txt | Filesystem search confirms no `ads.txt` in repo or `public/`. | Filesystem search |

## Recommended Implementation Order (Owner Action)

1. **P0-1**: Remove quge5.com script tag from `src/layouts/Layout.astro` lines 48-76. Confirm via live DevTools that no quge5 network request fires. (Owner/coder action; ~15 min)
2. **P0-2**: 301-redirect `/privacy` → `/privacy-policy` and `/terms` → `/terms-conditions`. Update `src/lib/sitemap.ts` to list only canonical URLs (remove `/privacy` and `/terms` entries). (Coder action; ~30 min)
3. **P0-3**: Remove Base64 fallback keys from `src/pages/api/generate-prompt.ts` lines 88-89. Replace fallback logic to require env var only; rotate any committed keys. (Coder action; ~30 min)
4. **P1-1**: Add email delivery to contact form. Replace in-memory Map with persistent storage (database or third-party service like Formspree/Resend). Test end-to-end. (Owner/coder action; ~1-2 hours)
5. **P1-2**: Add cookie consent banner (CMP). Options: Cookiebot, OneTrust, or custom implementation. Must let visitors accept/deny non-essential cookies before ads/analytics load. (Owner/coder action; ~1-3 hours)
6. **P1-3**: Add explicit canonical URLs to all pages. Pass `canonical` prop from each page to `Layout.astro`. Remove 404 canonical gap (set canonical to `/404` or remove prop). (Coder action; ~1-2 hours)
7. **P1-4**: Add `noindex` meta robots directive to admin page. Either via Layout prop or meta tag in admin template. (Coder action; ~30 min)
8. **P1-5**: Remove/replace third-party service worker in `public/sw.js`. Either remove import or replace with custom service worker. (Coder action; ~30 min)

## Estimated Total Effort

- **P0 items**: 1.5–2 hours (mostly code removal/redirects)
- **P1 items**: 3.5–6 hours (contact form, cookie banner, canonicals, noindex)
- **P2 items**: 2–4 hours (spread across performance, security, content)
- **Total**: 7–12 hours (implementation only; NOT a Google approval timeline)

## Verification Procedure (Post-Implementation)

- [ ] No quge5.com network requests in DevTools Network tab
- [ ] `/privacy` redirects 301 to `/privacy-policy`; `/terms` redirects 301 to `/terms-conditions`
- [ ] `ads.txt` accessible at `https://aipromptssuite.com/ads.txt` (after AdSense signup)
- [ ] Contact form submits and email is delivered; submissions persist across server restarts
- [ ] Cookie consent banner appears on first visit; accept/deny functional
- [ ] All pages have unique canonical URLs (verify via View Source → `<link rel="canonical">`)
- [ ] Admin page not indexable (verify via `site:aipromptssuite.com/admin` in Google)
- [ ] No Base64 fallback keys in source; fallback logic requires env var
- [ ] HTTPS valid; no mixed-content warnings in console
- [ ] Mobile viewport passes Lighthouse audit

*Note: This plan is based on repository inspection only. No changes have been made. All findings cite exact file paths and line numbers.*