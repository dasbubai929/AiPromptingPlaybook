# Content Opportunity Register

Tracks discovered content opportunities, priorities, research status, and
publication status. Maintained by the autonomous content operation.

**Priority legend:** P1 = high value / fills a clear gap, P2 = worthwhile, P3 = nice-to-have.
**Status:** Planned → Researching → Drafting → Reviewing → Published.

## Cycle 1 — Planned publications (this implementation cycle)

Focus: fill the most concrete gaps with original prompts + matching blog guides,
strengthening internal-link clusters. All use existing categories only.

| # | Topic | Type | Category | Search intent | Unique value | Related existing content | Priority | Status |
|---|-------|------|----------|---------------|--------------|--------------------------|----------|----------|
| 1 | Production Incident Response & Postmortem Coordinator | Prompt | saas-dev | Informational/transactional | Structured incident triage, comms, blameless postmortem — no existing coverage | code-review, performance-audit | P1 | **Published 2027-01-02** |
| 2 | Technical Documentation & README Generator | Prompt | saas-dev | Transactional | Produces accurate, example-driven README/docs from code context | api-design, code-review | P1 | **Published 2027-01-02** |
| 3 | Database Schema & Data Model Designer | Prompt | saas-dev | Informational | Normalized schemas, indexes, relationships, migration notes | api-design, unit-test-suite-generator | P1 | **Published 2027-01-02** |
| 4 | Lesson Plan & Learning Experience Designer | Prompt | course-creators | Transactional | Detailed single-lesson plans with objectives, activities, differentiation | course-outline, video-script-generator, quiz-question-generator | P1 | **Published 2027-01-02** |
| 5 | Customer Persona & Audience Research Synthesizer | Prompt | digital-marketing | Informational | Evidence-based personas from real data, not stereotypes | funnel-map-builder, landing-page-copy | P1 | Planned (next cycle) |
| 6 | How to Run a Blameless Incident Postmortem (with AI) | Blog | (saas-dev cluster) | Informational | Teaches the incident/postmortem workflow; links to prompt #1 | incident prompt, code-review | P1 | **Published 2027-01-02** |
| 7 | How to Write Technical Documentation Developers Actually Read | Blog | (saas-dev cluster) | Informational | Docs/README best practices; links to prompt #2 | documentation prompt, api-design | P1 | **Published 2027-01-02** |
| 8 | How to Design a Database Schema That Won't Betray You Later | Blog | (saas-dev cluster) | Informational | Schema design pitfalls + patterns; links to prompt #3 | schema prompt, api-design | P2 | **Published 2027-01-02** |

> **Note (2027-01-02):** Items 1–4 and 6–8 are genuinely published (verified in
> the data files; see CONTENT-PRODUCTION-LOG.md). Item 5 (persona synthesizer)
> was drafted in an earlier planning pass but is **not** yet in the data — it has
> been moved back to "Planned" so the register reflects reality. It is the first
> item for the next cycle.

## Backlog — future cycles (not yet scheduled)

| Topic | Type | Category | Rationale | Priority |
|-------|------|----------|-----------|----------|
| Employee Onboarding 30-60-90 Plan | Prompt | hr-recruiting | Gap: no onboarding coverage | P2 |
| Performance Review & Feedback Framework | Prompt | hr-recruiting | Gap: no review/feedback coverage | P2 |
| Brand Voice & Style Guide Generator | Prompt | digital-marketing | Gap: no brand-voice coverage | P2 |
| Content Refresh & Update Planner | Prompt | seo-content | Gap: no content-refresh coverage | P2 |
| Title Tag & Meta Description Optimizer | Prompt | seo-content | Gap: metadata optimization | P2 |
| Internal Linking Audit & Suggester | Prompt | seo-content | Gap: internal-link strategy | P3 |
| Dependency & Security Audit Prompt | Prompt | saas-dev | Gap: security auditing | P2 |
| Feature Spec / PRD Writer | Prompt | saas-dev | Gap: product spec writing | P3 |
| Learning Path Personalizer | Prompt | course-creators | Gap: adaptive learning | P3 |
| Assignment Feedback & Rubric Designer | Prompt | course-creators | Gap: feedback design | P3 |
| Community Management & Moderation Playbook | Prompt | digital-marketing | Gap: community mgmt | P3 |
| Blog: How to Build AI Personas That Drive Better Marketing | Blog | digital-marketing cluster | Persona cluster link | P2 |
| Blog: Content Refresh — How to Rank Older Articles Again | Blog | seo-content cluster | Refresh cluster | P2 |
| Blog: Prompt Patterns for Reliable Code Generation | Blog | saas-dev cluster | Dev prompt-engineering | P2 |

## Duplication guard

Before drafting, each topic is checked against the 28 existing prompts and 12
existing posts (catalogued in CONTENT-STRATEGY.md). None of the Cycle 1 topics
duplicate existing material. Future topics must re-check against the full library
at drafting time.

## Notes

- All Cycle 1 prompts get a matching `prompt-guides.ts` entry (editorial
  enrichment) so their pages are not thin.
- Blog posts link to their companion prompts and to related existing content.
- Dates use the current date at publication.
