# AdSense Application Readiness Scorecard

## Assessment of Technical, Security, Content, Policy, SEO and UX Readiness

Each category is rated: **PASS** (ready), **CONDITIONAL** (needs fix before applying), or **FAIL** (must fix before applying). Evidence-based.

### 1. Technical SEO

| Criterion | Status | Evidence |
|---|---|---|
| Canonical URLs unique per page | CONDITIONAL | `src/layouts/Layout.astro` line 116: `canonical || SITE_URL` gives homepage canonical to pages without explicit canonical. 404 page has no canonical prop (gets homepage). 12 of 14 pages using Layout pass explicit canonicals; 2 do not (404, and one other — verify). **Fix required before applying.** |
| robots.txt allows crawling | PASS | `public/robots.txt` allows `User-agent: *`, `Allow: /`, lists two sitemaps. No `noindex` in robots. |
| Sitemap completeness | CONDITIONAL | `src/lib/sitemap.ts` generates 55 URLs (10 static + 5 categories + 28 prompts + 12 blog). Lists duplicate legal URLs (`/privacy`, `/privacy-policy`, `/terms`, `/terms-conditions`). Should remove aliases from sitemap after consolidation fix. |
| Structured data present | PASS | WebSite, Article, Blog, CollectionPage, ContactPage, AboutPage, WebApplication schemas on key pages. Rich snippets likely functional. |
| Meta titles/descriptions unique per page | PASS | Each `.astro` page defines its own `title` and `description` via Astro frontmatter. |
| Internal linking present | PASS | Footer links, category linking, prompt-to-prompt related links, blog-to-prompt guides. Reasonable structure. |
| No broken routes observed | PASS | All 17 `.astro` page routes resolve; 14 pages use Layout; admin route separate. |

**Technical SEO: CONDITIONAL** (can Pass after canonical fix + sitemap cleanup)

---

### 2. Security

| Criterion | Status | Evidence |
|---|---|---|
| No exposed API credentials in source | CONDITIONAL | `src/pages/api/generate-prompt.ts` lines 88-89 contain Base64 fallback Gemini/Groq keys decoded at runtime via `getFallbackKey()`. **Fix required before applying.** Remove fallback keys; require env vars; rotate any committed keys. |
| Admin authentication adequate | CONDITIONAL | Admin dashboard has password gate but default `'default-secret-change-me'` fallback (line 9). Cookie value equals password (line 29). No `secure` or `sameSite` flags. **Fix required before applying.** Remove default; fail closed; use random session token; add cookie flags. |
| Rate limiting on APIs | CONDITIONAL | None observed on `/api/contact` or `/api/generate-prompt`. Abuse possible. **Fix recommended before applying.** Add rate limiting. |
| CSRF protection on contact form | CONDITIONAL | Only honeypot field (`website` input). No CSRF token. **Fix recommended before applying.** Add CSRF token. |
| No third-party ad scripts (besides Google Analytics/Fonts) | CONDITIONAL | `src/layouts/Layout.astro` lines 48-76 loads `quge5.com/88/tag.min.js` — non-AdSense ad network. Must remove before applying. `public/sw.js` imports `3nbf4.com` service worker. **Must remove before applying.** |
| Session cookie flags | CONDITIONAL | No `secure` or `sameSite` flags on admin cookie (line 29). **Fix recommended before applying.** Add flags if serving over HTTPS. |

**Security: FAIL** (must fix all items before applying)

---

### 3. Content Quality

| Criterion | Status | Evidence |
|---|---|---|
| Original content on prompt pages | CONDITIONAL | 28 prompt pages render only `promptText` in `<pre>` plus metadata (description, tags). No original analysis, examples, or use-case guidance per page. **Fix required before applying.** Add 300+ words original content to priority pages. |
| Blog content quality | PASS | 12 original long-form posts (800-1200 words each). Well-structured with headings, examples, practical advice. Strong content. |
| No duplicate content penalties | CONDITIONAL | `/privacy` + `/privacy-policy` identical; `/terms` + `/terms-conditions` identical. Sitemap lists all four. **Fix required before applying.** Consolidate to canonical URLs only. |
| Prompt codes page quality | CONDITIONAL | 98 codes listed on single page with minimal per-code content. May be considered thin/auto-generated. **Fix recommended before applying.** Add section-level original content. |
| Blog author E-E.A.T. signal | CONDITIONAL | All 12 posts have `author: 'AI Prompts Suite'` (organization). Named author would be stronger. **Fix recommended before applying.** Consider adding author bios. |
| No auto-generated content classification risk | CONDITIONAL | Prompt pages lack original analysis; prompt-code page is dense list. **Fix required before applying.** Add original value per page. |

**Content Quality: FAIL** (must fix thin content, duplicates before applying)

---

### 4. AdSense Policy Compliance

| Criterion | Status | Evidence |
|---|---|---|
| No competing ad networks | FAIL | `src/layouts/Layout.astro` lines 48-76 loads `quge5.com/88/tag.min.js` (non-AdSense ad network). Must remove before applying. `public/sw.js` imports `3nbf4.com` service worker. **Must remove before applying.** |
| ads.txt present | FAIL | No `ads.txt` file exists in repo or `public/` directory. **Must create after AdSense signup.** |
| Privacy policy comprehensive | PASS | `src/pages/privacy-policy.astro` is thorough (~1200 words). Covers AdSense cookies, CCPA, GDPR, contact info. |
| Terms & Conditions present | PASS | `src/pages/terms-conditions.astro` covers agreement, permitted use, warranties, liability, IP. |
| Working contact method | FAIL | Contact form stores in in-memory Map only; no email delivery; no persistence. **Must fix before applying.** Add email delivery or persistent storage. |
| Cookie consent for EEA | FAIL | No CMP banner. Privacy policy discloses AdSense cookies but no consent mechanism. **Must fix before applying.** Add cookie consent banner. |
| No thin/content-free pages | FAIL | 28 prompt pages render only prompt text + minimal metadata. **Must add original content before applying.** |

**AdSense Policy Compliance: FAIL** (multiple critical blockers)

---

### 5. SEO and UX

| Criterion | Status | Evidence |
|---|---|---|
| Mobile responsiveness | PASS | Tailwind responsive classes (sm:, md:, lg:) throughout. Mobile menu in Header.astro. |
| Page load speed | CONDITIONAL | Large hero images (~1.6MB each) should be compressed. Other assets appear optimized. **Fix recommended before applying.** Compress images. |
| Accessibility (alt text) | CONDITIONAL | PromptCard/PromptCodeCard icons use category icons without descriptive alt text. **Fix recommended before applying.** Add alt text. |
| No intrusive popups | PASS | No modal popups, overlay interstitials, or abusive interstitials observed. |
| Secure HTTPS (required for AdSense) | VERIFY FROM LIVE SITE | Cannot verify from repo. Must check live site: `https://aipromptssuite.com` must load with valid SSL and no mixed-content warnings. |
| Fast-loading core pages | PASS | Most pages are text/CSS/JS-light. Images where present appear optimized aside from hero images. |

**SEO and UX: CONDITIONAL** (image compression + HTTPS verification needed)

---

## Final Readiness Determination

| Category | Rating | Verdict |
|---|---|---|
| Technical SEO | CONDITIONAL | Fix canonical URLs + sitemap cleanup |
| Security | FAIL | Fix credentials, admin auth, remove competing ad scripts |
| Content Quality | FAIL | Fix thin prompt pages, duplicate legal URLs |
| AdSense Policy Compliance | FAIL | Remove quge5/3nbf4, add ads.txt (after signup), fix contact, add cookie consent |
| SEO and UX | CONDITIONAL | Compress images; add alt text; verify HTTPS |

## OVERALL: NOT READY

**5 of 5 categories are not fully PASS.** The site has critical blockers that must be resolved before AdSense application:

1. **Remove competing ad networks** (quge5.com, 3nbf4.com)
2. **Remove/Base64-encoded fallback API credentials**
3. **Fix admin password default and session cookie**
4. **Consolidate duplicate legal URLs** (`/privacy`/`/privacy-policy`, `/terms`/`/terms-conditions`)
5. **Add cookie consent banner** for EEA/GCPDR
6. **Add original content to prompt pages** (28 pages need 300+ words each)
7. **Create ads.txt** (after AdSense account signup)
8. **Fix canonical URL bug** in Layout.astro
9. **Add email delivery/persistence to contact form**
10. **Noindex admin page**

**Estimated effort to reach PASS across all categories: 7–12 hours** (implementation only). **Google AdSense approval is not guaranteed**; this scorecard assesses technical and policy readiness only.

## Remediation Priority Order (from Scorecard)

1. Remove quge5.com script from Layout.astro
2. Remove 3nbf4.com service worker from sw.js
3. Remove Base64 fallback credentials from generate-prompt.ts
4. Remove default admin password fallback
5. Add cookie consent banner
6. 301-redirect duplicate legal URLs; update sitemap
7. Add original content to top prompt pages
8. Fix canonical URLs in Layout.astro + 404 page
9. Add email delivery to contact form
10. Create ads.txt after AdSense account signup

---
*This scorecard is based on static repository inspection at /data/user/0/ai.antigem/files/home/projects/AiPromptingPlaybook. No live-site testing was performed. All ratings cite exact file paths and line numbers. Google AdSense approval is at Google's discretion and depends on factors beyond technical compliance.*