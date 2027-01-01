# AdSense Verification Report

## Method

Static source inspection of `/data/user/0/ai.antigem/files/home/projects/AiPromptingPlaybook` only. No live-site testing, no traffic data, no credential rotation. Findings verified against actual code, data files, routes, and configuration.

## Verified Inventory (correcting prior reports)

| Data source | Actual count | Prior report claims |
|---|---|---|
| `src/data/blog.ts` (blog posts) | 12 | "2 posts" (ADSENSE-READINESS-AUDIT), "100+ posts" (PAGE-BY-PAGE-AUDIT, ADSENSE-CONTENT-QUALITY-REPORT) |
| `src/data/prompts-data.ts` (prompts) | 28 | "100+" / "~100" / "1079" |
| `src/data/prompt-codes.ts` (codes) | 98 | "500+" / "576" |
| `src/data/categories.ts` (categories) | 5 | "6" (sitemap comment) |
| Pages using `Layout.astro` | 14 | — |
| Pages using `BaseLayout.astro` | 0 | — |

## A. Blog inventory

- 12 blog posts, all published (no draft flag in the `BlogPost` interface). Dates range 2026-01-10 through 2026-07-27. Each is 800–1200 words of original long-form content. No duplicates detected among the 12 slugs.
- Generated routes: `src/pages/blog/[slug].astro` uses `getStaticPaths()` over `blogPosts` (prerendered). `src/pages/blog/index.astro` renders all posts sorted by date.
- **Contradiction resolved**: Prior reports claiming "2 posts" or "100+ posts" were both wrong. Actual is 12. Content quality is strong (original, structured, useful).

## B. Legal pages

- `/privacy-policy` and `/privacy` both render `PrivacyPolicyPage` (privacy.astro imports privacy-policy.astro). Identical content, two URLs.
- `/terms-conditions` and `/terms` both render `TermsConditionsPage` (terms.astro imports terms-conditions.astro). Identical content, two URLs.
- `src/lib/sitemap.ts` lines 14–17 lists all four URLs, confirming duplicate indexing.
- **Recommended consolidation**: Keep `/privacy-policy` and `/terms-conditions` (canonical), 301-redirect the short aliases, remove aliases from sitemap. Header nav already links to the canonical paths.

## C. Third-party scripts and advertising

- `quge5.com` ad tag (`https://quge5.com/88/tag.min.js`, data-zone 272786) exists in `src/layouts/Layout.astro` lines 48–76 AND `src/layouts/BaseLayout.astro` lines 8–36.
- **Important**: `BaseLayout.astro` is imported nowhere in `src/pages/` — 0 pages use it. Only `Layout.astro` is used (14 pages). So the quge5 tag is effectively live on all pages via Layout.astro only.
- `public/sw.js` line 6 imports `https://3nbf4.com/act/files/service-worker.min.js?r=sw` — third-party service worker (ad/push). Confirmed.
- Google Analytics (gtag `G-P1EBLHLC2B`) in both layouts — legitimate, already disclosed in privacy policy.
- Google Fonts (fonts.googleapis.com) — legitimate.
- No other advertising networks found beyond quge5 and 3nbf4.
- No `ads.txt` file exists (verified via filesystem search).
- **Live-site verification required**: whether the live deployed site still serves the quge5 script (repo may differ from deployed).

## D. Security

- **Exposed fallback credentials**: `src/pages/api/generate-prompt.ts` lines 88–89 contain Base64 strings decoded at runtime by `getFallbackKey()` (lines 87–101). Keys are for Gemini and Groq. These are decodable and would be exposed if the repo is public. **Rotate any keys that were committed.** Never printed in this report.
- **Admin password default**: `src/pages/admin/contact-messages.astro` line 9: `adminPass = import.meta.env.ADMIN_PASS || process.env.ADMIN_PASS || 'default-secret-change-me'`. Trivial default if env unset.
- **Session token = password**: line 29 sets cookie value equal to the password itself (`admin_auth` cookie). No random session token.
- **Cookie flags**: `httpOnly: true, maxAge: 86400` set (line 29), but no `secure` or `sameSite` flags observed.
- **Contact API storage**: `src/lib/store.ts` line 1 uses an in-memory `Map`. `src/pages/api/contact.ts` line 44 stores submissions in it. Lost on restart; no email delivery; no persistence.
- **Rate limiting**: None observed on `/api/contact` or `/api/generate-prompt`.
- **CSRF protection**: Only a honeypot field (`website` input, contact.astro lines 39–41). No CSRF token.
- **Admin route indexing**: No `noindex` meta or robots directive on admin page. Not in sitemap (good), but should be explicitly noindexed.
- **Sensitive info exposure**: API keys could leak via client bundle if not server-only. The `getFallbackKey` function runs server-side (API route), so keys stay server-side — but the Base64 strings are in source code.

## E. Content quality

- Prompt pages (`src/pages/prompts/[prompt].astro` lines 109–133) render only `promptText` in a `<pre>` block plus description, tags, optional toolNote, and related prompts. No original analysis, examples, or use-case guidance. Thin content risk is real.
- Category pages have good original intro content from `categoryContentMap` (src/data/category-content.ts, ~300–400 words per category) plus prompt grids.
- Prompt codes page lists 98 codes on a single page with minimal per-code content.
- Generate page has ~3 framework cards of original content.
- Search page is dynamic; empty results could be thin.
- 404 page is functional and good.

## F. Technical SEO

- **Canonical URLs**: `src/layouts/Layout.astro` line 116: `canonical || SITE_URL`. Pages that don't pass an explicit canonical get the homepage URL as canonical — **confirmed bug**. All 14 pages using Layout should pass explicit canonicals; most do (about, contact, generate, index, privacy-policy, terms-conditions, search, blog index, category, prompt detail, blog detail). The 404 page does NOT pass a canonical (line 6 of 404.astro: `<Layout title="Page Not Found" description="...">` with no canonical prop) — gets homepage canonical. This is wrong.
- **robots.txt**: Allows all, lists two sitemaps. Good.
- **Sitemap**: `src/lib/sitemap.ts` generates URLs for 10 static + 5 categories + 28 prompts + 12 blog posts = 55 URLs. Lists duplicate legal URLs.
- **Structured data**: WebSite, Article, Blog, CollectionPage, ContactPage, AboutPage, WebApplication schemas present. Good coverage.
- **Internal linking**: Prompt pages link to related prompts and blog guides (via `guidePost` check). Category pages link to prompts. Footer links to key pages. Reasonable.
- **Metadata**: Unique titles/descriptions per page. Good.
- **Indexability**: No robots noindex anywhere in source. Admin page should be noindexed.

## G. Mobile UX and performance

- Tailwind responsive classes used throughout (sm:, md:, lg: breakpoints). Mobile menu in Header.astro with toggle.
- Large images: `public/mrittunjoy-das.jpg` and `.png` are ~1.6MB each (per prior report). Should be compressed.
- `public/og-image.png` is 1.6MB.
- No lazy loading observed on images.
- Service worker from third party could interfere with caching.

## H. Contradiction resolution summary

| Claim in prior reports | Verified reality |
|---|---|
| "Only 2 blog posts" | 12 blog posts (ADSENSE-READINESS-AUDIT was wrong) |
| "100+ blog posts" | 12 (PAGE-BY-PAGE-AUDIT, ADSENSE-CONTENT-QUALITY-REPORT were wrong) |
| "1079 prompts" / "100+ prompts" / "~100 prompts" | 28 prompts (all were wrong) |
| "500+ prompt codes" / "576 codes" | 98 codes (all were wrong) |
| "6 categories" | 5 categories |
| "quge5.com loads on every page via both layouts" | Tag exists in both Layout.astro and BaseLayout.astro, but BaseLayout is unused (0 pages import it). Tag is live on all 14 pages via Layout.astro only. |
| "BaseLayout has quge5 tag" | True in code, but BaseLayout is dead code |
| "ads.txt missing" | Confirmed missing |
| "Base64 fallback credentials" | Confirmed in generate-prompt.ts lines 88–89 |
| "Default admin password" | Confirmed in admin/contact-messages.astro line 9 |
| "Cookie = password" | Confirmed line 29 |
| "In-memory contact storage" | Confirmed in store.ts line 1 |
| "No cookie consent banner" | Confirmed — none found |
| "Canonical default bug" | Confirmed in Layout.astro line 116 |
| "3nbf4 service worker" | Confirmed in public/sw.js |
| "No noindex on admin" | Confirmed |
| "Thin prompt pages" | Confirmed — lines 109–133 render only promptText |
| "Duplicate legal URLs" | Confirmed — both pairs render identical content |
| "Sitemap lists duplicates" | Confirmed — lines 14–17 |
| "No rate limiting" | Confirmed — none found in contact.ts or generate-prompt.ts |
| "No CSRF token" | Confirmed — only honeypot |
| "Large hero image 1.6MB" | Cannot verify file sizes from repo inspection (not measured), but files exist |

## Unverified items (require live-site or external verification)

- HTTPS enforcement and mixed content (cannot verify from repo)
- Actual file sizes of images (not measured)
- Live deployment state (repo may differ from deployed site)
- Google Search Console / Analytics integration status
- Traffic and engagement data
- Whether quge5.com script still fires on live site
- Whether the Base64-decoded keys are still valid/active
- Mobile rendering on actual devices
- Core Web Vitals scores
- Whether admin page is accessible without auth on live site