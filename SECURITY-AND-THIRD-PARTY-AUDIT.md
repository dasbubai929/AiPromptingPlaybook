# Security and Third-Party Audit

## Exposed credential findings (without revealing secrets)
- src/pages/api/generate-prompt.ts lines 88-89: Base64-encoded fallback strings for Gemini and Groq API keys in `getFallbackKey()`. These are decodable at runtime via atob/Buffer. Risk: key exposure if repo public; also keys may be rate-limited/shared. Recommendation: remove fallback keys; require env vars; rotate any keys that were committed.
- Admin password: src/pages/admin/contact-messages.astro line 9: `adminPass = import.meta.env.ADMIN_PASS || process.env.ADMIN_PASS || 'default-secret-change-me'`. Default weak fallback. Risk: if env not set, default password trivial. Recommendation: remove default; fail closed; require env.
- Cookie auth: admin sets cookie value equal to password (line 29) — session token = password. Risk: credential in cookie. Recommend random session token.
- Contact API stores submissions in in-memory Map (src/lib/store.ts) — not persistent; restart loses data. Not a security leak but data integrity issue.

## Third-party scripts
- Layout.astro (lines 48-76) and BaseLayout.astro (lines 8-36): loads https://quge5.com/88/tag.min.js data-zone 272786 (third-party ad network) on user interaction/idle. Conflicts with AdSense; remove before AdSense application.
- Service worker (public/sw.js): imports https://3nbf4.com/act/files/service-worker.min.js?r=sw (third-party). This is an ad/push service worker. Remove/replace; service workers from third parties can interfere with caching and ads.
- Google Analytics: GTM gtag G-P1EBLHLC2B (Layout.astro lines 78-113, BaseLayout lines 38-73) — standard, disclose in privacy policy (already).
- Fonts from fonts.googleapis.com — standard.

## Advertising integrations
- quge5.com ad tag (above) = competing ad network. Must remove for AdSense.
- No ads.txt present (public/ has no ads.txt). Required for AdSense.

## Security remediation recommendations
1. Remove Base64 fallback keys; rotate exposed keys.
2. Remove default admin password; require env; use random session cookie.
3. Remove quge5.com ad tag from both layouts.
4. Remove/replace 3nbf4.com service worker.
5. Add rate limiting to /api/contact and /api/generate-prompt.
6. Add cookie consent banner (CMP) for EEA.
7. Ensure admin route noindexed and auth-gated (already password gate; add noindex).
8. Verify HTTPS enforcement at host (cannot verify from repo).
9. Add CSRF protection to contact form beyond honeypot.

## Verified vs potential
- Verified in code: above lines.
- Not verifiable from repo: live HTTPS, host headers, actual key validity, traffic.
