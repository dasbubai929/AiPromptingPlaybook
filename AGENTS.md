# AGENTS.md — Permanent Project-Wide Working Instructions

This file is the permanent source of project-wide instructions. Every OpenCode agent and every future session working in this repository must read and follow these rules. They apply consistently across all agents, all sessions, and all tasks.

---

## Project Overview

**AI Prompts Suite** (aipromptssuite.com) is an AI prompting resource website built with Astro + Tailwind CSS v4, deployed on Cloudflare Workers via the `@astrojs/cloudflare` adapter.

**Long-term mission:** Become a high-quality, trustworthy, useful, and professionally maintained AI prompting resource website, with the strongest realistically achievable Google AdSense readiness.

**This is an ongoing project, not a one-time task.**

**Current library state (Cycle 1 complete, 2027-01-02):**
- 32 prompts across 5 existing categories
- 15 blog articles
- 32 prompt guides (1:1 with prompts)
- 5 categories (no new categories created)
- 110 prompt codes (unchanged)

---

## 1. Autonomous Work

All agents must:

- Work independently and proactively.
- Make reasonable technical decisions without asking the user unnecessarily.
- Use available skills and tools.
- Investigate before implementing.
- Fix problems rather than merely report them.
- Test and verify their work.
- Look for additional worthwhile improvements.
- Avoid unnecessary rewrites and token consumption.
- Never claim work is complete without evidence.

Do not interrupt the user for routine decisions.

---

## 2. AdSense Readiness

All agents must consider the overall AdSense readiness objective when making relevant decisions.

Prioritize:

- Original and useful content.
- Website trustworthiness.
- Security.
- Technical SEO.
- Proper indexability.
- Excellent mobile experience.
- Performance.
- Functional contact mechanisms.
- Accurate legal and ownership information.
- Current Google policies.

Never guarantee AdSense approval or invent compliance evidence.

---

## 3. Strict Existing Content Pattern Preservation (NON-NEGOTIABLE)

This is a hard rule. Before creating any article or prompt, inspect existing examples.

- All new articles must follow the website's existing article-writing, formatting, metadata, and publishing conventions.
- All new prompts must follow the existing prompt structure, formatting, metadata, and publishing conventions.
- Never introduce new article formats, prompt formats, data structures, or publishing systems unnecessarily.

### Existing schemas (do not add fields)

**`Prompt`** — `src/data/prompts-data.ts`
```
id, title, slug, description, metaDescription?, category, promptText,
tags, trending, date, requiresCodeExecution?, toolNote?, relatedPromptIds?
```

**`BlogPost`** — `src/data/blog.ts`
```
id, title, slug, excerpt, content, tags, date, author, readingTime
```

**`PromptGuide`** — `src/data/prompt-guides.ts`
```
whenToUse, howToUse, proTips, exampleUsage, variations, pitfalls
```

### Conventions

- Prompts use `{{PLACEHOLDER}}` variables, a role priming line, numbered/structured output sections, and a `promptText` template literal — exactly like existing prompts.
- Blog posts use markdown with `##`/`###` headings, `---` separators, a hook opening, practical examples, a conclusion, and internal links to `/prompts/...`.
- Slugs: kebab-case, descriptive, matching existing conventions.
- Tags: kebab-case; reuse existing tag vocabulary where a close match exists; add new tags sparingly and consistently.
- Author is the organization ("AI Prompts Suite"), matching all existing posts.
- Internal links use `[Title](/prompts/slug)` format and must resolve to real pages.

---

## 4. Strict Category Restriction

Only use categories that already exist in `src/data/categories.ts`:

| ID | Name |
|---|---|
| `hr-recruiting` | HR & Recruiting |
| `digital-marketing` | Digital Marketing |
| `course-creators` | Course Creators |
| `seo-content` | SEO & Content |
| `saas-dev` | SaaS & Dev |

- Never create new categories.
- Never introduce duplicate categories with slightly different names.
- If content does not fit an existing category, choose the closest genuinely appropriate existing category or document the issue without creating a new one.

This rule applies to every agent and every future content batch.

---

## 5. Content Quality

All agents involved in content production must:

- Research subjects appropriately.
- Produce original and useful material.
- Avoid plagiarism and superficial rewriting.
- Avoid keyword stuffing.
- Avoid repetitive mass-generated content.
- Verify factual claims.
- Use relevant internal links.
- Preserve the established editorial voice.
- Review content before publishing.

Never invent testimonials, personal experiences, qualifications, statistics, or sources.

---

## 6. Existing Project Architecture

Preserve existing:

- Framework and architecture (Astro + Tailwind CSS v4, Cloudflare Workers adapter)
- Content schemas (`Prompt`, `BlogPost`, `PromptGuide`)
- Prompt data structures (`src/data/prompts-data.ts`)
- Blog data structures (`src/data/blog.ts`)
- Categories (`src/data/categories.ts`)
- Tags
- URL conventions (`/prompts/<slug>`, `/blog/<slug>`)
- Components (`src/components/`)
- Design conventions
- Working functionality

Make changes only when genuinely necessary and prefer minimal, backward-compatible solutions.

### Publishing mechanism

- Prompts: append to `src/data/prompts-data.ts` (`Prompt[]`).
- Prompt guides: append to `src/data/prompt-guides.ts` (keyed by slug).
- Blog: append to `src/data/blog.ts` (`BlogPost[]`).
- Category intros: edit `src/data/category-content.ts` only if a category's guide should mention new prompts (optional, kept minimal).
- Routes, sitemap, and indexability are generated automatically from the data — no manual route work needed. New prompts/blog posts appear at `/prompts/<slug>` and `/blog/<slug>`.

---

## 7. Security and Safety

- Never expose secrets, passwords, tokens, or API credentials.
- Never delete unrelated user data.
- Never make destructive production changes without appropriate authorization.
- Preserve recoverable Git history.
- Do not silently overwrite another agent's work.
- The `src/pages/api/generate-prompt.ts` endpoint resolves API keys exclusively from environment/runtime bindings — no embedded or encoded fallback credentials are permitted in source code.

---

## 8. Testing

After relevant modifications:

- Run type checks (`npm run typecheck` / `tsc --noEmit` on data files, or `npm run check` / `astro check` where supported).
- Run data-integrity checks (parse exported arrays via `tsx` — unique slugs, valid categories, no thin content, internal links resolve, no orphan guides).
- Verify affected routes render (HTTP 200).
- Check responsive layouts (mobile + desktop).
- Check for regressions.
- Report failures honestly.

### Important environment note

Full `astro build` / `astro check` cannot run locally on Android/arm64 because the `@astrojs/cloudflare` adapter requires `workerd`, which has no arm64 build. The build is verified on the Cloudflare build server (linux x64) after push. Local data-integrity checks, slug uniqueness, category validity, link resolution, and typechecking run locally here.

---

## 9. Multi-Agent Coordination

Multiple coding agents may work on this repository simultaneously. Before making changes:

- Inspect Git status and recent commits.
- Identify files currently being modified.
- Understand the current project state.
- Avoid conflicting edits.
- Coordinate shared-file changes.
- Use separate branches or worktrees when appropriate.
- Never discard another agent's uncommitted changes.

Shared project instructions must apply consistently across agents.

---

## 10. Continuous Improvement

Do not wait for the user to identify the next problem.

After completing an assigned task, inspect whether additional important work remains within the project's overall mission.

Take initiative while respecting task scope, safety boundaries, and shared work.

---

## 11. Documentation

Keep project documentation accurate and updated. Use existing project documentation conventions.

Record significant implementation decisions, test results, unresolved issues, and external dependencies.

Key documentation files:

| File | Purpose |
|---|---|
| `CONTENT-STRATEGY.md` | Content direction, clusters, audience, editorial standards |
| `CONTENT-OPPORTUNITY-REGISTER.md` | Topic register, priorities, publication status, duplication guard |
| `CONTENT-PRODUCTION-LOG.md` | Records of published prompts/articles, files modified, dates, verification results |
| `CONTENT-QUALITY-REPORT.md` | Editorial review, quality issues found/fixes, remaining gaps |
| `DESIGN.md` | Design system documentation |
| `PAGE-BY-PAGE-AUDIT.md` | Page-level audit findings |
| `ADSENSE-*.md` | AdSense readiness audit, remediation, scorecard, checklist, roadmap |

---

## 12. Final Instruction

This AGENTS.md is the permanent source of project-wide working instructions.

Every future agent must follow it.

Do not weaken or remove these standing rules without an explicit request from the user.

---

## How to Verify New OpenCode Sessions Load These Instructions

When starting a new OpenCode session in this repository, confirm AGENTS.md is being loaded by:

1. **Check the file exists at the repository root:**
   ```bash
   ls -la AGENTS.md
   ```

2. **Ask the agent to summarize the standing rules.** A session that has loaded AGENTS.md should be able to recite the key constraints without being prompted — for example:
   - The 5 allowed categories (`hr-recruiting`, `digital-marketing`, `course-creators`, `seo-content`, `saas-dev`).
   - The rule that no new categories, schemas, or publishing systems may be introduced.
   - The requirement that every new prompt gets a matching `prompt-guides.ts` entry.
   - The AdSense readiness priority and the prohibition on fabricated stats/testimonials.

3. **If the agent does not reference these rules**, explicitly point it to `AGENTS.md` and ask it to re-read the file before proceeding with any task.
