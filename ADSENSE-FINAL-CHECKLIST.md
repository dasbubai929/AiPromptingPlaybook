# AdSense Final Checklist — aipromptssuite.com

Owner checklist. No programming knowledge assumed. Check each box before applying to Google AdSense. Distinguish: "Must complete before applying" vs "Can wait until after approval."

## Must complete before applying

### 1. Remove competing ad network
- Remove the `quge5.com` ad tag from `src/layouts/Layout.astro` (lines 48-76) and `src/layouts/BaseLayout.astro` (lines 8-36).
- Remove/replace the third-party service worker import in `public/sw.js` (imports 3nbf4.com).
- Verify in browser DevTools (Network tab) that no quge5.com or 3nbf4.com requests fire when browsing.
- Why: AdSense should be the only ad network; third-party ads risk invalid traffic.

### 2. Fix duplicate legal pages
- Keep only one URL each: `/privacy-policy` and `/terms-conditions`.
- Remove or 301-redirect `/privacy` (src/pages/privacy.astro) and `/terms` (src/pages/terms.astro).
- Remove duplicate URLs from the sitemap generator `src/lib/sitemap.ts` (lines 14-17 list all four).
- Verify: visiting the old URLs redirects; sitemap lists one canonical per policy.

### 3. Secure credentials
- Remove the Base64 fallback API keys from `src/pages/api/generate-prompt.ts` (lines 88-89, `getFallbackKey()` lines 87-101). Require real environment variables instead.
- Rotate any API keys that may have been committed/exposed.
- Remove the default admin password fallback in `src/pages/admin/contact-messages.astro` (line 9 `'default-secret-change-me'`); require `ADMIN_PASS` env var.
- Use a random session cookie, not the password itself as the cookie value.

### 4. Working contact method
- The contact form (`src/pages/contact.astro` → `src/pages/api/contact.ts`) currently stores messages in an in-memory Map (`src/lib/store.ts`) with no email delivery and no persistence across restarts.
- Add email delivery or a persistent database so messages actually reach you and are stored.
- Test the contact form end-to-end: submit it and confirm you receive the message.

### 5. Cookie consent (EEA/GDPR)
- Add a cookie consent banner (CMP) since your privacy policy (`src/pages/privacy-policy.astro`, lines 32-41) discloses AdSense cookies but no consent mechanism exists in the code.
- Let visitors accept/deny non-essential cookies before ads/analytics load.

### 6. ads.txt (after AdSense signup)
- Once you create an AdSense account, Google gives you a publisher ID. Create `public/ads.txt` with: `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0` (replace with your ID).
- Verify it loads at `https://aipromptssuite.com/ads.txt`.

### 7. Original content on prompt pages
- Each prompt page (`src/pages/prompts/[prompt].astro`) currently shows only the prompt text plus description/tags (lines 109-133).
- Add at least ~300 words of original content to your top prompt pages: when to use it, example inputs/outputs, tips, limitations, related guides.
- Prioritize your most trafficked/most useful prompts first.

### 8. About page transparency
- Enhance `src/pages/about.astro` with company/legal entity details, a clear founder bio, and an explicit statement of your relationship to taxdebtwealthsuite.com (referenced at line 18).

### 9. Canonical URLs
- Fix `src/layouts/Layout.astro` line 116 so pages without an explicit canonical do not all point to the homepage. Every page should have its own correct canonical URL.

### 10. HTTPS
- Confirm the live site at `https://aipromptssuite.com` loads over HTTPS with a valid certificate and no "mixed content" warnings in the browser console. (Cannot be verified from the repo alone; check the live site or ask your host.)

## Can wait until after approval

- Expand the blog with more long-form articles (already 100+ posts; optional).
- Add advanced schema markup (BreadcrumbList, FAQPage, HowTo).
- Optimize image alt text and compress the large hero image (`public/mrittunjoy-das.jpg/.png`, ~1.6MB each).
- A/B test ad placements (only after you have an AdSense account and ad code).
- Add internal linking between related prompts/blog posts.

## Quick reference of key files

| File | What it controls |
|------|-----------------|
| `src/layouts/Layout.astro` | Ad tag, GTM, canonical default (lines 48-116) |
| `src/layouts/BaseLayout.astro` | Duplicate ad tag + GTM (lines 8-73) |
| `src/pages/privacy-policy.astro` | Privacy policy (kept) |
| `src/pages/privacy.astro` | Duplicate — redirect or remove |
| `src/pages/terms-conditions.astro` | Terms (kept) |
| `src/pages/terms.astro` | Duplicate — redirect or remove |
| `src/pages/api/contact.ts` | Contact form handler (needs email/persistence) |
| `src/pages/api/generate-prompt.ts` | API generator (remove fallback keys lines 88-89) |
| `src/pages/admin/contact-messages.astro` | Admin dashboard (secure password, line 9) |
| `src/lib/sitemap.ts` | Sitemap generator (remove duplicate legal URLs lines 14-17) |
| `src/lib/store.ts` | In-memory contact storage (line 1) |
| `public/sw.js` | Service worker importing third-party script |
| `public/robots.txt` | Crawler rules |
| `src/consts.ts` | Site URL (line 1) |

## Remember
- Applying does not guarantee approval; Google reviews at its discretion.
- Do not place AdSense ad code on the site until your account is approved.
- Keep this checklist and mark items done as you complete them.
