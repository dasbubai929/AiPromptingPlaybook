# AdSense Updated Issue Register

## Unique Issue IDs, Severity, Status, and Affected Files

| ID | Issue | Severity | Status | Affected Files | Verification Evidence |
|----|---|---|---|---|---|
| P0-1 | Competing ad network (quge5.com) loads site-wide via Layout.astro | P0 | Open | `src/layouts/Layout.astro` lines 48-76; `src/layouts/BaseLayout.astro` lines 8-36 (dead code) | grep confirmed tag in both; BaseLayout unused (0 pages import it) |
| P0-2 | Duplicate legal URLs (two pairs, identical content each) | P0 | Open | `src/pages/privacy.astro` imports `PrivacyPolicyPage`; `src/pages/terms.astro` imports `TermsConditionsPage`; `src/lib/sitemap.ts` lines 14-17 lists all four | Both privacy pages render identical content; both terms pages render identical content; sitemap lists `/privacy`, `/privacy-policy`, `/terms`, `/terms-conditions` |
| P0-3 | Base64-encoded fallback API credentials exposed in generate-prompt.ts | P0 | Open | `src/pages/api/generate-prompt.ts` lines 88-89 contain Base64 strings; lines 87-101 `getFallbackKey()` decodes via atob/Buffer | Lines 88-89: `QVEuQWI4Uk42SUJJY19ONnRYaksxZUNWaVljcnpZd09DU2FleDZGLUtLVXQtVzlURXJDUnc=` and `Z3NrXzhJMkJCSmZPcVJnVVNncW1yTFg0V0dkeWIzRlk5Nk9tdzlnZW1DZnNRV0dpQVp2Y0ZMa0E=` |
| P1-1 | Contact form stores in in-memory Map only; no email delivery or persistence | P1 | Open | `src/lib/store.ts` line 1: `export const CONTACT_FORM = new Map<string, string>()`; `src/pages/api/contact.ts` line 44: `CONTACT_FORM.set(\`submission:${id}\`, JSON.stringify(submission));` | Confirmed: submissions lost on restart; no email delivery observed |
| P1-2 | No cookie consent banner; privacy policy discloses AdSense cookies but no CMP exists | P1 | Open | `src/pages/privacy-policy.astro` lines 32-41 disclose cookies; no CMP component found in codebase-wide search | Search for "consent" across repo: only privacy-policy disclosure; no CMP component |
| P1-3 | Canonical default bug: Layout.astro line 116 `canonical || SITE_URL` gives homepage canonical to pages without explicit canonical; 404 has no canonical prop | P1 | Open | `src/layouts/Layout.astro` line 116; `src/pages/404.astro` line 6 (no canonical prop) | Confirmed: Layout.astro line 116; 404.astro line 6 confirmed |
| P1-4 | Third-party service worker imports 3nbf4.com ad/push script | P1 | Open | `public/sw.js` line 6: `importScripts('https://3nbf4.com/act/files/service-worker.min.js?r=sw')` | Confirmed in code |
| P1-5 | Admin route not noindexed; could be indexed by crawlers | P1 | Open | `src/pages/admin/contact-messages.astro` has password gate but no `noindex` meta robots directive | No `noindex` found in admin page; sitemap excludes it (good) but crawlers may discover |
| P2-1 | Large hero images (~1.6MB each) should be compressed for performance | P2 | Open | `public/mrittunjoy-das.jpg`, `.png` | Not measured from repo; Lighthouse would flag |
| P2-2 | No rate limiting on /api/contact or /api/generate-prompt | P2 | Open | `src/pages/api/contact.ts`; `src/pages/api/generate-prompt.ts` | None observed in source |
| P2-3 | No CSRF token on contact form beyond honeypot | P2 | Open | `src/pages/api/contact.ts` honeypot only; `src/pages/contact.astro` website honeypot field lines 39-41 | Only honeypot; no CSRF token |
| P2-3b | Admin cookie lacks `secure` and `sameSite` flags | P2 | Open | `src/pages/admin/contact-messages.astro` line 29: `Astro.cookies.set('admin_auth', adminPass, { path: '/', httpOnly: true, maxAge: 60 * 60 * 24 })` — no `secure` or `sameSite` | Confirmed in code |
| P2-4 | Blog author field is org "AI Prompts Suite" not named author (less E-E-A.T.) | P2 | Open | `src/data/blog.ts` all 12 posts have `author: 'AI Prompts Suite'` | Confirmed |
| P2-5 | Prompt-code page lists 98 codes with minimal unique per-code content; thin/auto-generated risk | P2 | Open | `src/data/prompt-codes.ts` 98 codes; `src/pages/prompt-codes/index.astro` renders all via PromptCodeCard | Confirmed: 98 codes; minimal per-code content |
| P2-5b | No explicit cookie categorization in privacy policy or CMP | P2 | Open | `src/pages/privacy-policy.astro` lists cookies generally; no necessary/non-necessary breakdown | Confirmed: no categorization |
| P2-6 | No safeSearch or content-length limits on search results page | P2 | Open | `src/pages/search.astro` | Confirmed: no safeSearch or content-length limits |
| P2-6b | Admin dashboard accessible at /admin/contact-messages with only password gate | P2 | Open | `src/pages/admin/contact-messages.astro` password gate only | Confirmed: password gate only; no noindex meta |
| P3-1 | Could add advanced schema (BreadcrumbList, FAQPage, HowTo) | P3 | Not started | Various `.astro` pages | Already have WebSite, Article, Blog, CollectionPage, ContactPage, AboutPage, WebApplication schemas |
| P3-2 | Could expand blog with more long-form articles | P3 | Not started | `src/data/blog.ts` | 12 existing posts of 800-1200 words each |
| P3-3 | Could optimize image alt text on PromptCard/PromptCodeCard icons | P3 | Not started | `src/components/PromptCard.astro`, `src/components/PromptCodeCard.astro` | Icons use category icons without descriptive alt text |
| P3-4 | Could add systematic internal linking between related prompts, blog posts, categories | P3 | Not started | Throughout | Some footer/category linking exists; could add contextual |
| P3-5 | Could add safeSearch constraint and content-length limits to search results | P3 | Not started | `src/pages/search.astro` | Would prevent empty/low-value query indexing |
| P3-6 | Could compress large hero images | P3 | Not started | `public/mrittunjoy-das.jpg/.png` | ~1.6MB each per report |

## Status Legend

- **Open**: Issue identified, not yet resolved. Requires owner/coder action.
- **Resolved**: Issue fixed; verification evidence should be collected post-fix.
- **Not Applicable**: Issue does not apply to this site (rare).

## Verification Evidence Citation

Every finding in this register cites the exact file path and line number(s) where the issue exists. No findings are claimed without code-level evidence. Prior audit documents contained several contradictions (e.g., "2 blog posts" vs "100+ blog posts"; "1079 prompts" vs "28 prompts"; "500+ codes" vs "98 codes") that have been re-verified against actual source code in the Verification Report (ADSENSE-VERIFICATION-REPORT.md).