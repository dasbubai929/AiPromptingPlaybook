# AdSense Updated Remediation Roadmap

Supersedes the audit-phase roadmap. The agent-completable work is **done**; what
remains is owner-controlled (credentials, account, deployment, live verification).

## Phase 0 — Agent implementation (COMPLETE)

All code-level P0/P1/P2 remediation is implemented, built, and verified locally:

- Security: removed exposed API keys, competing ad network, third-party service
  worker; hardened admin auth; persistent + protected contact API.
- Structure: 301-merged duplicate legal URLs, deduped sitemap, cleaned robots.txt,
  fixed canonical handling.
- Consent & trust: cookie consent banner gating analytics; privacy-policy cookie
  categorization + contact-data disclosure; About transparency.
- Content: original editorial guidance on all 28 prompt pages; prompt-codes and
  generate page intros.
- Performance: fixed corrupted/oversized founder avatar (WebP + PNG, CLS-safe).

Verification: `astro check` 0 errors, `astro build` success, content validation
passes, and runtime tests for redirects/canonicals/contact/admin/consent/images.

See ADSENSE-IMPLEMENTATION-LOG.md for the full change list and test results.

## Phase 1 — Owner actions required before applying (BLOCKED on owner)

These cannot be completed by the agent and gate the AdSense application:

1. **Rotate exposed credentials (do first).** The Gemini/Groq keys were committed to
   a public repo and remain in git history. Rotate them in Google AI Studio and the
   Groq console. If the repo stays public, consider scrubbing history or making it
   private. *(Owner — account access required.)*
2. **Set deployment environment variables:** `ADMIN_PASS` (enables the admin
   dashboard), `GEMINI_API_KEY` and/or `GROQ_API_KEY` (enables `/generate`),
   optional `CONTACT_WEBHOOK_URL` (email forwarding for contact messages).
3. **Deploy** the committed changes to production (the agent did not push/deploy).
4. **Verify live:** HTTPS with a valid certificate, no mixed-content warnings, and
   that `/privacy` and `/terms` redirect and `/sitemap.xml` loads.

## Phase 2 — AdSense account & ads.txt (owner, after Phase 1)

5. **Create/verify the AdSense account** and add the site. Google decides approval;
   no outcome can be guaranteed.
6. **Add `public/ads.txt`** once a publisher ID is issued, using Google's official
   format: `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
   (replace with the real ID). Do **not** use placeholder IDs.
7. **Add the AdSense ad code only after approval.** Keep any future ad integration
   compatible with the existing consent banner (EEA users require consent for ads).

## Phase 3 — Post-approval / optional enhancements (not blockers)

8. Prerender static content pages (home, about, contact, legal, prompt-codes) to
   improve TTFB/LCP and crawl reliability.
9. Expand internal linking and add descriptive alt text where meaningful.
10. Consider advanced schema (BreadcrumbList, FAQPage) only where a page genuinely
    qualifies — never fabricated schema.
11. Grow the blog with additional original long-form articles over time.
12. Monitor Search Console for indexing, coverage and Core Web Vitals after deploy.

## Explicitly NOT done (and why)

- **No ads.txt / ad code added:** requires a real publisher ID; placeholders or
  premature ad code would be misleading and risk policy issues.
- **No credentials rotated:** requires access to the owner's Google/Groq accounts.
- **No deployment/push:** production-affecting; left to the owner.
- **No fabricated authorship/company details:** transparency was improved honestly
  without inventing registrations or credentials.
