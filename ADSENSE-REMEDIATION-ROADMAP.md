# AdSense Remediation Roadmap: AiPromptingPlaybook

## Implementation Sequence (Audit Phase Only - No Code Changes Yet)

### Priority 1: CRITICAL (Must Complete Before Application)

#### Step 1: Create and Publish ads.txt
- **Issue**: No ads.txt file exists
- **Severity**: CRITICAL
- **Evidence**: `public/` directory has no ads.txt; `public/_headers` only covers robots.txt and sitemap caching
- **Owner Action Required**: Obtain AdSense publisher ID after AdSense account creation
- **Implementation**: Create `public/ads.txt` with content: `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
- **Dependencies**: Requires AdSense account approval
- **Verification**: Verify at `https://aipromptssuite.com/ads.txt` after deployment

#### Step 2: Add Original Content to Top 20 Prompt Pages
- **Issue**: Prompt pages (`/prompts/[slug]`) are thin content with minimal unique text
- **Severity**: CRITICAL
- **Evidence**: `src/pages/prompts/[prompt].astro` lines 109-133 render only `promptText` with copy button
- **Implementation**: Add 300+ words of original content per page including:
  - When to use this prompt
  - Example inputs and outputs
  - Tips for getting best results
  - Related guides and tutorials
- **Dependencies**: Content writing (can be done by owner or contracted)
- **Verification**: Each page should have 500+ words of unique content; check with word count tool

#### Step 3: Rotate/Review Exposed API Credentials
- **Issue**: Base64-encoded fallback credentials in `src/pages/api/generate-prompt.ts` lines 88-89
- **Severity**: HIGH
- **Evidence**: 
  - `getFallbackKey()` function decodes `QVEuQWI4Uk42SUJJY19ONnRYaksxZUNWaVljcnpZd09DU2FleDZGLUtLVXQtVzlURXJDUnc=` (Gemini)
  - `Z3NrXzhJMkJCSmZPcVJnVVNncW1yTFg0V0dkeWIzRlk5Nk9tdzlnZW1DZnNRV0dpQVp2Y0ZMa0E=` (Groq)
- **Owner Action Required**: Rotate these credentials; do not reveal actual secrets in reports
- **Implementation**: Remove fallback keys; rely solely on environment variables
- **Verification**: Code review confirms no hardcoded credentials

#### Step 4: Implement Working Contact Method
- **Issue**: Contact form stores submissions in local `Map` (`src/lib/store.ts` line 1) with no persistence
- **Severity**: HIGH
- **Evidence**: `src/pages/api/contact.ts` line 44: `CONTACT_FORM.set(`submission:${id}`, JSON.stringify(submission));`
- **Implementation**: Add email delivery (e.g., nodemailer, Resend, or Formspree) or persistent database
- **Dependencies**: Requires email service setup
- **Verification**: Test end-to-end contact form submission with actual email delivery

#### Step 5: Enhance About Page Transparency
- **Issue**: About page (`src/pages/about.astro`) needs more ownership transparency
- **Severity**: HIGH
- **Evidence**: Line 18: `sameAs: ['https://taxdebtwealthsuite.com']` without clear ownership relationship
- **Implementation**: Add:
  - Company/legal entity name
  - Business registration details
  - Editorial policy
  - Detailed founder bio
- **Verification**: Manual review of About page content

#### Step 6: Add Cookie Consent for EEA
- **Issue**: Privacy policy mentions AdSense cookies but no consent mechanism visible
- **Severity**: MEDIUM
- **Evidence**: `src/pages/privacy-policy.astro` lines 32-41 discloses AdSense cookies; no CMP component found
- **Implementation**: Add cookie consent banner (e.g., Cookiebot, OneTrust, or custom)
- **Dependencies**: Legal review recommended
- **Verification**: EEA user test confirms consent/deny functionality

---

### Priority 2: HIGH (Should Complete Before Application)

#### Step 7: Add Original Content to Category Pages
- **Issue**: Category pages have good intro content but could be expanded
- **Severity**: MEDIUM
- **Evidence**: `src/pages/category/[slug].astro` lines 60-87 show guide content from `categoryContentMap`
- **Implementation**: Expand category guides to 500+ words each; add unique articles per category
- **Dependencies**: Content writing
- **Verification**: Word count check on category pages

#### Step 8: Consolidate Duplicate Pages
- **Issue**: `/privacy` and `/terms` redirect to main policy pages; creates duplicate URLs
- **Severity**: MEDIUM
- **Evidence**: `src/pages/privacy.astro` and `src/pages/terms.astro` are simple redirects
- **Implementation**: Add 301 redirects instead of rendering duplicate pages, or remove entirely
- **Verification**: Check that only one URL returns 200 for each policy

#### Step 9: Add Content to Prompt Codes Section
- **Issue**: 500+ prompt codes with minimal unique content per code
- **Severity**: MEDIUM
- **Evidence**: `src/data/prompt-codes.ts` contains 576 codes; `src/pages/prompt-codes/index.astro` shows all on one page
- **Implementation**: Add section-level original content; consider whether individual code pages need unique URLs
- **Verification**: Manual review of section content quality

#### Step 10: Verify HTTPS Enforcement
- **Issue**: Cannot verify SSL/mixed content from repository alone
- **Severity**: MEDIUM
- **Owner Action**: Check live site for HTTPS enforcement, valid SSL certificate, no mixed content
- **Verification**: SSL test at ssllabs.com; browser dev tools check for mixed content

#### Step 11: Mobile Usability Testing
- **Issue**: Cannot verify mobile rendering from repository alone
- **Severity**: MEDIUM
- **Owner Action**: Test on actual mobile devices; check for overflow, tap target sizes, load times
- **Verification**: Lighthouse mobile audit; manual device testing

---

### Priority 3: MEDIUM (Can Complete After Application)

#### Step 12: Expand Blog Content
- **Issue**: Only 2 blog posts visible; need more long-form content
- **Severity**: MEDIUM
- **Evidence**: `src/data/blog.ts` shows 2 posts (prompt-engineering-basics, role-priming-explained)
- **Implementation**: Add 10-20 more long-form articles (800+ words each)
- **Verification**: Content audit confirms unique, valuable articles

#### Step 13: Add Advanced Schema Markup
- **Issue**: Schema present but could be expanded
- **Severity**: LOW
- **Evidence**: BaseLayout has WebSite, Article, Blog, CollectionPage, ContactPage schemas
- **Implementation**: Add BreadcrumbList, FAQPage, HowTo schemas where applicable
- **Verification**: Google Rich Results Test

#### Step 14: Optimize Image Alt Text
- **Issue**: Prompt cards display icons but images may lack descriptive alt text
- **Severity**: LOW
- **Evidence**: `src/components/PromptCard.astro` uses category icons without alt text
- **Implementation**: Add descriptive alt attributes to all images
- **Verification**: Accessibility audit

#### Step 15: Add Internal Linking Strategy
- **Issue**: Internal linking could be more systematic
- **Severity**: LOW
- **Implementation**: Add contextual internal links between related prompts, blog posts, and categories
- **Verification**: Manual link audit

---

## Estimated Timeline (Audit Only - No Implementation)

| Phase | Tasks | Estimated Effort |
|-------|-------|------------------|
| Critical (P1) | Steps 1-6 | 20-40 hours (mostly content writing) |
| High (P2) | Steps 7-11 | 15-30 hours |
| Medium (P3) | Steps 12-15 | 10-20 hours |
| **Total** | All steps | **45-90 hours** |

*Note: This is an estimate for implementation effort, NOT a Google approval timeline. Google AdSense approval is at Google's discretion and depends on many factors beyond technical compliance.*

---

## Verification Checklist (Post-Implementation)

- [ ] ads.txt accessible at `https://aipromptssuite.com/ads.txt`
- [ ] All prompt pages have 500+ words of unique content
- [ ] Contact form delivers email or stores persistently
- [ ] No hardcoded credentials in source code
- [ ] About page has company/legal entity info
- [ ] Cookie consent banner for EEA users
- [ ] HTTPS enforced with valid SSL
- [ ] Mobile usability verified
- [ ] No duplicate content URLs
- [ ] Privacy policy and terms accessible

---

*This roadmap is based on repository inspection only. No changes have been made to the codebase. Implementation should follow this sequence after owner approval.*