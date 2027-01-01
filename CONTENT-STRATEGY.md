# Content Strategy — AI Prompts Suite

This document defines the content direction, clusters, audience, and editorial
standards for expanding the AI Prompts Suite library. It is maintained as part
of the autonomous content operation.

## Mission

Build a genuinely valuable, comprehensive AI-prompting resource: original,
practical prompts and high-quality educational articles that are worth visiting
on their own merits — not just for search engines or advertising.

## Audience

The site serves five professional audiences, each mapped to an existing category:

| Category (existing — do not expand) | Audience |
|---|---|
| HR & Recruiting (`hr-recruiting`) | Recruiters, HR managers, talent acquisition, hiring managers |
| Digital Marketing (`digital-marketing`) | Marketers, copywriters, growth strategists, agency teams |
| Course Creators (`course-creators`) | Educators, instructional designers, course creators, trainers |
| SEO & Content (`seo-content`) | SEO specialists, content strategists, publishers |
| SaaS & Dev (`saas-dev`) | Developers, architects, DevOps, technical PMs |

## Content clusters

Content is organized into durable clusters. Each new prompt/article is assigned
to exactly one existing category and linked into its cluster.

1. **Prompt engineering fundamentals** — basics, role priming, constraints,
   output control, iteration. (Blog-led; anchors internal linking.)
2. **AI writing & content workflows** — blog/SEO writing, repurposing, editing.
3. **Marketing & growth** — ads, email, social, landing pages, funnels, analytics.
4. **Recruiting & people ops** — job descriptions, sourcing, interviews, rubrics.
5. **Education & course creation** — curriculum, video scripts, assessments.
6. **Software engineering** — API design, code review, testing, performance.

## Existing library (baseline, Jan 2027)

Original baseline before the content operation began:

- **28 prompts** across the 5 categories (see prompts-data.ts).
- **12 blog posts** (see blog.ts).
- **98 prompt codes** (prompt-codes.ts) — single reference page.
- **5 categories** with intro guides (category-content.ts).
- **28 prompt guides** (prompt-guides.ts) — editorial enrichment on each prompt page.

Current standing after Cycle 1 (2027-01-02):

- **32 prompts** (+4: incident postmortem, technical docs, DB schema, lesson plan)
- **15 blog posts** (+3: incident postmortem, technical docs, DB schema guides)
- **32 prompt guides** (1:1 with prompts)
- **5 categories** (unchanged), **110 prompt codes** (unchanged)

### Coverage already strong in
- Digital marketing (10 prompts: social, ads, email, landing pages, funnels,
  Instagram, Midjourney logo, FB/Google Ads analyzers).
- HR & recruiting (5 prompts), SEO & content (5 prompts), SaaS & dev (4 prompts),
  Course creators (4 prompts).

### Identified gaps (addressed by this operation)
- **SaaS & Dev** lacks: incident management, technical documentation, database
  schema design, dependency/security auditing, feature-spec writing.
- **Course creators** lacks: lesson-plan/detail design, learning-path
  personalization, feedback/rubric design for assignments.
- **SEO & Content** lacks: content-refresh/updating, internal-link audit,
  metadata/title-tag optimization, E-E-A-T enrichment.
- **Digital marketing** lacks: brand-voice/style-guide creation, customer-research
  /persona development, community management.
- **HR & Recruiting** lacks: onboarding plans, performance-review frameworks,
  employee-handbook/policy drafting.
- **Blog**: no articles yet on incident response, technical writing, persona
  development, content refreshing, or developer-focused prompt workflows.

## Editorial standards

Every published item must be:
- **Original** — not a rewrite of common prompts or competitor content.
- **Accurate** — verified facts; no invented stats, pricing, or capabilities.
- **Useful** — solves a recognizable problem for the target audience.
- **Well-structured** — follows the exact existing data schema and conventions.
- **Internally linked** — connects to genuinely related prompts/articles.
- **Consistent** — matches the established title, description, tag, and slug style.

### Hard constraints (mandatory)
- Use ONLY the 5 existing categories. Never invent a category.
- Follow the exact `Prompt` and `BlogPost` interfaces. No new fields.
- Follow existing slug conventions (kebab-case, descriptive).
- Reuse existing tags where a close match exists; add new tags sparingly and
  consistently (kebab-case, same style as existing).
- Prompts use `{{PLACEHOLDER}}` variables, a role priming line, numbered/structured
  output sections, and a `promptText` template literal — exactly like existing prompts.
- Blog posts use markdown with `##`/`###` headings, `---` separators, a hook
  opening, practical examples, a conclusion, and internal links to `/prompts/...`.
- No fabricated authors, testimonials, case studies, or personal experiences.
- Author is the organization ("AI Prompts Suite"), matching all existing posts.

## Publishing mechanism

- Prompts: append to `src/data/prompts-data.ts` (`Prompt[]`).
- Prompt guides: append to `src/data/prompt-guides.ts` (keyed by slug).
- Blog: append to `src/data/blog.ts` (`BlogPost[]`).
- Category intros: edit `src/data/category-content.ts` only if a category's guide
  should mention new prompts (optional, kept minimal).
- Routes, sitemap, and indexability are generated automatically from the data —
  no manual route work needed. New prompts/blog posts appear at
  `/prompts/<slug>` and `/blog/<slug>`.

## Verification

After each publication cycle: run `astro build` (or verify data integrity),
confirm the new entries parse, check slugs are unique, categories valid, and
internal links resolve. Full build verification is done on the Cloudflare build
(where workerd is available); local data-integrity checks run here.
