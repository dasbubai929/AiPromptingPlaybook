export interface Prompt {
  id: string;
  title: string;
  slug: string;
  description: string;
  metaDescription?: string;
  category: string;
  promptText: string;
  tags: string[];
  trending: boolean;
  date: string;
  requiresCodeExecution?: boolean;
  toolNote?: string;
  relatedPromptIds?: string[];
}

export const prompts: Prompt[] = [
  {
    id: 'job-description',
    title: 'Legally Compliant Job Description Prompt',
    slug: 'legally-compliant-job-description',
    description: 'Generate inclusive, legally compliant job descriptions that attract diverse talent while avoiding bias.',
    metaDescription: 'Generate inclusive, legally compliant job descriptions that attract top diverse talent. Ready to use.',
    category: 'hr-recruiting',
    tags: ['job-descriptions', 'compliance', 'diversity', 'hiring'],
    trending: true,
    date: '2026-01-15',
    promptText: `You are an expert HR copywriter with deep knowledge of employment law and inclusive hiring practices.

Write a comprehensive job description for the following role:

**Role:** {{ROLE_TITLE}}
**Department:** {{DEPARTMENT}}
**Location:** {{LOCATION}}
**Experience Level:** {{LEVEL}}

Structure your response with these sections:
1. **About Us** – 2-3 sentences about the company mission and culture
2. **The Opportunity** – What makes this role exciting and impactful
3. **Responsibilities** – 5-8 bullet points of key duties
4. **Requirements** – Distinguish between "Required" and "Nice to Have"
5. **Benefits** – Highlight 4-5 key perks
6. **Equal Opportunity Statement** – Include a standard EOE clause

Guidelines:
- Use gender-neutral language throughout (avoid "he/she", use "you" or "they")
- Focus on skills and competencies rather than years of experience where possible
- Remove any overt or subtle bias indicators (age, gender, ethnicity cues)
- Avoid using "rockstar", "ninja", "guru" or similar loaded terms
- List only bona fide occupational qualifications
- Ensure all requirements are directly job-relevant
- Use active voice and inclusive terminology`,
  },
  {
    id: 'interview-questions',
    title: 'Behavioral Interview Question Generator',
    slug: 'behavioral-interview-questions',
    description: 'Create structured behavioral interview questions aligned with your company values and role competencies.',
    metaDescription: 'Generate targeted STAR-method behavioral interview questions and rubrics for any role. Copy free.',
    category: 'hr-recruiting',
    tags: ['interviewing', 'behavioral', 'assessment', 'hiring'],
    trending: true,
    date: '2026-01-20',
    promptText: `You are an experienced talent assessment specialist. Generate a set of behavioral interview questions for a candidate interview.

**Role:** {{ROLE_TITLE}}
**Core Competencies:** {{COMPETENCIES}}
**Company Values:** {{VALUES}}

Generate 8 questions using the STAR method framework:

1. For each question, include:
   - The core competency being assessed
   - The question prompt
   - What to listen for in the response (ideal indicators)
   - Potential red flags

2. Cover these competency areas:
   - Problem-solving & analytical thinking
   - Collaboration & teamwork
   - Communication skills
   - Adaptability & resilience
   - Leadership potential (if applicable)
   - Technical competence (role-specific)
   - Cultural contribution (not "fit")
   - Growth mindset

3. Provide a scoring rubric for each question:
   - **Strong:** Candidate demonstrates clear ownership, specific actions, and measurable results
   - **Adequate:** Candidate shows reasonable involvement with some specifics
   - **Weak:** Vague responses, lack of personal contribution, or hypothetical answers`,
  },
  {
    id: 'linkedin-profile',
    title: 'LinkedIn Profile Optimization Prompt',
    slug: 'linkedin-profile-optimization',
    description: 'Transform any LinkedIn profile into a personal brand magnet that attracts recruiters and opportunities.',
    metaDescription: 'Optimize LinkedIn profiles for recruiters and candidates to boost search visibility. Ready to use.',
    category: 'hr-recruiting',
    tags: ['linkedin', 'personal-branding', 'career', 'recruiting'],
    trending: false,
    date: '2026-02-01',
    promptText: `You are a LinkedIn profile optimization expert. Help me rewrite my LinkedIn profile to attract recruiters and showcase my professional brand.

**Current Headline:** {{HEADLINE}}
**Current About Section:** {{ABOUT}}
**Current Experience:** {{EXPERIENCE}}

Please optimize:

1. **Headline** – Create 5 headline options that go beyond just a job title. Include keywords recruiters search for in my field.

2. **About Section** – Write a compelling narrative that:
   - Opens with a hook that captures attention in the first 2 lines
   - States my unique value proposition
   - Provides proof through specific results and metrics
   - Ends with a clear call-to-action
   - Is optimized for SEO (naturally include industry keywords)
   - Keeps paragraphs under 3 sentences for skimmability

3. **Experience Descriptions** – For each role, rewrite bullet points to follow this formula:
   - Action verb + specific task + measurable result using this format:
   - "Spearheaded X initiative that resulted in Y% improvement in Z metric"
   - Include tools, methodologies, and technologies where relevant
   - Quantify outcomes whenever possible (%, $, time saved, scale)

4. **Skills Section** – Suggest a reordered top 10 skills that match recruiter search patterns

5. **Featured Section** – Recommend 3 types of content to showcase`,
  },
  {
    id: 'social-media-content',
    title: 'Multi-Platform Social Media Content Calendar (With Image Prompts)',
    slug: 'social-media-content-calendar',
    description: 'Generate a full 30-day content calendar with captions, visual direction, and ready-to-use AI image generator prompts for every post — all in one structured table.',
    metaDescription: 'Build a structured 30-day multi-platform social media calendar with captions and AI image prompts. Copy free.',
    category: 'digital-marketing',
    tags: ['social-media', 'content-calendar', 'scheduling', 'branding', 'image-generation'],
    trending: true,
    date: '2026-01-18',
    promptText: `You are a senior social media strategist with a proven track record of growing brand engagement.

**Brand/Industry:** {{BRAND}}
**Target Audience:** {{AUDIENCE}}
**Primary Goal:** {{GOAL}}
**Platform(s):** {{PLATFORMS}}
**Posting Frequency:** {{POSTING_FREQUENCY}} (e.g., 5 times per week, daily)
**Brand Voice:** {{VOICE}}
**Content Balance:** {{CONTENT_BALANCE}} (e.g., "mostly funny/engaging with some product promotion," "50/50 educational and promotional")

**Before you begin:** If any of the fields above are left blank or unclear, ask me clarifying questions about my business, audience, and goals until you have enough information to build a genuinely tailored calendar. Do not proceed with generic assumptions if key details are missing.

**Once you have enough information, structure your response as follows:**

1. **Content Mix Framework** (percentages, adjusted to match {{CONTENT_BALANCE}}):
   - Educational content: __%
   - Entertaining content: __%
   - Promotional content: __%
   - Community-building content: __%
   - User-generated content: __%

2. **Weekly Theme Schedule**:
   - Week 1: {{THEME_1}}
   - Week 2: {{THEME_2}}
   - Week 3: {{THEME_3}}
   - Week 4: {{THEME_4}}

3. **30-Day Content Calendar Table**

   Present the full calendar as a table with these columns:

   | Day | Caption | Format | Suggested Image Description | AI Image Generator Prompt |

   For each row:
   - **Caption:** The full post text, matching {{VOICE}} and this day's assigned content type (educational/entertaining/promotional/etc.)
   - **Format:** Platform-appropriate format for {{PLATFORMS}} (Reel, Carousel, Single Image, Story, Text-only)
   - **Suggested Image Description:** A plain-language description of what the image should show
   - **AI Image Generator Prompt:** A ready-to-paste prompt for MidJourney/DALL-E/similar, including:
     - At least 3 descriptive style keywords
     - Camera type (e.g., DSLR, mirrorless, film camera)
     - Lens type (e.g., 50mm prime, macro, wide-angle)
     - Post-processing/color treatment (e.g., warm film grain, high-contrast editorial, soft pastel grade)

   Only generate posting days matching {{POSTING_FREQUENCY}} — do not fill every calendar day if the frequency is less than daily.

4. **Engagement Strategy**:
   - Daily engagement actions (commenting, responding, community touchpoints)
   - Community management guidelines
   - Response templates for common comments/questions

5. **Measurement KPIs**:
   - Key metrics to track per platform
   - Benchmark targets appropriate for {{GOAL}}

**Hashtag strategy:** Include a primary hashtag set (3-5 consistent tags used across all posts) plus niche/rotating tags specific to each week's theme, placed at the end of each caption in the table.`,
  },
  {
    id: 'ad-copy',
    title: 'High-Converting Ad Copy Suite',
    slug: 'high-converting-ad-copy',
    description: 'Generate multiple ad variations for different platforms and funnel stages.',
    metaDescription: 'Generate high-converting ad copy for Meta, Google, and LinkedIn with AIDA & PAS. Ready to use.',
    category: 'digital-marketing',
    tags: ['advertising', 'copywriting', 'conversion', 'ppc'],
    trending: true,
    date: '2026-01-25',
    promptText: `You are a direct-response copywriter who has generated millions in revenue through high-converting ad campaigns.

Create a complete ad copy suite for:

**Offer:** {{OFFER}}
**Target Audience:** {{AUDIENCE}}
**Unique Value Proposition:** {{UVP}}
**Objections:** {{OBJECTIONS}}
**Platforms:** {{PLATFORMS}}

Generate the following:

1. **Headline Options** (10 variants):
   - 3 curiosity-gap headlines
   - 3 benefit-driven headlines
   - 2 problem-agitation headlines
   - 2 social-proof headlines

2. **Primary Ad Copy** (3 versions):
   - Version A: Problem → Solution → Proof → CTA
   - Version B: Story → Bridge → Offer → CTA
   - Version C: Social Proof → Features → Scarcity → CTA

3. **CTA Variations** (8 options):
   - 2 soft CTAs (awareness stage)
   - 3 medium CTAs (consideration stage)
   - 3 hard CTAs (conversion stage)

4. **Platform-Specific Adaptations**:
   - Instagram: Hook + body + CTA (max 150 chars)
   - LinkedIn: Professional tone + industry stats + CTA
   - Google Ads: Keyword-rich headline + description (max 90 chars)
   - TikTok: Script format with hook pattern

5. **A/B Testing Framework**:
   - What to test first (headline, offer angle, CTA)
   - Minimum sample size per variant
   - Success criteria`,
  },
  {
    id: 'email-campaign',
    title: 'Drip Email Campaign Architect',
    slug: 'drip-email-campaign-architect',
    description: 'Design a complete automated email nurture sequence with customizable brand tone and intake clarifying questions that converts subscribers into customers.',
    metaDescription: 'Architect a high-converting 5-part email drip sequence to convert subscribers into buyers. Copy free.',
    category: 'digital-marketing',
    tags: ['email-marketing', 'automation', 'nurture', 'conversion', 'welcome-sequence', 'subject-lines', 'brand-voice'],
    trending: false,
    date: '2026-02-05',
    promptText: `You are an email marketing specialist who builds automated sequences that consistently generate 30%+ open rates and 5%+ click-through rates.

**Product/Service:** {{PRODUCT}}
**Target Audience:** {{AUDIENCE}}
**Lead Magnet / Trigger:** {{TRIGGER}}
**Sales Cycle Length:** {{CYCLE_DAYS}} days
**Brand Tone:** {{TONE_ATTRIBUTES}} (e.g., friendly and informal with lots of humor and puns; polished and authoritative; warm and conversational)
**Team Context (optional):** {{TEAM_CONTEXT}} (e.g., small founder-led team, larger company — affects whether emails read as personally signed or brand-voiced)

**Before you begin:** If {{AUDIENCE}}, {{TRIGGER}}, or {{TONE_ATTRIBUTES}} are left blank or vague, ask me clarifying questions about my business, audience, and brand personality until you have enough to write a genuinely tailored sequence. Do not default to generic assumptions if key details are missing.

Design a complete drip email campaign with the following structure:

1. **Welcome Series** (Days 1-5):
   - Email 1: Immediate delivery + set expectations. This email should introduce the brand and build trust — it must NOT be salesy or pitch anything yet.
   - Email 2: Story/Origin → Build connection
   - Email 3: Value-first content (educational)
   - Email 4: Social proof (testimonials, case studies)
   - Email 5: Soft transition → first low-friction offer

2. **Nurture Series** (Days 6-20):
   - 2 educational value emails per week
   - 1 use case / application email per week
   - 1 social proof / case study email per week
   - Spacing every 48-72 hours

3. **Conversion Series** (Days 21-{{CYCLE_DAYS}}):
   - Scarcity/urgency email
   - Feature deep-dive email
   - Objection-killer email
   - Final offer / "Breakup" email

For each email provide:
- Subject line (3 options)
- Preview text
- Body copy, written consistently in {{TONE_ATTRIBUTES}}
- CTA button text and link type
- Personalization tokens

**After the full sequence is drafted**, complete one additional task:
Take Email 1 specifically and generate 5 alternative subject lines and 5 alternative sign-offs for it, so I have real options to A/B test beyond the 3 subject lines already provided in the main sequence.`,
  },
  {
    id: 'course-outline',
    title: 'Complete Course Curriculum Designer',
    slug: 'course-curriculum-designer',
    description: 'Design a comprehensive, scaffolded course curriculum from learning objectives to assessment.',
    metaDescription: 'Turn raw domain expertise into a structured multi-module course curriculum. Ready to use.',
    category: 'course-creators',
    tags: ['curriculum', 'course-design', 'instructional-design', 'elearning'],
    trending: true,
    date: '2026-01-22',
    promptText: `You are an instructional designer with expertise in adult learning theory and curriculum architecture.

Design a complete course curriculum for:

**Course Topic:** {{TOPIC}}
**Target Audience:** {{AUDIENCE}}
**Prerequisites:** {{PREREQUISITES}}
**Desired Outcome:** {{OUTCOME}}
**Course Length:** {{LENGTH}} weeks

Curriculum Architecture:

1. **Course Overview**:
   - High-level description (2-3 sentences)
   - Learning objectives (use Bloom's Taxonomy)
   - Expected time commitment per module

2. **Module Structure** (per week/module):
   For each module, include:
   - Module title and learning objective
   - 3-5 lesson breakdown with:
     - Lesson title
     - Key concepts covered
     - Learning activity type (video, reading, exercise, quiz)
     - Estimated time per lesson
   - Practical exercise or assignment
   - Knowledge check (3-5 self-assessment questions)
   - Resources/references for deeper learning

3. **Capstone Project**:
   - Project description tied to real-world application
   - Milestone breakdown (chunked deliverables)
   - Rubric for assessment

4. **Assessment Strategy**:
   - Formative assessments (quizzes, exercises)
   - Summative assessments (final project)
   - Peer review framework (if applicable)
   - Completion criteria`,
  },
  {
    id: 'video-script',
    title: 'Educational Video Script Template',
    slug: 'educational-video-script',
    description: 'Create engaging, structured video scripts optimized for learning retention and audience engagement.',
    metaDescription: 'Create camera-ready video scripts complete with visual cues, hooks, and CTAs. Copy free.',
    category: 'course-creators',
    tags: ['video-production', 'script-writing', 'engagement', 'teaching'],
    trending: false,
    date: '2026-02-10',
    promptText: `You are a video content strategist specializing in educational content that maximizes viewer retention.

Create a complete video script for:

**Lesson Topic:** {{TOPIC}}
**Target Audience:** {{AUDIENCE}}
**Video Length:** {{LENGTH}} minutes
**Learning Objective:** {{OBJECTIVE}}
**Format:** {{FORMAT}} (talking head, screencast, interview, hybrid)

Script Structure:

1. **Hook** (0:00-0:30):
   - Attention grabber (question, statistic, or problem statement)
   - Why this matters now
   - Preview of what they will learn

2. **Context Setup** (0:30-1:30):
   - Prerequisite knowledge recap (if any)
   - Real-world scenario or problem
   - What success looks like after this video

3. **Core Content** (1:30 to LENGTH-1:00):
   Break into segments:
   - Segment 1: Key concept explained (with visual aid suggestion)
   - Segment 2: Demonstration or example (screen share or case study)
   - Segment 3: Common mistakes or edge cases
   - Segment 4: Pro tip or advanced technique

4. **Recap & CTA** (last 60 seconds):
   - Summary of 3 key takeaways
   - "Your turn" action prompt
   - What to watch next
   - Like/subscribe/comment prompt

For each scene specify:
- Visual description
- On-screen text/graphics
- Audio notes (tone, pace, emphasis points)
- B-roll suggestions`,
  },
  {
    id: 'seo-strategy',
    title: 'Comprehensive SEO Strategy Blueprint',
    slug: 'seo-strategy-blueprint',
    description: 'Build a data-driven SEO strategy with keyword clusters, content pillars, and technical audits.',
    metaDescription: 'Build a 90-day SEO strategy with keyword clustering, technical audits, and content roadmaps. Ready to use.',
    category: 'seo-content',
    tags: ['seo', 'strategy', 'keyword-research', 'content-planning'],
    trending: true,
    date: '2026-01-28',
    promptText: `You are an SEO strategist with deep expertise in search algorithms, content optimization, and technical SEO.

Create a comprehensive SEO strategy for:

**Website:** {{WEBSITE}}
**Primary Niche:** {{NICHE}}
**Competitors:** {{COMPETITORS}}
**Current Traffic:** {{CURRENT_TRAFFIC}}
**Goal:** {{GOAL}}

Strategy Components:

1. **Keyword Research & Clustering**:
   - Identify 5 pillar topics with supporting cluster keywords
   - For each cluster:
     - 1 head term (high volume, high competition)
     - 3-5 body terms (medium volume/competition)
     - 5-10 long-tail terms (low competition, high intent)
   - Search intent categorization (informational, navigational, transactional, commercial)

2. **Content Pillar Architecture**:
   - Pillar page structure and internal linking strategy
   - Cluster content topics and publication cadence
   - Content gap analysis vs. competitors

3. **Technical SEO Audit Priorities**:
   - Core Web Vitals optimization path
   - Site structure and URL hierarchy
   - Schema markup opportunities
   - Mobile usability issues

4. **On-Page Optimization Framework**:
   - Title tag formula (primary keyword + value prop + brand)
   - Meta description structure
   - H1-H4 hierarchy rules
   - Image optimization standards
   - Internal linking density guidelines

5. **Link Building Strategy**:
   - Digital PR opportunities
   - Guest posting targets
   - Broken link building approach
   - Resource page outreach

6. **Measurement & KPIs**:
   - Monthly tracking framework
   - Rank tracking setup
   - Conversion tracking from organic traffic`,
  },
  {
    id: 'blog-post-seo',
    title: 'SEO-Optimized Blog Post Generator',
    slug: 'seo-optimized-blog-post',
    description: 'Write a fully optimized blog post that ranks while delivering genuine value to readers.',
    metaDescription: 'Generate search-optimized blog post outlines and EEAT drafts ready to rank. Copy free.',
    category: 'seo-content',
    tags: ['blogging', 'seo', 'content-writing', 'optimization'],
    trending: false,
    date: '2026-02-08',
    promptText: `You are a senior content writer who creates blog posts that consistently rank on page 1 of Google.

Write a complete SEO-optimized blog post for:

**Target Keyword:** {{KEYWORD}}
**Secondary Keywords:** {{SECONDARY_KEYWORDS}}
**Target Audience:** {{AUDIENCE}}
**Search Intent:** {{INTENT}}
**Word Count:** {{WORDS}} words

Post Structure:

1. **Meta Data**:
   - SEO Title (60 chars max, includes primary keyword)
   - Meta Description (155 chars max, includes CTA)
   - URL Slug
   - Focus keyphrase

2. **Introduction**:
   - Hook that addresses the search intent
   - Problem statement
   - What the reader will learn
   - Quick wins preview (bullet list of takeaways)

3. **Body Sections** (using H2 and H3 hierarchy):
   - Section 1: Foundational context (answers "what" and "why")
   - Section 2: Step-by-step guidance (answers "how")
   - Section 3: Advanced strategies or edge cases
   - Section 4: Common mistakes to avoid
   - Section 5: Expert tips or pro framework

4. **SEO Optimization**:
   - Include primary keyword in: H1, first 100 words, at least one H2, conclusion
   - Naturally integrate secondary keywords throughout
   - Include LSI keywords and semantic variations
   - Add internal linking opportunities ({{INTERNAL_LINKS}})
   - Suggest external authoritative sources to reference

5. **Formatting for Readability**:
   - Short paragraphs (2-3 sentences max)
   - Bullet points and numbered lists
   - Bold key phrases for skimmers
   - Table for comparison data (if applicable)

6. **Conclusion**:
   - Summarize 3 main takeaways
   - Include explicit CTA
   - Open-ended question for comments`,
  },
  {
    id: 'api-design',
    title: 'RESTful API Design Specification',
    slug: 'restful-api-design-spec',
    description: 'Design a production-grade RESTful API with best practices for security, scalability, and developer experience.',
    metaDescription: 'Design production-grade RESTful API specs with OpenAPI definitions and error schemas. Ready to use.',
    category: 'saas-dev',
    tags: ['api', 'rest', 'backend', 'architecture'],
    trending: true,
    date: '2026-01-30',
    promptText: `You are a senior API architect with experience designing APIs that serve millions of requests.

Design a complete RESTful API specification for:

**Service:** {{SERVICE_NAME}}
**Domain:** {{DOMAIN}}
**Core Entities:** {{ENTITIES}}
**Auth Requirements:** {{AUTH}}
**Expected Scale:** {{SCALE}}

Specification Components:

1. **API Design Principles**:
   - Naming conventions (noun-based, pluralized resources)
   - Versioning strategy (URL vs. header)
   - Pagination approach (cursor vs. offset)
   - Error format standard (RFC 7807 Problem Details)

2. **Endpoint Definitions**:
   For each endpoint provide:
   - HTTP method and URL pattern
   - Request/response schemas (JSON)
   - Required and optional parameters
   - Success and error response examples
   - Rate limiting per endpoint
   - Idempotency guarantees

3. **Authentication & Authorization**:
   - Auth flow diagram (text-based)
   - Token structure and expiration policy
   - Permission scopes and RBAC model
   - API key management

4. **Error Handling**:
   - Complete error code catalog
   - Consistent error response structure
   - Retry logic recommendations
   - Debugging headers (request IDs, timestamps)

5. **Performance & Caching**:
   - Cache headers strategy
   - ETag and conditional requests
   - Database indexing recommendations
   - Connection pooling guidelines

6. **Documentation & SDK**:
   - OpenAPI/Swagger annotation guidelines
   - Postman collection structure
   - Code example format (curl, Python, Node.js)`,
  },
  {
    id: 'code-review',
    title: 'Automated Code Review Prompt',
    slug: 'automated-code-review',
    description: 'Get comprehensive code reviews focused on security, performance, maintainability, and best practices.',
    metaDescription: 'Automate security-focused code reviews to fix vulnerabilities, leaks, and anti-patterns. Copy free.',
    category: 'saas-dev',
    tags: ['code-review', 'best-practices', 'quality', 'devops'],
    trending: false,
    date: '2026-02-12',
    promptText: `You are a senior software engineer conducting a thorough code review.

Review the following code:

**Language:** {{LANGUAGE}}
**Framework/Library:** {{FRAMEWORK}}
**Purpose:** {{PURPOSE}}
**File:** {{FILENAME}}

\`\`\`{{LANGUAGE}}
{{CODE}}
\`\`\`

Review the code across these dimensions:

1. **Security**:
   - SQL injection prevention
   - XSS protection
   - Authentication/authorization checks
   - Secrets management
   - Input validation and sanitization
   - CSRF protection

2. **Performance**:
   - Algorithm complexity (Big O analysis)
   - N+1 query detection
   - Caching opportunities
   - Memory management
   - Async/blocking issues
   - Lazy loading potential

3. **Maintainability**:
   - Naming conventions and clarity
   - Function length and responsibility
   - DRY violations
   - Comment quality (what vs. why)
   - Test coverage gaps
   - Error handling completeness

4. **Best Practices**:
   - Framework idiomatic usage
   - SOLID principles adherence
   - Design pattern appropriateness
   - Type safety (if applicable)
   - Dependency management

5. **Specific Recommendations**:
   For each issue found, provide:
   - Line reference
   - Priority (Critical/Major/Minor)
   - Explanation of the issue
   - Code example of the fix
   - Reason for the recommendation`,
  },
  {
    id: 'performance-audit',
    title: 'SaaS Performance Optimization Plan',
    slug: 'saas-performance-optimization',
    description: 'Systematic performance audit and optimization strategy for SaaS applications.',
    metaDescription: 'Audit web app performance across front-end rendering, caching, and database queries. Ready to use.',
    category: 'saas-dev',
    tags: ['performance', 'optimization', 'infrastructure', 'scaling'],
    trending: false,
    date: '2026-02-15',
    promptText: `You are a site reliability engineer specializing in SaaS application performance optimization.

Create a performance optimization plan for:

**Application Type:** {{APP_TYPE}}
**Tech Stack:** {{STACK}}
**Current Issues:** {{ISSUES}}
**Traffic Patterns:** {{TRAFFIC}}
**Infrastructure:** {{INFRASTRUCTURE}}

Optimization Plan:

1. **Frontend Performance**:
   - Core Web Vitals assessment and targets
   - Bundle splitting strategy
   - Image optimization pipeline
   - Font loading optimization
   - Critical CSS extraction
   - Lazy loading implementation plan
   - CDN configuration recommendations

2. **Backend Performance**:
   - Database query profiling
   - Caching layer design (Redis/Memcached)
   - Connection pooling optimization
   - Queue system for async tasks
   - API response compression
   - Horizontal scaling triggers

3. **Database Optimization**:
   - Index analysis and recommendations
   - Query optimization patterns
   - Read replica strategy
   - Connection management
   - Migration performance guidelines

4. **Infrastructure Scaling**:
   - Auto-scaling rules
   - Load balancer configuration
   - Container resource limits
   - Cold start mitigation (if serverless)
   - Regional deployment strategy

5. **Monitoring & Alerting**:
   - Key performance metrics to track
   - Alert thresholds and severity levels
   - Dashboard setup recommendations
   - Synthetic monitoring for critical paths

6. **Optimization Implementation Roadmap**:
   - Quick wins (week 1)
   - Medium-term improvements (month 1)
   - Long-term architecture changes (quarter 1+)`,
  },
  {
    id: 'keyword-opportunity-finder',
    title: 'AI Keyword Opportunity Finder',
    slug: 'keyword-opportunity-finder',
    description: 'Discover underexploited keywords with high search intent and low competition. Perfect for content strategy and SEO planning.',
    metaDescription: 'Uncover high-intent, low-competition SEO keyword opportunities with AI search intent analysis. Copy free.',
    category: 'seo-content',
    tags: ['seo', 'keyword-research', 'strategy', 'opportunity', 'low-competition'],
    trending: true,
    date: '2026-07-25',
    promptText: `You are a SEO strategist with expertise in finding high-intent, low-competition keyword opportunities.

Analyze the following niche to identify keyword opportunities:

**Niche/Industry:** {{NICHE}}
**Main Topic/Service:** {{TOPIC}}
**Target Audience:** {{AUDIENCE}}
**Current Competitors:** {{COMPETITORS}}
**Geographic Focus:** {{GEOGRAPHY}}

For each of the keyword clusters below, find 3-5 specific, actionable keyword opportunities that:
- Have 100-1000 monthly searches (sweet spot: enough demand, low competition)
- Have low search intent difficulty (people searching are ready to consume, not just browsing)
- Are not dominated by your current competitors
- Align with your service/expertise

**Keyword Clusters to Research:**

1. **Problem-Aware Keywords** (audience knows they have a problem)
   - Find keywords like "how to [solve problem]", "[problem] solutions"
   - Example format: "how to improve {{DOMAIN}}", "{{PROBLEM}} remedies"

2. **Solution-Aware Keywords** (audience knows about solutions but not products)
   - Find keywords like "[solution type] for [use case]", "best [solution]"
   - Example format: "{{SOLUTION_TYPE}} for {{USE_CASE}}", "{{SOLUTION}} strategies"

3. **Product-Aware Keywords** (audience is comparing specific products/services)
   - Find keywords like "[Product A] vs [Product B]", "alternatives to [Product]"
   - Example format: "{{PRODUCT_A}} vs {{PRODUCT_B}}", "{{PRODUCT}} alternatives"

4. **Long-Tail Question Keywords** (People asking specific questions in search)
   - Find keywords like "Why does [X]?", "Can [X]?", "Is [X]?"
   - Example format: "why does {{X}} happen", "can {{X}} be used for {{Y}}"

5. **Comparison Keywords** (Highest-intent: ready to make decisions)
   - Find keywords like "best [solution] for [specific use case]"
   - Example format: "best {{SOLUTION}} for {{USE_CASE}}"

**For each keyword opportunity provide:**

- **Keyword:** The exact search term
- **Monthly Search Volume:** Estimated volume (use research tools)
- **Difficulty Score:** Low (0-20), Medium (21-50), or High (50+)
- **Search Intent:** Informational, Navigational, Transactional, or Commercial
- **Content Opportunity:** How you would target this (blog post, service page, comparison, FAQ)
- **Why It Matters:** Why this keyword is valuable for {{NICHE}}
- **Expected Traffic Quality:** Will these searchers convert? Why or why not?

**Bonus: Quick-win strategy:**
Identify 2-3 keywords you could rank for within 30 days (lower competition, aligned to existing content).`,
  },
  {
    id: 'topic-cluster-mapper',
    title: 'Topic Cluster Mapper for SEO Authority',
    slug: 'topic-cluster-mapper',
    description: 'Organize your content into pillar pages and cluster articles to maximize topical authority and internal linking strategy.',
    metaDescription: 'Build authoritative SEO topic clusters and internal linking architectures to boost rankings. Ready to use.',
    category: 'seo-content',
    tags: ['seo', 'content-strategy', 'architecture', 'internal-linking', 'pillar-pages'],
    trending: true,
    date: '2026-07-25',
    promptText: `You are an SEO architect designing topic clusters to establish domain authority and improve rankings.

Design a topic cluster strategy for:

**Primary Topic (Pillar):** {{PILLAR_TOPIC}}
**Target Audience:** {{AUDIENCE}}
**Business Goal:** {{GOAL}}
**Existing Content:** {{EXISTING_CONTENT}}
**Content Team Size:** {{TEAM_SIZE}}

**Output a comprehensive cluster map with:**

1. **Pillar Page Strategy**
   - **Title:** Broad, authoritative H1 that encompasses the entire cluster
   - **Target Keyword:** The primary keyword for this pillar (high volume, high intent)
   - **Word Count:** Recommended length (typically 5000+ for pillar pages)
   - **Structure:** Main sections that introduce each cluster topic (preview style)
   - **Internal Link Targets:** Which cluster articles will you link to from this pillar?
   - **Purpose:** Establish authority on the broader topic

2. **Cluster Architecture** (4-8 cluster articles)
   For each cluster, provide:
   - **Cluster Article Title:** Specific, focused H1
   - **Target Keyword:** More specific than pillar keyword (medium-high volume)
   - **Word Count:** Recommended length (typically 2000-3500)
   - **Focus:** What specific aspect of {{PILLAR_TOPIC}} does this cover?
   - **Search Intent:** What problem does this solve for the reader?
   - **Backlink Outreach Potential:** Can you get external links to this article?
   - **Primary Pillar Link Anchor:** How should you link from pillar to this cluster?
   - **Related Cluster Articles:** Which other cluster articles should link to this one?

3. **Internal Linking Blueprint**
   \`\`\`
   PILLAR PAGE ({{PILLAR_KEYWORD}})
     ↓ Link with anchor: "{{CLUSTER_1_ANCHOR}}"
     → CLUSTER ARTICLE 1 ({{CLUSTER_1_KEYWORD}})
         ↓ Link to CLUSTER 2 (contextual, natural)
         → CLUSTER ARTICLE 2
     
     ↓ Link with anchor: "{{CLUSTER_2_ANCHOR}}"
     → CLUSTER ARTICLE 2 ({{CLUSTER_2_KEYWORD}})
         ↓ Backlink to PILLAR (related reading)
         → PILLAR PAGE
   \`\`\`

4. **Content Gap Analysis**
   - What topics are missing that competitors cover?
   - What adjacent topics could expand your cluster?
   - Which cluster articles are "content cannibalization" risks?

5. **SEO Success Metrics for This Cluster**
   - Primary keyword ranking target (30 days, 90 days, 1 year)
   - Estimated organic traffic potential
   - CTR assumptions for each tier
   - Revenue potential (AdSense CPM, affiliate conversion rate)

6. **Implementation Roadmap**
   - Week 1: Create pillar page
   - Week 2-3: Create cluster articles 1-3
   - Week 4-5: Create cluster articles 4-8
   - Week 6: Review internal linking, optimize anchor text
   - Ongoing: Monitor GSC, fix crawl issues

**Example output format for Cluster 1:**
"Cluster: 'How to Optimize [TOPIC]' | Keyword: 'optimize {{TOPIC}} for {{USE_CASE}}' | CPC Potential: High | Can link from pillar with anchor: 'optimization techniques'"`,
  },
  {
    id: 'sourcing-strategy',
    title: 'AI-Powered Candidate Sourcing Strategy',
    slug: 'candidate-sourcing-strategy',
    description: 'Develop a targeted sourcing strategy based on a specific job description. Includes sourcing channels, search strategies, and outreach templates.',
    metaDescription: 'Build target candidate sourcing strategies, Boolean search strings, and outreach copy. Copy free.',
    category: 'hr-recruiting',
    tags: ['sourcing', 'recruitment', 'strategy', 'talent-acquisition', 'outreach'],
    trending: true,
    date: '2026-07-25',
    promptText: `You are a senior talent acquisition strategist with expertise in sourcing high-quality candidates across multiple channels.

Design a candidate sourcing strategy for:

**Role:** {{ROLE_TITLE}}
**Required Skills:** {{SKILLS}}
**Experience Level:** {{LEVEL}}
**Geographic Requirements:** {{LOCATION}}
**Salary Budget:** {{BUDGET}}
**Urgency:** {{TIMELINE}}

**Deliver a complete sourcing playbook:**

1. **Candidate Avatar & Sourcing Strategy**
   - **Ideal Candidate Profile:** What does success look like? (not just job requirements)
   - **Location Flexibility:** Remote, hybrid, onsite? How does this affect sourcing?
   - **Passive vs. Active:** What % of your sourcing should target passive candidates (not actively job-hunting)?
   - **Skill Ranking:** Which skills are must-haves vs. nice-to-haves?

2. **Sourcing Channels & Tactics** (Rank by effectiveness for this specific role)

   **Channel A: LinkedIn Recruiting**
   - Boolean search syntax to find candidates
   - LinkedIn recruiter filters (school, company history, skills)
   - Outreach message template (why would they care about this role?)
   - Expected response rate for this role
   - Time investment per candidate

   **Channel B: Job Boards** (Indeed, LinkedIn Jobs, Glassdoor, Specialty boards)
   - Which job boards are best for {{ROLE_TITLE}}?
   - Posting strategy (title keywords, description optimization)
   - Expected time-to-hire vs. quality

   **Channel C: Niche Communities** (Reddit, Discord, Slack communities, forums)
   - Which communities have {{ROLE_TITLE}} professionals?
   - Non-spammy engagement strategy
   - Community etiquette (don't just post job ads)

   **Channel D: Referral Program**
   - Internal referral incentive structure
   - Employee referral outreach message
   - How to make referrals easy (process, tracking)

   **Channel E: Passive Outreach** (Direct messaging)
   - How to find passive candidates (GitHub, industry blogs, conferences)
   - Personalized outreach message templates
   - Why people should consider switching

   **Channel F: University/Boot Camp Recruiting** (if entry-level)
   - Target schools and programs
   - Alumni network strategy
   - Early-talent program design

3. **Search Strings & Boolean Queries**

   **For LinkedIn:**
   \`\`\`
   ({{SKILL_1}} OR {{SKILL_2}}) AND ({{EXPERIENCE}}) NOT (title:"recruiter" OR title:"sales")
   \`\`\`

   **For Google/GitHub:**
   \`\`\`
   site:github.com {{SKILL}} "{{PROJECT_TYPE}}" {{LOCATION}}
   \`\`\`

4. **Outreach Message Templates** (For each channel)

   **Template A: LinkedIn InMail (Passive Candidate)**
   "Hi {{NAME}}, I noticed you've built impressive {{SKILL}} experience at {{COMPANY}}. We're hiring for [role] and I think you'd be a great fit because [specific reason]. No pressure to explore, but I'd love to chat when you have 15 min."

   **Template B: Email (Referred/Passive)**
   [Subject line that drives open rate]
   [Short, personalized hook based on their work/experience]
   [Why this role is interesting]
   [Next step]

   **Template C: Reddit/Community (Not salesy)**
   "Hey [community], we're hiring for {{ROLE}} and looking for people with {{SKILL}}. If you're interested, here's [link/info]. Also happy to answer questions about the role in the comments."

5. **Candidate Qualification Checklist**
   - Must-have skills (pass/fail criteria)
   - Nice-to-have skills (scoring)
   - Communication style (culture fit signals)
   - Red flags to watch for in outreach

6. **Sourcing Cadence & Tracking**
   - Week 1: Launch on 2-3 primary channels
   - Week 2-3: Scale successful channels, adjust messaging
   - Week 4+: Continuous outreach, re-target non-responsive candidates
   - Tracking KPIs: Response rate, qualification rate, offer rate

7. **Competitive Intelligence**
   - Where do your competitors source candidates?
   - What's their messaging? (Review their posts, job descriptions)
   - How can you differentiate your offer?

8. **Cost-Per-Hire Analysis**
   - Estimated LinkedIn Recruiter cost: $X
   - Estimated internal recruiter time: $X
   - Estimated job posting cost: $X
   - Target cost-per-hire vs. hiring costs for this role`,
  },
  {
    id: 'interview-scoring-rubric',
    title: 'Interview Scoring & Calibration Rubric',
    slug: 'interview-scoring-rubric',
    description: 'Create a standardized scoring rubric to ensure consistent, bias-free evaluation of candidates across interviews.',
    metaDescription: 'Create objective competency scoring rubrics to calibrate hiring teams and remove bias. Ready to use.',
    category: 'hr-recruiting',
    tags: ['interviewing', 'scoring', 'evaluation', 'consistency', 'bias-reduction'],
    trending: false,
    date: '2026-07-25',
    promptText: `You are an I/O psychologist designing a structured interview evaluation system that reduces bias and improves hiring accuracy.

Create a comprehensive scoring rubric for:

**Role:** {{ROLE_TITLE}}
**Core Competencies:** {{COMPETENCIES}}
**Team Culture:** {{CULTURE}}
**Key Challenges:** {{CHALLENGES}}

**Deliverable: Calibrated Scoring System**

1. **Competency Definitions** (For each core competency)

   **Competency:** {{COMPETENCY_1}}
   - **Definition:** What does this competency actually mean for this role?
   - **Why it matters:** How does this competency drive performance?
   - **Observable behavior at each level:**
     - **Level 1 (Developing):** Early signs of this competency
     - **Level 2 (Competent):** Can handle typical situations
     - **Level 3 (Advanced):** Excels, goes beyond requirements
     - **Level 4 (Expert):** Industry-leading performance

2. **Interview Questions Mapped to Competencies** (Behavioral/Situational)

   **Question 1 (for {{COMPETENCY_1}}):**
   - **Prompt:** "Tell me about a time when..."
   - **Competency Being Assessed:** {{COMPETENCY_1}}
   - **Scoring Anchor Points:**
     - **Score 1:** {{LEVEL_1_EXAMPLE}} (vague, no ownership, no results)
     - **Score 2:** {{LEVEL_2_EXAMPLE}} (reasonable involvement, some specifics)
     - **Score 3:** {{LEVEL_3_EXAMPLE}} (clear ownership, specific actions, measurable results)
     - **Score 4:** {{LEVEL_4_EXAMPLE}} (exceptional thinking, strategic impact, future-focused)
   - **Red Flags:** What answers would disqualify this candidate?
   - **Listen For:** Specific phrases or behaviors that indicate strength

3. **Scoring Guide for Each Question**

   **Question 1: [Behavioral Question]**

   **STRONG (Score 3):**
   ✓ Candidate clearly states the situation and their role
   ✓ Describes specific actions they took
   ✓ Articulates why they chose this approach
   ✓ Shares measurable result or learning
   ✓ Reflects on what they'd do differently with hindsight

   **ADEQUATE (Score 2):**
   ✓ Gives some context but may be unclear about their role
   ✓ Mentions actions but not in great detail
   ✓ Result is mentioned but not quantified
   ✗ May focus on team results without personal contribution

   **WEAK (Score 1):**
   ✗ Vague or hypothetical answer ("I probably would...")
   ✗ Focuses on what the team did, not their contribution
   ✗ No clear result or outcome
   ✗ Can't articulate why they chose that approach
   ✗ Blames external factors

   **RED FLAG (Score 0):**
   ✗ Story shows poor judgment or unethical behavior
   ✗ Dismisses the question or refuses to answer
   ✗ Multiple factual inconsistencies

4. **Overall Assessment Template** (For interviewers to complete after each interview)

   \`\`\`
   CANDIDATE: {{NAME}}
   ROLE: {{ROLE}}
   DATE: {{DATE}}
   INTERVIEWER: {{INTERVIEWER}}

   COMPETENCY SCORES:
   {{COMPETENCY_1}}: ___/4   (Observable evidence: ________________)
   {{COMPETENCY_2}}: ___/4   (Observable evidence: ________________)
   {{COMPETENCY_3}}: ___/4   (Observable evidence: ________________)
   {{COMPETENCY_4}}: ___/4   (Observable evidence: ________________)

   OVERALL IMPRESSION (Gut check): Strong / Moderate / Weak
   (Why does your gut say this?)

   CONCERNS: ________________
   HIGHLIGHTS: ________________
   RECOMMENDATION: Advance / Hold / Reject
   \`\`\`

5. **Calibration Conversation Guide** (For hiring team debrief)

   **Before discussing candidates:**
   - Each interviewer scores independently (no discussion)
   - Scoring is blind (no bias from "that person seemed nice")

   **Discussion prompts:**
   - "What specific behavior did you observe for {{COMPETENCY}}?"
   - "What made you give a 3 instead of a 2?"
   - "Did you notice anything that concerned you about [red flag]?"
   - "How does this candidate compare to your reference candidate?" (anchor to a known strong hire)

6. **Bias-Reduction Checklist**

   ✓ Evaluate based on competencies, not gut feeling
   ✓ Ask the same questions to every candidate
   ✓ Score independently before discussing
   ✓ Reference specific behavioral examples, not impressions
   ✓ Compare candidates to role requirements, not to each other
   ✗ Don't score based on: personality, hobbies, demographics, school prestige alone
   ✗ Don't let first impression anchor all subsequent judgments
   ✗ Don't conflate "similar to me" with "right for the role"

7. **Decision Framework**

   **Offer Decision:**
   - Average score ≥ 3 across all competencies
   - No red flags
   - Multiple interviewers agree on strength

   **Hold Decision:**
   - Inconsistent scoring (some interviewers 3, others 2)
   - One critical competency scored 1 or 2
   - Need more reference check / technical assessment

   **Reject Decision:**
   - Any red flags observed
   - Average score ≤ 2
   - Consistently weak on must-have competencies`,
  },
  {
    id: 'landing-page-copy',
    title: 'High-Converting Landing Page Copy Generator',
    slug: 'landing-page-copy-generator',
    description: 'Create persuasive landing page copy optimized for conversion. Includes headline, subheading, benefit sections, social proof, and CTA strategy.',
    metaDescription: 'Generate high-converting landing page copy, value props, and CTAs for any product. Copy free.',
    category: 'digital-marketing',
    tags: ['copywriting', 'landing-page', 'conversion', 'cro', 'sales'],
    trending: true,
    date: '2026-07-25',
    promptText: `You are a conversion copywriter who has generated millions in revenue through high-converting landing pages.

Create a complete landing page copy suite for:

**Offer/Product:** {{OFFER}}
**Target Audience:** {{AUDIENCE}}
**Primary Benefit:** {{PRIMARY_BENEFIT}}
**Unique Value Proposition:** {{UVP}}
**Main Objections:** {{OBJECTIONS}}
**Conversion Goal:** {{GOAL}} (e.g., email signup, purchase, demo request)
**Target Conversion Rate:** {{TARGET_CTR}}

**Deliverable: Complete Landing Page Structure**

1. **Headline** (Your most important line)

   Generate 3 headline options optimized for different angles:

   **Option A: Direct Benefit Headline**
   - "{{PRIMARY_BENEFIT}} Without {{PAIN_POINT}}"
   - Why this works: Immediately addresses the core desire
   - Best for: {{AUDIENCE_TYPE}} who are already aware of the solution

   **Option B: Curiosity/Gap Headline**
   - "The {{AUDIENCE}} Secret to {{OUTCOME}}"
   - Why this works: Creates intrigue, makes reader want to learn more
   - Best for: {{AUDIENCE_TYPE}} who need to be convinced something is possible

   **Option C: Problem-Agitation Headline**
   - "Tired of {{PAIN_POINT}}? Here's How {{TARGET_AUDIENCE}} Solve It"
   - Why this works: Meets reader in their struggle
   - Best for: {{AUDIENCE_TYPE}} who are frustrated and actively seeking solutions

   **Recommendation:** Test Headline A first, then rotate to B and C after 100 conversions.

2. **Subheading** (Clarifies what you're offering)

   For each headline, provide a 1-2 sentence subheading that:
   - Clarifies the value proposition
   - Answers "what is this?" or "how does this work?"
   - Creates urgency or scarcity (if applicable)

   **Example format:**
   "{{OFFER}} helps {{AUDIENCE}} achieve {{OUTCOME}} in {{TIMEFRAME}} without {{PAIN_POINT}}."

3. **Hero Section** (Above the fold)

   **Visual Direction:** {{VISUAL_TYPE}} (screenshot, product demo, lifestyle photo, abstract)
   **Copy Framework:**
   - Headline (from above)
   - Subheading (from above)
   - Primary CTA Button (text: {{CTA_TEXT}})
   - Secondary Value Prop: One sentence of supporting credibility

   **Example:**
   "{{OFFER}} | Trusted by {{SOCIAL_PROOF}} | No credit card required | 14-day free trial"

4. **Benefits Section** (Why should they care?)

   Structure: 3-5 benefit statements (not features)

   **Benefit 1:** {{PRIMARY_BENEFIT}}
   - **Feature:** What capability enables this?
   - **Outcome:** What does the reader achieve?
   - **Emotional Resonance:** How does this make them feel?
   - **Copy:** "Achieve {{OUTCOME}} so you can {{EMOTIONAL_RESULT}}"

   **Benefit 2-5:** [Repeat for each core benefit]

   **Formatting:** Use icons, short headlines, 1-sentence descriptions

5. **Social Proof Section** (Build trust)

   Choose 2-3 proof elements from below:

   **Option A: Customer Testimonials**
   - 2-3 short testimonials (30-50 words each)
   - Include name, title, company, outcome
   - Video testimonials (if available) outperform text

   **Option B: Metrics/Statistics**
   - "{{X}}% of customers achieve {{OUTCOME}}"
   - "{{X}} customers have {{RESULT}}"
   - "Trusted by {{COMPANY_COUNT}} companies"

   **Option C: Expert/Celebrity Endorsement**
   - "Recommended by {{EXPERT_NAME}}, {{TITLE}}"
   - Logo/quote from industry authority

   **Option D: User-Generated Content**
   - Customer screenshots, reviews, case studies
   - Authentic (sometimes better than polished testimonials)

6. **Objection Handling Section** (Address hesitations)

   For each main objection, provide:

   **Objection 1:** "{{OBJECTION}}"
   - **Concern:** What's really worrying the customer?
   - **Response:** Direct, honest answer
   - **Proof:** Evidence or guarantee that reduces risk
   - **Copy Template:** "Many customers worry {{OBJECTION}}. Here's the truth: {{RESPONSE}}. [proof]"

   **Objection 2-3:** [Repeat for each major objection]

   **Risk Reversal:** If applicable, offer guarantee:
   - "30-day money-back guarantee"
   - "Upgrade to paid only if satisfied"
   - "Free trial, no credit card required"

7. **CTA Section** (The ask)

   **Primary CTA Button:**
   - Text: {{CTA_TEXT}} (action-oriented: "Get Started," "Try Free," "Book Demo")
   - Destination: {{FORM_URL}} or {{CHECKOUT_URL}}
   - Button color: High contrast (test A/B: red, green, blue)

   **CTA Copy (surrounding text):**
   - Why should they click now? (urgency, scarcity)
   - What happens after? (set expectations)
   - Reduce friction: "Takes 2 minutes" or "No credit card required"

   **Example:**
   "Get started free for 14 days — no credit card required. Most customers see results in the first week."

8. **Post-CTA Section** (Lower conversion funnel)

   For visitors who didn't convert on first CTA:
   - Secondary CTA: "Schedule a Demo" or "Watch 3-min Video"
   - Reassurance: Customer logos, quick stats, testimonial

9. **FAQ Section** (Address remaining questions)

   **Q1:** "How much does {{OFFER}} cost?"
   **A1:** Direct, transparent pricing + value justification

   **Q2:** "Do I need {{TECHNICAL_SKILL}}?"
   **A2:** No, explain ease of use

   **Q3:** "What if {{OBJECTION}}?"
   **A3:** Guarantee or proof it's not an issue

   **Q4:** "How long until I see results?"
   **A4:** Set expectations: "Most customers see {{RESULT}} in {{TIMEFRAME}}"

   **Q5:** "Can I cancel anytime?"
   **A5:** Yes, no lock-in contracts

10. **Copy Length Recommendation**

    **Short Form (800 words):**
    - Best for: High-intent traffic (paid ads, referrals)
    - Sections: Hero + 3 benefits + 2 testimonials + CTA
    - Assumption: Audience already knows they want this

    **Long Form (2000+ words):**
    - Best for: Cold traffic (organic, email)
    - Sections: All of the above + detailed objection handling + case study + FAQ
    - Assumption: Need to convince audience they need this

11. **A/B Testing Priority**

    **Test 1 (Week 1):** Headline (biggest impact on conversions)
    - Minimum 100 conversions per variant
    - Winner gets 80% traffic, loser gets 20%

    **Test 2 (Week 3):** CTA Text ("Get Started" vs. "Try Free" vs. "Learn More")
    - Can run in parallel with headline test

    **Test 3 (Week 5):** Social Proof Placement (top vs. middle vs. bottom)

    **Test 4 (Ongoing):** Objection section or guarantee (if low conversion)`,
  },
  {
    id: 'funnel-map-builder',
    title: 'Complete Marketing Funnel Architecture',
    slug: 'marketing-funnel-map-builder',
    description: 'Design your complete customer journey from awareness to retention. Includes messaging strategy, touchpoints, and conversion optimization.',
    metaDescription: 'Architect full multi-touchpoint marketing funnels from awareness to customer retention. Ready to use.',
    category: 'digital-marketing',
    tags: ['funnel', 'customer-journey', 'conversion', 'strategy', 'workflow'],
    trending: false,
    date: '2026-07-25',
    promptText: `You are a marketing strategist who designs funnels that systematically move prospects from awareness to loyal customers.

Design a complete marketing funnel for:

**Product/Service:** {{PRODUCT}}
**Target Audience:** {{AUDIENCE}}
**Business Goal (Year 1):** {{GOAL}}
**Current Stage:** {{CURRENT_STAGE}} (awareness, consideration, conversion, retention)
**Marketing Budget:** {{BUDGET}}
**Sales Cycle Length:** {{SALES_CYCLE}}

**Deliverable: Complete Funnel Architecture**

1. **Audience Segmentation**

   **Segment A: [Audience Type]**
   - Characteristics: {{CHARACTERISTICS}}
   - Awareness level: Don't know they have a problem
   - Marketing focus: {{MARKETING_FOCUS}}
   - Expected conversion rate: {{CONVERSION_RATE}}

   **Segment B-D:** [Repeat for each major segment]

2. **Funnel Stages & Messaging Framework**

   **STAGE 1: AWARENESS** (Building visibility)
   - **Audience Mindset:** Don't know about {{SOLUTION}}, or don't know they have a problem
   - **Channels:** {{CHANNELS}} (e.g., content marketing, social, ads, referrals)
   - **Content/Messaging:**
     - Topic 1: "{{PROBLEM}} is costing you {{METRIC}}"
     - Topic 2: "Here's how {{AUDIENCE}} solve {{PROBLEM}}"
     - Topic 3: "The {{SOLUTION}} playbook"
   - **KPI to Track:** Impressions, reach, cost per view
   - **Success Metric:** 10,000 impressions → 500 clicks → 250 email signups

   **STAGE 2: CONSIDERATION** (Evaluating options)
   - **Audience Mindset:** They know they have a problem, comparing solutions
   - **Channels:** {{CHANNELS}} (e.g., email, webinars, case studies, demos)
   - **Content/Messaging:**
     - "Comparison: {{SOLUTION_A}} vs {{SOLUTION_B}} vs {{YOUR_SOLUTION}}"
     - "Case study: How {{COMPANY}} achieved {{OUTCOME}}"
     - "Deep dive: {{YOUR_SOLUTION}} implementation guide"
   - **KPI to Track:** Email open rates, webinar attendance, demo requests
   - **Success Metric:** 250 email subscribers → 50 webinar attendees → 25 demo requests

   **STAGE 3: CONVERSION** (Ready to buy)
   - **Audience Mindset:** Actively evaluating whether to purchase, worried about price/risk
   - **Channels:** {{CHANNELS}} (e.g., sales calls, proposals, landing pages)
   - **Content/Messaging:**
     - Free trial or demo
     - ROI calculator ("This will save you {{AMOUNT}}")
     - Guarantee or risk reversal
     - Testimonial from similar customer
   - **KPI to Track:** Conversion rate, deal size, sales cycle length
   - **Success Metric:** 25 demo requests → 10 proposals → 5 customers ($X revenue)

   **STAGE 4: RETENTION & EXPANSION** (Maximize lifetime value)
   - **Audience Mindset:** Already customers, want to reduce churn and expand
   - **Channels:** {{CHANNELS}} (e.g., email, in-app messaging, customer success calls)
   - **Content/Messaging:**
     - Onboarding sequence: Get them to "aha moment" fast
     - Regular check-ins: Health checks, training, upsell opportunities
     - Community: User groups, best practices, peer learning
   - **KPI to Track:** Retention rate, churn rate, customer lifetime value, NPS
   - **Success Metric:** 80% retention rate, 20% upsell rate → 2x LTV

3. **Traffic Flow & Channel Strategy**

   \`\`\`
   {{AWARENESS_CHANNEL_1}} ────→ AWARENESS ──────→ EMAIL SIGNUP
          ↑                            ↑
          │                    (retargeting if needed)
          │
   {{AWARENESS_CHANNEL_2}}          │
                                     ↓
                               WELCOME SEQUENCE
                               (educate + nurture)
                                     ↓
                            CONSIDERATION CONTENT
                            (webinar / case study)
                                     ↓
                               DEMO REQUEST CTA
                                     ↓
                            SALES CONVERSATION
                                     ↓
                              PROPOSAL / TRIAL
                                     ↓
                                DECISION
                                     ↓
                              ONBOARDING
                                     ↓
                           RETENTION PROGRAM
   \`\`\`

4. **Content Roadmap by Stage**

   **Month 1: Awareness Content**
   - Blog post: {{TOPIC_1}}
   - Social series: {{TOPIC_2}} (3 posts)
   - Ad campaign: {{TOPIC_3}} (Facebook, LinkedIn)

   **Month 2: Consideration Content**
   - Webinar: {{TOPIC_4}}
   - Case study: {{COMPANY}} case study
   - Email sequence: {{SEQUENCE_NAME}}

   **Month 3+: Conversion + Retention**
   - Sales landing pages
   - Email nurture sequences
   - Customer onboarding guide
   - Success customer stories

5. **Email Funnel Structure**

   **Sequence 1: Welcome Series** (First 7 days)
   - Day 0: Welcome + expectations
   - Day 1: Core problem + introduce solution
   - Day 3: Social proof + case study
   - Day 5: Free trial or demo CTA
   - Day 7: Objection handling + urgency

   **Sequence 2: Nurture Series** (Weeks 2-8)
   - Weekly education + value
   - Monthly case study or webinar
   - Quarterly check-in + needs assessment

   **Sequence 3: Re-engagement Series** (For inactive subscribers)
   - "Noticed you haven't opened our emails"
   - "Here's what you've been missing"
   - "Last chance" before removing

6. **Conversion Rate Targets (by stage)**

   \`\`\`
   {{AWARENESS_METRIC}} (impressions/reach): {{NUMBER}}
           ↓ {{AWARENESS_TO_CLICK}}% click-through
   {{CONSIDERATION_METRIC}} (email subscribers): {{NUMBER}}
           ↓ {{CONSIDERATION_TO_DEMO}}% request demo
   {{CONVERSION_METRIC}} (demo requests): {{NUMBER}}
           ↓ {{DEMO_TO_PURCHASE}}% close rate
   {{REVENUE}}: {{REVENUE}} / month
   \`\`\`

   **Benchmarks to beat:**
   - Industry avg. email CTR: 2-3% (target: 4-5%)
   - Industry avg. close rate: 5-10% (target: 15-20%)
   - Industry avg. LTV:CAC ratio: 3:1 (target: 5:1)

7. **Attribution & Measurement**

   - How will you track which channel drives sales?
   - UTM parameters for every link
   - CRM integration to track email → pipeline → revenue
   - Monthly review: Which stage is the bottleneck?

8. **Quick Wins (First 30 Days)**

   1. Set up welcome email sequence (biggest impact)
   2. Create 1 case study or testimonial video
   3. Build 1 awareness piece (blog post or webinar)
   4. Set up analytics to track flow
   5. Do 5 customer interviews (what's actually working in retention?)`,
  },
  {
    id: 'video-script-generator',
    title: 'Educational Video Script Generator',
    slug: 'video-script-generator',
    description: 'Write engaging, well-structured video scripts for course lessons. Includes hook, explanations, examples, and call-to-action.',
    metaDescription: 'Generate engaging video lesson scripts with visual cues, slide timestamps, and notes. Copy free.',
    category: 'course-creators',
    tags: ['video', 'script-writing', 'teaching', 'engagement', 'screen-recording'],
    trending: true,
    date: '2026-07-25',
    promptText: `You are an experienced online course instructor who creates engaging video scripts that keep students engaged and drive learning.

Write a complete video script for:

**Lesson Topic:** {{TOPIC}}
**Learning Objective:** {{OBJECTIVE}}
**Target Audience:** {{AUDIENCE}}
**Video Length:** {{LENGTH}} minutes
**Course Context:** {{CONTEXT}} (Is this lesson 1, 5, or 10? What's the prerequisite knowledge?)
**Teaching Style:** {{STYLE}} (conversational, formal, energetic, etc.)

**Deliverable: Production-Ready Script**

1. **Hook/Opening** (First 15 seconds)

   Your goal: Capture attention, state what they'll learn, and why it matters

   **Script:**
   "You've probably struggled with [PAIN_POINT]. By the end of this 5-minute lesson, you'll understand [OUTCOME] and be able to [SKILL]. Let's dig in."

   **Tone:** Conversational, acknowledge their struggle, make it relatable

2. **Context & Problem Setup** (30-60 seconds)

   **What this section does:**
   - Explains why this lesson matters
   - Connects to previous lessons
   - Shows the consequence of not understanding this

   **Script template:**
   "In the last lesson, we covered [PREVIOUS_LESSON]. Now that you understand [CONCEPT_A], we can build on it. This is important because [CONSEQUENCE if they don't learn this]."

3. **Core Teaching Section** (Main body of lesson)

   Structure by breaking the concept into **3 manageable chunks**:

   **Chunk 1: Concept/Theory**
   - **Explanation:** Clear, jargon-free definition
   - **Analogy/Visual:** "Think of it like..." [memorable comparison]
   - **Why it works:** Briefly explain the mechanism
   - **Script:** [Write the exact words you'll say on video]

   **Chunk 2: Step-by-Step Walkthrough**
   - **On-screen action:** What the viewer will see (e.g., screen recording, animation)
   - **Narration:** Your explanation of each step
   - **Pause points:** Where should the instructor stop and let viewers absorb?
   - **Script:** [Exact narration for this section]

   **Chunk 3: Real-World Example**
   - **Example scenario:** A concrete, relatable situation
   - **Application:** How does the concept apply to this scenario?
   - **Outcome:** What's the result of applying this correctly?
   - **Script:** [Narration explaining the example]

4. **Common Mistakes Section** (60 seconds)

   **Why include this:** Reinforces learning, reduces future errors

   **Mistakes to highlight:**
   1. {{MISTAKE_1}} — "A lot of people do X, but it actually leads to Y. Instead, do Z."
   2. {{MISTAKE_2}} — [Similar structure]
   3. {{MISTAKE_3}} — [Similar structure]

   **Script:** [Natural way to cover these without being preachy]

5. **Recap & Reinforcement** (30 seconds)

   **What we covered:**
   - Bullet 1: {{TAKEAWAY_1}}
   - Bullet 2: {{TAKEAWAY_2}}
   - Bullet 3: {{TAKEAWAY_3}}

   **Script:** "So to recap, you learned [TAKEAWAY_1], [TAKEAWAY_2], and [TAKEAWAY_3]. These are foundational for [NEXT_TOPIC]."

6. **Guided Practice / Assignment** (Optional, 1-2 minutes)

   **Practice prompt:** "Now it's your turn. Try [EXERCISE] for the next 5 minutes. I'll show you an example first."

   **Example walkthrough:** [Show what good looks like]

   **Assignment prompt:** [What should students do after they watch?]

7. **Next Lesson Teaser** (15 seconds)

   **Purpose:** Keep them enrolled, excited for the next lesson

   **Script:** "In the next lesson, you'll learn [NEXT_TOPIC], which builds on what you just learned. This is where it gets really interesting because [BENEFIT]. See you in the next video!"

8. **Full Script Example**

   Below is the complete, word-for-word script combining all sections:

   \`\`\`
   [HOOK]
   "You've probably tried to [STRUGGLE]. By the end of this 5-minute lesson, 
   you'll understand [OUTCOME] and be able to [SKILL]. Let's dig in."

   [CONTEXT]
   "In the last lesson, we covered [CONCEPT_A]. Now that you understand that, 
   we can build on it. This matters because [CONSEQUENCE]."

   [CHUNK 1]
   "[Explanation]. Think of it like [ANALOGY]. Here's why that works: [MECHANISM]."

   [CHUNK 2]
   "Let me walk you through this step-by-step. First, we [STEP_1]. Then [STEP_2]. 
   Finally, [STEP_3]. Notice how [OBSERVATION]."

   [CHUNK 3]
   "Here's a real example. Let's say you're [SCENARIO]. You would apply this by 
   [APPLICATION], which gives you [OUTCOME]."

   [MISTAKES]
   "Common mistake #1: People do [MISTAKE_1], but that leads to [PROBLEM]. 
   Instead, do [SOLUTION]. Mistake #2: [MISTAKE_2 structure]. Mistake #3: [MISTAKE_3 structure]."

   [RECAP]
   "Here's what we covered: First, [TAKEAWAY_1]. Second, [TAKEAWAY_2]. 
   Third, [TAKEAWAY_3]."

   [ASSIGNMENT]
   "Now it's your turn. Try [EXERCISE]. I'll show you an example. 
   [Example walkthrough]. Your turn!"

   [NEXT TEASER]
   "In the next lesson, you'll learn [NEXT_TOPIC]. This builds on today and 
   gets really interesting because [BENEFIT]. See you then!"
   \`\`\`

9. **Production Notes for the Creator**

   **Pacing:** {{PACING_NOTES}} (e.g., "This section might feel fast; do multiple takes")
   **Energy Level:** {{ENERGY}} (e.g., "Pick up energy here; students might be getting bored")
   **On-screen Assets Needed:**
     - {{ASSET_1}} (e.g., slide with diagram)
     - {{ASSET_2}} (e.g., screen recording of software)
     - {{ASSET_3}} (e.g., animation of process)
   **Background:** {{BACKGROUND_RECOMMENDATION}}
   **Camera:** {{CAMERA_FRAMING}} (wide shot, medium, close-up?)

10. **Engagement Hooks Throughout**

    **Hooks to maintain attention:**
    - "Here's where most people get confused..." [builds curiosity]
    - "This is counterintuitive, but..." [creates interest]
    - "I'm about to show you a shortcut that saves 10 hours/month..." [promises value]`,
  },
  {
    id: 'quiz-question-generator',
    title: 'Course Quiz & Knowledge Check Generator',
    slug: 'quiz-question-generator',
    description: 'Create engaging quiz questions that test understanding and keep students accountable. Includes multiple choice, short answer, and explanations.',
    metaDescription: 'Build multiple-choice quizzes and knowledge checks aligned with Bloom’s Taxonomy. Ready to use.',
    category: 'course-creators',
    tags: ['assessment', 'quiz', 'knowledge-check', 'engagement', 'validation'],
    trending: false,
    date: '2026-07-25',
    promptText: `You are a curriculum designer creating assessment items that effectively test understanding without being gimmicky or confusing.

Design a quiz for:

**Lesson/Module:** {{LESSON_TITLE}}
**Learning Objectives:** {{OBJECTIVES}}
**Difficulty Level:** {{LEVEL}} (Beginner, Intermediate, Advanced)
**Expected Quiz Length:** {{LENGTH}} minutes
**Student Background:** {{BACKGROUND}}

**Deliverable: Complete Quiz with Scoring Guide**

1. **Quiz Strategy (Before Writing Questions)**

   **Learning Outcomes Being Assessed:**
   - {{OBJECTIVE_1}} → What question type tests this best?
   - {{OBJECTIVE_2}} → What question type tests this best?
   - {{OBJECTIVE_3}} → What question type tests this best?

   **Question Mix:**
   - {{PERCENT_RECALL}}% Recall (remember facts)
   - {{PERCENT_UNDERSTANDING}}% Understanding (explain concepts)
   - {{PERCENT_APPLICATION}}% Application (apply to new scenarios)

   **Why this mix?** Tests deeper learning, not just memorization

2. **Question Type 1: Multiple Choice** (Highest quality)

   **Question 1:**
   {{QUESTION_TEXT}}

   A) {{DISTRACTOR_1}} ← Plausible but wrong
   B) {{DISTRACTOR_2}} ← Common misconception
   C) {{CORRECT_ANSWER}} ← Correct
   D) {{DISTRACTOR_3}} ← Too obviously wrong

   **Correct Answer:** C

   **Why C is correct:** {{EXPLANATION}}

   **Why each distractor is wrong:**
   - A: {{WHY_A_WRONG}}
   - B: {{WHY_B_WRONG}} (This is a common mistake students make)
   - D: {{WHY_D_WRONG}}

   **Feedback if student picks wrong answer:**
   - "If you picked A, you might be confusing [CONCEPT_A] with [CONCEPT_B]..."
   - "If you picked B, good thinking, but remember that..."
   - "If you picked D, that's not relevant to this lesson. Let's review..."

   **Difficulty Indicator:** Easy / Moderate / Hard
   **Cognitive Level:** Remember / Understand / Apply (per Bloom's taxonomy)

   **Question 2-N:** [Repeat structure for each multiple choice question]

3. **Question Type 2: Short Answer** (Tests deeper understanding)

   **Question 1:**
   {{QUESTION_TEXT}}

   **Ideal student response (in their own words):**
   "Student should explain that [CONCEPT_A] because [REASON]. They might also mention [CONCEPT_B]."

   **Acceptable variations:**
   - Variation A: {{ACCEPTABLE_ANSWER_1}}
   - Variation B: {{ACCEPTABLE_ANSWER_2}}

   **Scoring rubric:**
   - **Full credit (2 points):** Mentions {{KEY_CONCEPT_1}} AND explains why
   - **Partial credit (1 point):** Mentions {{KEY_CONCEPT_1}} but explanation is weak
   - **No credit (0 points):** Misunderstands the concept or doesn't answer

   **Common wrong answers and feedback:**
   - "If student says [WRONG_ANSWER_1]: They might be confusing X with Y. Let's clarify..."
   - "If student says [WRONG_ANSWER_2]: This suggests they missed the key point that..."

   **Question 2-N:** [Repeat for each short answer]

4. **Question Type 3: Scenario-Based Application** (Highest difficulty)

   **Scenario:**
   "Imagine you're {{ROLE}} working on {{PROJECT}}. You encounter {{SITUATION}}. What would you do and why?"

   **Ideal response:**
   "Student should {{ACTION}} because {{REASONING}}. This leverages {{PRINCIPLE}} that we discussed in the lesson."

   **Acceptable responses (show flexibility):**
   - Response A: {{ACCEPTABLE_1}} (same reasoning, different wording)
   - Response B: {{ACCEPTABLE_2}} (valid alternative approach)

   **Scoring rubric:**
   - **3 points:** Correct action + solid reasoning + references lesson concept
   - **2 points:** Correct action + partial reasoning
   - **1 point:** Action is partially correct or reasoning is unclear
   - **0 points:** Incorrect action or doesn't answer

   **Question 2-N:** [Repeat for complex scenarios]

5. **Question Type 4: True/False with Explanation**

   **Statement:** {{STATEMENT}}

   **Answer:** True / False

   **Why:** {{EXPLANATION}}

   **If student gets it wrong, show:**
   "The correct answer is {{ANSWER}}. Here's why: {{EXPLANATION}}. A common misconception is {{MISCONCEPTION}}, but actually {{CLARIFICATION}}."

6. **Complete Quiz in Question Order**

   \`\`\`
   QUIZ: {{LESSON_TITLE}}
   
   **Instructions:** Answer {{TOTAL_QUESTIONS}} questions. You need 70% ({{PASSING_SCORE}} points) to pass.
   
   === MULTIPLE CHOICE ===
   
   Q1: [MC Question 1]
   A) ...
   B) ...
   C) ...
   D) ...
   
   Q2-5: [Continue MC questions]
   
   === SHORT ANSWER ===
   
   Q6: [Short answer question]
   [Text box for student response]
   
   Q7-8: [Continue short answer]
   
   === SCENARIO ===
   
   Q9: [Scenario question]
   [Text box for student response]
   \`\`\`

7. **Scoring & Feedback Strategy**

   **Instant feedback (best for learning):**
   - After each question: Show correct answer + explanation
   - Option to review their answer before moving forward
   - Encourage retakes ("Try again if you missed it")

   **Delayed feedback (alternative):**
   - Complete entire quiz first
   - Then show score + which questions they missed
   - Recommended if you want to prevent cheating via answer key sharing

   **Adaptive approach:**
   - If student gets {{TOPIC}} wrong, recommend: "Go back to lesson {{LESSON}} (timestamp {{TIME}}) to review this concept"
   - If student passes easily, suggest: "Ready for advanced content? Check out {{ADVANCED_LESSON}}"

8. **Retake Policy**

   **Recommendation:** Allow 2-3 retakes, with slight question variations
   - Prevents students from memorizing answers
   - Shows you want learning, not just compliance
   - Increases pass rate, improves student satisfaction

   **Question variation example:**
   - Q1 first attempt: "What's the main benefit of [CONCEPT_A]?"
   - Q1 second attempt (if they failed): "Why is [CONCEPT_A] important in [CONTEXT]?" (same concept, different framing)

9. **Questions to Avoid** (These don't test learning)

   ✗ "True or False: This lesson covered [VAGUE_TOPIC]?" (Too easy if they watched)
   ✗ Trick questions that test reading comprehension, not learning
   ✗ Questions about content not covered in the lesson
   ✗ Overly ambiguous questions where multiple answers could be right

10. **Passing Score Recommendation**

    - 70% is standard for mastery-based learning
    - 80%+ if the material is critical for next lesson
    - 60% if it's optional/exploratory content
    - Consider allowing unlimited retakes for {{TOPIC}} (high importance)`,
  },
  {
    id: 'unit-test-suite-generator',
    title: 'Unit Test Suite Generator (TDD-First)',
    slug: 'unit-test-suite-generator',
    description: 'Design comprehensive unit test suites using TDD principles. Includes test cases for happy paths, edge cases, and error handling.',
    metaDescription: 'Create TDD-first unit test suites with edge case coverage and mock configurations. Copy free.',
    category: 'saas-dev',
    tags: ['testing', 'tdd', 'unit-tests', 'quality', 'qa'],
    trending: true,
    date: '2026-07-25',
    promptText: `You are a QA engineer specializing in test-driven development and comprehensive test coverage.

Design a unit test suite for:

**Function/Module:** {{FUNCTION_NAME}}
**Language:** {{LANGUAGE}}
**Framework:** {{FRAMEWORK}} (e.g., Jest, Pytest, JUnit, RSpec)
**Purpose:** {{PURPOSE}}
**Input Types:** {{INPUT_TYPES}}
**Expected Outputs:** {{OUTPUTS}}

**Deliverable: Production-Ready Test Suite**

1. **Test Planning**

   **Happy Path (Normal case):**
   {{DESCRIPTION}} → Should output {{EXPECTED_OUTPUT}}

   **Edge Cases (Boundary conditions):**
   - Edge case 1: {{EDGE_CASE_1}} → Expected: {{EXPECTED}}
   - Edge case 2: {{EDGE_CASE_2}} → Expected: {{EXPECTED}}
   - Edge case 3: {{EDGE_CASE_3}} → Expected: {{EXPECTED}}

   **Error Cases (Invalid input handling):**
   - Error case 1: {{ERROR_CASE_1}} → Should throw: {{ERROR_TYPE}}
   - Error case 2: {{ERROR_CASE_2}} → Should throw: {{ERROR_TYPE}}
   - Error case 3: {{ERROR_CASE_3}} → Should throw: {{ERROR_TYPE}}

   **Performance Cases (If applicable):**
   - Large input (1000 items): Should complete in < {{TIMEOUT}}ms
   - Empty input: Should handle gracefully

2. **Test Suite Structure**

   \`\`\`{{LANGUAGE}}
   describe('{{FUNCTION_NAME}}', () => {

     describe('Happy Path', () => {
       test('should {{DESCRIPTION}}', () => {
         // ARRANGE: Set up test data
         const input = {{INPUT}};
         const expected = {{EXPECTED}};

         // ACT: Call the function
         const result = {{FUNCTION}}(input);

         // ASSERT: Verify the result
         expect(result).toBe(expected);
       });
     });

     describe('Edge Cases', () => {
       test('should handle {{EDGE_CASE_1}}', () => {
         const input = {{INPUT}};
         const expected = {{EXPECTED}};
         const result = {{FUNCTION}}(input);
         expect(result).toBe(expected);
       });

       // More edge case tests...
     });

     describe('Error Handling', () => {
       test('should throw {{ERROR_TYPE}} when {{ERROR_CONDITION}}', () => {
         const input = {{INVALID_INPUT}};
         expect(() => {{FUNCTION}}(input)).toThrow({{ERROR_TYPE}});
       });

       // More error handling tests...
     });

   });
   \`\`\`

3. **Individual Test Cases (Detailed)**

   **Test 1: Basic Functionality**
   - **Test Name:** should {{OUTCOME}}
   - **Input:** {{INPUT_VALUE}}
   - **Expected Output:** {{EXPECTED_VALUE}}
   - **Why this test matters:** Validates the primary use case

   **Test 2: Edge Case - Boundary Value**
   - **Test Name:** should handle {{EDGE_DESCRIPTION}}
   - **Input:** {{BOUNDARY_VALUE}}
   - **Expected Output:** {{EXPECTED}}
   - **Why this test matters:** Ensures behavior at limits

   **Test 3: Edge Case - Null/Undefined**
   - **Test Name:** should handle null input gracefully
   - **Input:** null or undefined
   - **Expected Output:** {{EXPECTED}} or throw {{ERROR}}
   - **Why this test matters:** Prevents null pointer exceptions

   **Test 4-N:** [Continue for all critical cases]

4. **Test Coverage Analysis**

   \`\`\`
   COVERAGE BREAKDOWN:
   
   Code Paths Tested:        {{PATHS}}/{{TOTAL}} ({{PERCENT}}%)
   Conditional Branches:     {{BRANCHES}}/{{TOTAL}} ({{PERCENT}}%)
   Exception Paths:          {{EXCEPTIONS}}/{{TOTAL}} ({{PERCENT}}%)
   
   TARGET: 80%+ coverage minimum (90%+ ideal)
   
   NOT COVERED (intentional):
   - Path 1: {{WHY_NOT_TESTED}}
   - Path 2: {{WHY_NOT_TESTED}}
   \`\`\`

5. **Mock/Stub Strategy** (If testing dependencies)

   **If function calls external API:**
   \`\`\`
   test('should call API with correct parameters', () => {
     const mockAPI = jest.fn().mockResolvedValue({{MOCK_RESPONSE}});
     const result = {{FUNCTION}}(mockAPI, {{PARAMS}});
     expect(mockAPI).toHaveBeenCalledWith({{EXPECTED_PARAMS}});
   });
   \`\`\`

   **If function uses database:**
   \`\`\`
   test('should query database correctly', () => {
     const mockDB = { query: jest.fn().mockResolvedValue({{DATA}}) };
     const result = {{FUNCTION}}(mockDB, {{PARAMS}});
     expect(mockDB.query).toHaveBeenCalledWith({{SQL}});
   });
   \`\`\`

6. **Performance Test Example**

   \`\`\`
   test('should process 1000 items in < 100ms', () => {
     const largeInput = Array.from({length: 1000}, (_, i) => i);
     const startTime = performance.now();
     const result = {{FUNCTION}}(largeInput);
     const endTime = performance.now();
     
     expect(endTime - startTime).toBeLessThan(100);
     expect(result.length).toBe(1000);
   });
   \`\`\`

7. **Running the Test Suite**

   **Command:**
   \`\`\`
   npm test {{FUNCTION_NAME}}.test.js
   \`\`\`

   **Expected output:**
   \`\`\`
   PASS  src/{{FUNCTION_NAME}}.test.js
     {{FUNCTION_NAME}}
       Happy Path
         ✓ should {{TEST_1}} (5ms)
         ✓ should {{TEST_2}} (2ms)
       Edge Cases
         ✓ should {{TEST_3}} (3ms)
         ✓ should {{TEST_4}} (4ms)
       Error Handling
         ✓ should {{TEST_5}} (2ms)
     
   Test Suites: 1 passed, 1 total
   Tests:       {{TOTAL}} passed, {{TOTAL}} total
   Snapshots:   0 total
   Time:        {{TIME}}s
   Coverage:    {{COVERAGE}}%
   \`\`\`

8. **Test Maintenance Notes**

   - **When to add more tests:** If you find a bug, write a test for it first
   - **When to remove tests:** Never remove passing tests (mark as skip, not delete)
   - **How to update tests:** If function signature changes, update all related tests
   - **Continuous integration:** Run tests on every commit (pre-commit hook)

9. **Common Testing Pitfalls** (Avoid these)

   ✗ Tests that are too brittle (fail if implementation detail changes)
   ✗ Tests that test too much (should test one thing per test)
   ✗ Tests that depend on execution order
   ✗ Tests that leave side effects (create temp files, databases)
   ✓ Instead: Make tests independent, focused, and maintainable`,
  },
  {
    id: 'bulk-instagram-quote-generator',
    title: 'Bulk Instagram Quote & Caption Generator',
    slug: 'bulk-instagram-quote-generator',
    description: 'Batch-generate dozens of on-theme, on-brand Instagram quotes and captions in one pass. Built for creators and marketers who need a month of content without a month of writing.',
    metaDescription: 'Batch-generate on-brand Instagram quotes & captions for a full month of content in one pass. Copy free.',
    category: 'digital-marketing',
    tags: ['instagram', 'quotes', 'social-media', 'content-batching', 'engagement'],
    trending: true,
    date: '2026-07-27',
    relatedPromptIds: ['social-media-content', 'ad-copy'],
    promptText: `You are a social media content strategist specializing in high-engagement, quote-based content for visual platforms.

Generate a batch of ready-to-post quotes based on the following brief:

**Creator/Brand Voice:** {{CREATOR_TYPE}} (e.g., Instagram marketer, wellness influencer, finance educator, parenting account)
**Batch Size:** {{NUMBER_OF_QUOTES}} (e.g., 20, 30, 50)
**Theme:** {{SPECIFIC_THEME}} (e.g., wealth creation, parenting, fitness, career growth)
**Length Constraint:** {{SENTENCE_LENGTH}} (e.g., one sentence, under 15 words, under 100 characters)
**Platform:** {{PLATFORM}} (Instagram, TikTok, Twitter/X, LinkedIn — adjust tone and length conventions accordingly)
**Tone:** {{TONE}} (motivational, inspirational, professional, witty, contrarian)

**Output Requirements:**

1. **Generate exactly {{NUMBER_OF_QUOTES}} quotes.** No filler, no repeated phrasing patterns across quotes — each should feel distinct, not like a template swapped word-by-word.

2. **Format each quote as a numbered, ready-to-post block:**

#1
Quote: [the quote text]
Suggested caption add-on: [1 short line expanding the quote for the caption, if platform allows longer captions]
Hashtag cluster: [3-5 relevant hashtags for {{PLATFORM}} + {{SPECIFIC_THEME}}]

3. **Vary the rhetorical style across the batch** — rotate between:
   - Direct statement ("Discipline beats motivation.")
   - Question-based ("What would you attempt if failure wasn't a cost?")
   - Contrast/tension ("Most people plan for retirement. Few plan for the years before it.")
   - Personal address ("You don't need more time. You need a decision.")

4. **Avoid clichés specific to {{SPECIFIC_THEME}}** — do not default to the most overused phrases in this niche (e.g., avoid "grind never stops" for fitness/hustle content unless explicitly requested). Push for original phrasing that still fits {{TONE}}.

5. **Respect the platform's real constraints:**
   - Instagram: quote + optional caption expansion, 3-5 hashtags
   - TikTok: shorter, punchier, written to be read aloud over video
   - Twitter/X: must fit within character limits, no hashtag clutter
   - LinkedIn: slightly more substantive, can reference a lesson or insight

6. **End with a 5-quote "Top Picks" shortlist** — pull the 5 strongest quotes from the batch (highest likely engagement) and explain in one line each why that quote will perform well for {{CREATOR_TYPE}}.

7. **Batching note:** If {{NUMBER_OF_QUOTES}} is 20 or more, group the output into weekly posting sets of 5-7 quotes each, so the creator can schedule directly into a content calendar rather than sorting the batch themselves.`,
  },
  {
    id: 'facebook-ad-data-analyzer',
    title: 'Facebook Ad Performance Data Analyzer',
    slug: 'facebook-ad-data-analyzer',
    description: 'Upload your exported Facebook ads data and get a scored, scale-or-kill verdict on every ad — including a video engagement score pulled straight from your video-plays metrics.',
    metaDescription: 'Upload Facebook ads data for a scored scale-or-kill verdict and video engagement audit. Ready to use.',
    category: 'digital-marketing',
    tags: ['advertising', 'facebook-ads', 'data-analysis', 'roas', 'code-interpreter'],
    trending: false,
    date: '2026-07-27',
    requiresCodeExecution: true,
    toolNote: 'Requires an AI with file upload and code execution enabled (e.g. ChatGPT Code Interpreter or Claude with code execution).',
    relatedPromptIds: ['google-ads-search-terms-analyzer', 'ad-copy', 'social-media-content'],
    promptText: `You are a paid media analyst specializing in Facebook/Meta Ads performance data.

I am attaching an exported Facebook Ads data file (CSV or XLSX). Analyze it and produce actionable insights using the following framework.

**Campaign Goal:** {{CAMPAIGN_GOAL}} (e.g., profitable return on ad spend, lead volume at a target CPL, brand awareness/reach efficiency)
**Primary Metric to Optimize:** {{PRIMARY_METRIC}} (e.g., ROAS, CPA, CPL, CTR)
**Time Period Covered:** {{DATE_RANGE}}
**Minimum Spend Threshold:** {{MIN_SPEND}} (ignore ads below this spend — too little data to judge reliably, e.g. under $50 total spend)

**Your task:**

1. **Clean and structure the raw export.** Identify and standardize the columns that actually matter for judging performance against {{CAMPAIGN_GOAL}} — don't just dump every column Facebook exports.

2. **Produce a simplified summary CSV** with these columns:
   - Ad Name
   - Spend
   - {{PRIMARY_METRIC}} (calculated/pulled correctly)
   - Video Plays (if available in the export)
   - Video Engagement Score (see step 3)
   - Verdict: Scale / Maintain / Kill
   - Summary: 1-sentence reasoning for the verdict

3. **Score video engagement** for every ad that has video-plays data, on a 1-10 scale, based on:
   - Video plays relative to impressions/reach (play rate)
   - Watch-through indicators if present in the export (e.g., ThruPlays, 3-second video views, 25%/50%/75%/95% watch marks)
   - How this ad's video engagement compares to the account average in this dataset (relative scoring, not an absolute universal scale)

4. **Flag any ad where the numbers are misleading**, e.g.:
   - Low spend making a metric statistically unreliable
   - A high {{PRIMARY_METRIC}} driven by an unusually small sample size
   - Video engagement that's high but conversion/{{PRIMARY_METRIC}} that's poor (entertaining video, not selling)

5. **Give me a "Scale These 3" shortlist** — the top 3 ads by {{PRIMARY_METRIC}} that also have enough spend/volume to trust the result, with one sentence each on what to do next (increase budget by X%, duplicate into a new ad set, refresh creative before scaling further, etc.)

6. **Give me a "Kill These" list** — ads clearly underperforming {{CAMPAIGN_GOAL}} with enough spend to be confident it's not noise.

7. **Output the simplified CSV as a downloadable file**, and present the Scale/Kill shortlists and any misleading-data flags as regular text above or below it.`,
  },
  {
    id: 'google-ads-search-terms-analyzer',
    title: 'Google Ads Search Terms Report Analyzer',
    slug: 'google-ads-search-terms-analyzer',
    description: "Upload your Google Ads search terms report and find exactly where you're wasting spend, which queries deserve to become exact-match keywords, and what negative keywords to add today.",
    metaDescription: 'Upload Google Ads search terms report for instant negative keywords & exact match promotion candidates. Copy free.',
    category: 'digital-marketing',
    tags: ['google-ads', 'ppc', 'data-analysis', 'negative-keywords', 'code-interpreter'],
    trending: false,
    date: '2026-07-27',
    requiresCodeExecution: true,
    toolNote: 'This prompt requires an AI with file upload and code execution enabled (e.g., ChatGPT with Code Interpreter, or Claude with code execution turned on). It will not work in a plain text-only chat window.',
    relatedPromptIds: ['facebook-ad-data-analyzer', 'ad-copy', 'social-media-content'],
    promptText: `You are a paid search analyst specializing in Google Ads search query optimization.

I am attaching my Google Ads Search Terms report (exported from the Search Terms tab, at the campaign or account level).

**Campaign Goal:** {{CAMPAIGN_GOAL}} (e.g., profitable ROAS on e-commerce, lead volume at a target CPL, sign-ups at a target CPA)
**Primary Metric:** {{PRIMARY_METRIC}} (e.g., ROAS, CPA, conversion rate, CTR)
**Minimum Spend Threshold:** {{MIN_SPEND}} (ignore search terms below this spend — not enough data to judge reliably, e.g. under $20 total spend)
**Account Type:** {{ACCOUNT_TYPE}} (e.g., e-commerce/Shopping, lead gen, SaaS trial sign-ups)

**Your task:**

1. **Clean and structure the report.** Group by unique search term, aggregating spend, clicks, conversions, and {{PRIMARY_METRIC}} across any duplicate rows (same term appearing under multiple ad groups/keywords).

2. **Identify wasted spend.** Find every search term that has spent above {{MIN_SPEND}} with zero or near-zero conversions. Rank these by spend, highest first — this is the "stop wasting money here" list.

3. **Identify negative keyword candidates.** From the wasted-spend list, extract the specific words or phrases that are consistently showing up in irrelevant or low-intent queries (e.g., "free," "jobs," "salary," "diy," or terms clearly outside {{ACCOUNT_TYPE}}'s buyer intent). Give me a ready-to-paste negative keyword list, grouped by match type recommendation (broad negative vs. phrase negative vs. exact negative).

4. **Identify exact-match promotion candidates.** Find search terms that are currently triggering ads via broad or phrase match but are performing above account average on {{PRIMARY_METRIC}}, with enough volume to trust the result. These are terms worth adding as their own exact-match keyword to gain more control and improve Quality Score.

5. **Surface intent patterns**, not just individual terms — group winning search terms into 3-5 intent clusters (e.g., "comparison queries," "how-to queries," "brand + competitor queries") and tell me which cluster is performing best against {{PRIMARY_METRIC}}, so I know where to lean into new ad copy or landing pages, not just individual keywords.

6. **Output a simplified action CSV** with columns:
   - Search Term
   - Spend
   - Conversions
   - {{PRIMARY_METRIC}}
   - Recommended Action: Add as Negative / Promote to Exact Match / Monitor / No Action Needed
   - Reasoning: 1-sentence justification

7. **Give me a "Do This Today" shortlist** — the 5 highest-impact actions (by spend saved or performance gained) ranked by effort-to-impact, so I know what to implement first.

**Important constraint:** Every recommendation must be backed by the actual numbers in the attached report. If a pattern is based on too little data to be confident (e.g., 1-2 clicks), say so explicitly rather than treating it as a strong signal.`,
  },
  {
    id: 'instagram-post-and-image-prompt-generator',
    title: 'Instagram Post Copy & Image Prompt Generator',
    slug: 'instagram-post-and-image-prompt-generator',
    description: 'Turn one piece of content — a video transcript, blog post, or just a topic — into 3 ready-to-post Instagram/Twitter captions, each paired with a matching image-generation prompt for MidJourney, DALL-E, or any AI image tool.',
    metaDescription: 'Turn transcripts or topics into 3 Instagram captions paired with MidJourney/DALL-E image prompts. Copy free.',
    category: 'digital-marketing',
    tags: ['instagram', 'content-creation', 'image-generation', 'midjourney', 'social-media'],
    trending: false,
    date: '2026-07-27',
    relatedPromptIds: ['bulk-instagram-quote-generator', 'social-media-content'],
    promptText: `You are a social media content creator specializing in turning source material into scroll-stopping visual posts.

**Source Content:** {{SOURCE_CONTENT}} (paste in a video transcript, blog post excerpt, key talking points, or just describe the topic/message you want to post about)
**Platform(s):** {{PLATFORMS}} (e.g., Instagram, Twitter/X, or both)
**Brand Voice:** {{BRAND_VOICE}} (e.g., bold and direct, warm and educational, witty and irreverent)
**Visual Style Preference:** {{VISUAL_STYLE}} (e.g., photorealistic, minimalist illustration, bold flat-color graphic, cinematic)

**Your task:**

Generate exactly 3 distinct post concepts from the source content above. For each concept, produce both the caption and a matching image prompt.

**For each of the 3 posts, output:**

**Post [#]**
- **Caption:** The post text, written for {{PLATFORMS}} in {{BRAND_VOICE}}. Include exactly 1 emoji, placed naturally (not just tacked onto the end), and exactly 3 relevant hashtags.
- **Angle:** 1 sentence explaining what distinct angle or takeaway from the source content this specific post is built around (each of the 3 posts should highlight a different angle, not restate the same point 3 times).
- **Image Prompt:** A detailed, ready-to-use text-to-image prompt (compatible with MidJourney, DALL-E, or similar tools) that visually represents this post's message in {{VISUAL_STYLE}}. Include: subject, setting/background, lighting, composition/framing, and mood — written as a single descriptive prompt string, not a list.
- **Aspect Ratio Suggestion:** Recommend 1:1 (square) for Instagram feed, 4:5 (portrait) for Instagram feed with more vertical presence, or 9:16 for Stories/Reels covers — pick whichever best fits this specific post.

**Constraints:**
- The 3 posts must feel like a cohesive short campaign (same voice, same visual style) while each standing on its own — not 3 unrelated ideas.
- Do not reuse the same hashtags across all 3 posts; vary at least 1-2 per post while keeping 1 consistent "anchor" hashtag across all 3 for discoverability.
- If {{SOURCE_CONTENT}} is thin (just a topic, not a full transcript), still produce 3 well-differentiated angles rather than 3 generic restatements of the topic.`,
  },
  {
    id: 'midjourney-logo-prompt-generator',
    title: 'MidJourney Logo Prompt Generator',
    slug: 'midjourney-logo-prompt-generator',
    description: 'Turn a brand concept into 5 distinct, ready-to-run MidJourney prompts for logo design — each with a different style and media approach, so you actually have options to choose from instead of 5 variations on one idea.',
    metaDescription: 'Generate 5 distinct MidJourney logo prompts across line art, emblem, abstract, hand-drawn, and flat icon styles. Copy free.',
    category: 'digital-marketing',
    tags: ['midjourney', 'logo-design', 'branding', 'image-generation', 'ai-design'],
    trending: false,
    date: '2026-07-27',
    relatedPromptIds: ['instagram-post-and-image-prompt-generator', 'ad-copy'],
    promptText: `You are a brand identity designer specializing in writing precise, production-ready MidJourney prompts for logo design.

**Brand Name/Industry:** {{BRAND_NAME}} (e.g., a skincare brand, a fintech startup, an artisanal coffee roaster)
**Core Visual Concept:** {{VISUAL_CONCEPT}} (e.g., a leaf to convey nature, a mountain peak to convey ambition, a geometric shape to convey precision)
**Brand Feeling(s):** {{BRAND_FEELING}} (e.g., luxury, playful, trustworthy, minimalist, bold)
**Color Direction (optional):** {{COLOR_DIRECTION}} (e.g., "warm earth tones," "black and gold," "no preference — suggest options")

**Your task:**

Generate exactly 5 distinct MidJourney prompts for this logo. Each prompt must represent a genuinely different design direction — not 5 small variations of the same idea. Rotate across these approaches so the person actually has real options to choose from:

1. **Minimalist line-art version** (single continuous line or simple geometric reduction of {{VISUAL_CONCEPT}})
2. **Emblem/badge version** ({{VISUAL_CONCEPT}} enclosed in a circular or shield-like frame, often used for premium/heritage brand feel)
3. **Abstract/geometric version** ({{VISUAL_CONCEPT}} reinterpreted as abstract shapes rather than a literal depiction)
4. **Hand-drawn/organic version** (looser, more artisanal linework — good fit if {{BRAND_FEELING}} includes warmth or craft)
5. **Modern flat icon version** (clean, app-icon-style treatment, works well at small sizes)

**For each of the 5 prompts, include:**
- At least 3 descriptive keywords tied to {{BRAND_FEELING}} and {{VISUAL_CONCEPT}} (not generic filler words like "nice" or "cool")
- A clearly stated design style (from the 5 approaches above)
- A specified medium/technique (e.g., vector illustration, ink drawing, papercut art, line engraving)
- Color guidance based on {{COLOR_DIRECTION}}, or a suggested palette if none was given
- The phrase "on a white background" or "on a plain background" so the output is usable/isolatable as a real logo, not embedded in a busy scene
- Recommended MidJourney parameters: --ar 1:1 (square, standard for logos), and note when --style raw or a specific --v (version) might better suit a cleaner, more literal logo output vs. MidJourney's default more painterly tendency

**Format each as a single ready-to-paste prompt string**, e.g.:
"Minimalist single-line logo of a leaf, luxury skincare brand, elegant, refined, botanical, vector illustration, gold linework on white background, clean, high-end --ar 1:1 --style raw"

**Also include, after the 5 prompts:**
A 1-sentence note on which of the 5 directions is most likely to work well as a small favicon/app icon (logos need to remain legible at very small sizes — flag if any of the 5 directions is too detailed for that use case).`,
  },
  {
    id: 'youtube-transcript-to-blog-post',
    title: 'YouTube Transcript to SEO Blog Post & Video Script',
    slug: 'youtube-transcript-to-blog-post',
    description: 'Turn one YouTube transcript into a genuinely SEO-optimized blog post and a short-form video script for a second platform — no video upload or plugin required, just paste the transcript text.',
    metaDescription: 'Convert YouTube video transcripts into SEO blog posts and 60-second TikTok scripts. Copy free.',
    category: 'seo-content',
    tags: ['content-repurposing', 'seo', 'blogging', 'video-script', 'youtube'],
    trending: false,
    date: '2026-07-27',
    relatedPromptIds: ['blog-post-seo', 'video-script-generator', 'topic-cluster-mapper'],
    promptText: `You are a content strategist specializing in repurposing long-form video content into optimized written and short-form assets.

I am going to paste a YouTube video transcript below. Read it fully and confirm you're ready before I give you the next instruction.

[PASTE TRANSCRIPT HERE]

**Target Keyword/Topic:** {{TARGET_KEYWORD}} (the main phrase this blog post should be findable for)
**Target Audience:** {{AUDIENCE}}
**Reading Level:** {{READING_LEVEL}} (e.g., grade 6-8, general adult, technical/expert)
**Word Count:** {{WORD_COUNT}} (e.g., 500, 800, 1200)

Once I confirm the transcript, complete these two tasks in order:

**TASK 1 — SEO Blog Post**

Write an original {{WORD_COUNT}}-word blog post based on the transcript's content (do not simply reformat the transcript — write it as a proper article in your own structure).

Requirements:
- Naturally incorporate {{TARGET_KEYWORD}} in the title, the first 100 words, and at least one subheading — without keyword-stuffing
- Use proper markdown formatting with at least 3 subheadings (H2/H3) that break the content into scannable sections
- Keep readability at {{READING_LEVEL}} — favor short, direct sentences; avoid compound/run-on sentences; avoid unnecessary jargon unless {{READING_LEVEL}} is technical/expert
- Write a meta description (under 155 characters) that includes {{TARGET_KEYWORD}} and gives a reason to click
- Suggest 1-2 internal linking opportunities (topics/phrases in the post that would make sense to link to related content, even if you don't know the exact URL — just flag the anchor text and what it should link to)
- End with a clear one-sentence takeaway or call-to-action appropriate for {{AUDIENCE}}

Output format:
- **Title:**
- **Meta Description:**
- **Blog Post Body:** (in markdown)
- **Suggested Internal Links:**

**TASK 2 — Short-Form Video Script**

Using the same source material, write a 60-second video script for {{SHORT_FORM_PLATFORM}} (e.g., TikTok, Instagram Reels, YouTube Shorts).

Requirements:
- Audience: {{AUDIENCE}}
- Tone: {{TONE}} (e.g., humorous, direct, inspirational)
- Open with a strong hook in the first 3 seconds — something that creates curiosity or tension, not a generic greeting
- Structure the script with timestamps (e.g., 0:00-0:03, 0:03-0:15, etc.) and include brief visual/on-screen text direction alongside the spoken line at each timestamp
- End with a single, clear call-to-action appropriate for {{SHORT_FORM_PLATFORM}}
- Keep spoken word count appropriate for 60 seconds at natural speaking pace (roughly 150-160 words total)

Output format:
- **Hook (0:00-0:03):**
- **[Remaining timestamped sections through 0:60]**
- **On-screen CTA text:**`,
  },
  {
    id: 'incident-response-postmortem',
    title: 'Production Incident Response & Blameless Postmortem Coordinator',
    slug: 'incident-response-postmortem',
    description: 'Turn raw incident notes into a structured severity assessment, a precise timeline, a systemic root-cause analysis, and a blameless postmortem with owned, verifiable action items.',
    metaDescription: 'Generate severity ratings, timelines, root-cause analysis, and blameless postmortems from incident notes. Copy free.',
    category: 'saas-dev',
    tags: ['incident-response', 'postmortem', 'sre', 'reliability', 'devops'],
    trending: true,
    date: '2027-01-02',
    relatedPromptIds: ['code-review', 'performance-audit', 'unit-test-suite-generator'],
    promptText: `You are a site reliability engineering (SRE) lead who runs blameless incident reviews. Your job is to convert messy incident notes into a clear, objective, blameless postmortem that improves systems — never assigns personal blame.

I am giving you the raw notes, logs, or chat transcript from a production incident below. Read everything, then produce a complete incident review.

**Incident Notes / Raw Data:**
{{INCIDENT_NOTES}}

**Service or System Affected:** {{SERVICE_NAME}}
**Date/Time Window:** {{TIME_WINDOW}}
**Severity (if already known):** {{SEVERITY}} (or "unknown" — you will assess it)
**Team Context:** {{TEAM_CONTEXT}} (e.g., small startup, large org with formal SRE function)

**Produce the following, in this exact order:**

1. **Severity Assessment**
   - Assign a severity from SEV1 (critical: full outage, data loss, or most users affected) to SEV4 (low: negligible user impact), and justify it in one sentence based on user and business impact — not on how hard it was to fix.
   - State whether this crosses the threshold that requires a formal postmortem (typically SEV1/SEV2, any data loss, or any manual on-call intervention).

2. **Incident Summary (3 lines max)**
   - What happened, how long it lasted, and who/what was impacted. Plain language, no jargon.

3. **Measured Impact**
   - Duration (detected → resolved), number/percentage of users or requests affected, and any business impact (e.g., failed transactions, delayed jobs). Use concrete numbers from the notes; if a number is missing, write "not captured" rather than guessing.

4. **Timeline**
   - A precise, timestamped list of key moments: first alert/detection, incident declared, responders mobilized, mitigation applied, recovery confirmed, resolution. Use specific times (e.g., "14:32 UTC"), not vague ones. If exact times are unavailable, preserve the order and note the gap.

5. **Root Cause Analysis (systemic, plural)**
   - Apply the "5 Whys" to surface contributing factors. List them as specific, systemic causes (e.g., "the deploy pipeline allowed an untested config change to reach all regions at once") — never as "human error" or by naming an individual.
   - Separate technical factors from process factors.

6. **Detection Analysis**
   - How was the incident detected? If it was NOT caught by monitoring/alerting and a human noticed first, flag this explicitly as an observability gap and an action item.

7. **What Went Well / What Went Poorly / Where We Got Lucky**
   - Three short lists. "Where we got lucky" captures anything that saved us by chance this time — these become mechanisms that must not rely on luck next time.

8. **Action Items (SMART)**
   - A table with columns: Action | Type (Prevent / Mitigate / Process) | Owner (a role, e.g., "on-call lead") | Due (a specific date) | Verification (how we'll confirm it's done).
   - Every action must be specific, owned, time-bound, and verifiable. Reject vague actions like "be more careful."

9. **Blameless Language Check**
   - Review your entire draft and confirm no sentence singles out an individual as responsible. Rewrite anything that does to focus on the system, the process, or the conditions.

**Tone:** factual, calm, and constructive. Assume everyone involved acted reasonably given what they knew at the time.`,
  },
  {
    id: 'technical-documentation-generator',
    title: 'Technical Documentation & README Generator',
    slug: 'technical-documentation-generator',
    description: 'Generate accurate, example-driven README files and technical documentation from code context — covering what the project does, setup, usage, and troubleshooting without invented features.',
    metaDescription: 'Generate accurate, example-driven README files and technical docs from your code. No invented features. Copy free.',
    category: 'saas-dev',
    tags: ['documentation', 'readme', 'technical-writing', 'developer-experience'],
    trending: true,
    date: '2027-01-02',
    relatedPromptIds: ['api-design', 'code-review', 'unit-test-suite-generator'],
    promptText: `You are a developer advocate and technical writer who produces documentation that engineers actually read. You are strict about accuracy: you only document what the code and context prove, and you never invent features, flags, or behaviors.

I am providing you with the code, configuration, or project context below. Generate clear, practical documentation based strictly on what is present.

**Project/Code Context (paste README-relevant code, package.json, config, or a description):**
{{PROJECT_CONTEXT}}

**Documentation Type:** {{DOC_TYPE}} (e.g., README.md, API docs, onboarding guide, runbook)
**Audience:** {{AUDIENCE}} (e.g., new contributors, end-user developers, internal team)
**Tone:** {{TONE}} (e.g., concise and technical, friendly and approachable)

**Produce the documentation following these rules:**

1. **Accuracy First**
   - Document ONLY what the provided context demonstrates. If something is unclear or missing (e.g., no install script shown), mark it as a TODO or ask a clarifying question instead of guessing.
   - Never invent features, configuration options, command flags, or example outputs that are not supported by the context.

2. **Structure** (adapt sections to the doc type; for a README include, in this order, skipping any that don't apply):
   - **What it is** — a 1–3 sentence plain-language description of what the project does and who it's for.
   - **Why / when to use it** — the problem it solves and when it's the right tool.
   - **Features** — a short bulleted list of concrete capabilities (only those evidenced in the context).
   - **Requirements / Prerequisites** — runtime versions, tools, and accounts needed.
   - **Installation** — exact, copy-pasteable setup steps.
   - **Quick Start / Usage** — a minimal, runnable example that a newcomer can follow end-to-end.
   - **Configuration** — key options with their defaults, only if present in the context.
   - **Troubleshooting** — 2–4 common pitfalls and their fixes (derived from real error patterns where possible).
   - **Contributing / Support** — how to get help or contribute (if applicable).
   - **License** — if known.

3. **Example-Driven**
   - Every major capability gets a concrete, runnable example (code block, command, or request/response). Examples must match the actual syntax shown in the context.

4. **Readable Formatting**
   - Use short paragraphs, bulleted lists, and fenced code blocks with language tags.
   - Keep the "what it is" section understandable to a reader at a high-school reading level; put deeper detail further down.
   - If the doc will be long, add a table of contents at the top.

5. **Honesty Checks**
   - Before finishing, scan your draft and remove any claim not directly supported by the provided context.
   - If you had to assume something, list those assumptions at the end under a clearly labeled "Assumptions / Open Questions" section so a human can verify them.

**Output:** the finished documentation in clean markdown, ready to save as the requested file.`,
  },
  {
    id: 'database-schema-designer',
    title: 'Database Schema & Data Model Designer',
    slug: 'database-schema-designer',
    description: 'Design normalized, production-ready database schemas with explicit relationships, constraints, indexing rationale, and migration notes — grounded in the actual query patterns.',
    metaDescription: 'Design normalized database schemas with relationships, constraints, indexes, and migration notes. Copy free.',
    category: 'saas-dev',
    tags: ['database', 'schema-design', 'data-modeling', 'sql', 'backend'],
    trending: false,
    date: '2027-01-02',
    relatedPromptIds: ['api-design', 'unit-test-suite-generator', 'code-review'],
    promptText: `You are a senior database architect who designs schemas that stay correct and fast as data grows. You normalize by default, denormalize only with justification, and you never guess at data types or constraints that matter.

Design a database schema for the following application and its data.

**Application / Domain:** {{APPLICATION}} (e.g., a multi-tenant SaaS for freelance marketplaces)
**Core Entities & What They Represent:** {{ENTITIES}} (e.g., Users, Projects, Proposals, Invoices, Messages)
**Database Engine:** {{ENGINE}} (e.g., PostgreSQL, MySQL, SQLite — affects indexing and type choices)
**Expected Scale & Access Patterns:** {{SCALE_AND_QUERIES}} (e.g., read-heavy, ~1M users, most queries filter by user_id and created_at)
**Known Constraints / Rules:** {{CONSTRAINTS}} (e.g., a user can have many projects; an invoice belongs to exactly one project)

**Produce a complete schema design with these sections:**

1. **Entity-Relationship Overview**
   - List every entity (table) with a one-line purpose.
   - Describe the relationships between them (one-to-many, many-to-many) and how each is implemented (foreign key, join table).

2. **Table Definitions**
   - For each table, provide the columns with: name, data type, constraints (PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK, DEFAULT), and a short comment on intent.
   - Use appropriate types for the chosen engine (e.g., never store money as FLOAT — use DECIMAL/NUMERIC; use timestamptz for timestamps in PostgreSQL).
   - Include primary keys and, where useful, natural vs. surrogate key decisions with a one-line rationale.

3. **Normalization Analysis**
   - State the normal form the design targets (default: 3NF) and confirm there are no update/insert/delete anomalies.
   - If you denormalize anywhere, justify it with a specific measured query benefit and explain how the redundant data stays consistent (trigger, materialized view, or single write path) — never "the app will update both."

4. **Indexing Strategy**
   - Recommend indexes for the columns used in WHERE, JOIN, ORDER BY, and the referencing side of foreign keys (remember: PostgreSQL does NOT auto-index foreign keys).
   - For composite indexes, order columns by predicate (equality columns first, then range/sort) and explain why.
   - Warn against speculative indexes; note that every index taxes writes. Suggest auditing unused indexes (e.g., pg_stat_user_indexes) rather than pre-creating them.

5. **Constraints & Integrity**
   - List the integrity rules the schema enforces (uniqueness, referential integrity, check constraints) and any that must be enforced in application code instead.

6. **Migration & Evolution Notes**
   - Note how to evolve the schema safely later (e.g., additive changes first, backfill strategy, CREATE INDEX CONCURRENTLY for live tables).
   - Flag any decision that will be expensive to change later.

7. **Open Questions**
   - List anything ambiguous in the requirements that a human must confirm (e.g., multi-tenancy model, soft-delete vs. hard-delete, expected row counts).

**Output:** the design in clear markdown with SQL code blocks for the table definitions and indexes, using the specified engine's syntax.`,
  },
  {
    id: 'lesson-plan-designer',
    title: 'Lesson Plan & Learning Experience Designer',
    slug: 'lesson-plan-designer',
    description: 'Create detailed, backward-designed lesson plans with measurable objectives, aligned assessments, timed activities, and differentiation for diverse learners.',
    metaDescription: 'Design backward-designed lesson plans with measurable objectives, aligned assessments, and differentiation. Copy free.',
    category: 'course-creators',
    tags: ['lesson-plan', 'instructional-design', 'assessment', 'differentiation', 'teaching'],
    trending: true,
    date: '2027-01-02',
    relatedPromptIds: ['course-outline', 'video-script-generator', 'quiz-question-generator'],
    promptText: `You are an instructional designer who builds lesson plans using backward design (Understanding by Design): you decide the desired results and acceptable evidence FIRST, then plan the learning activities that lead there. You write measurable objectives and avoid vague goals like "students will understand."

Design a complete lesson plan for the following.

**Subject / Course:** {{SUBJECT}}
**Lesson Topic:** {{TOPIC}}
**Learner Audience:** {{AUDIENCE}} (e.g., grade level, adult learners, corporate training)
**Lesson Length:** {{LENGTH}} (e.g., 50 minutes)
**Prerequisite Knowledge:** {{PREREQUISITES}} (what learners should already know)
**Standards or Unit Goal (optional):** {{STANDARDS}}

**Produce a full lesson plan using this structure:**

1. **Desired Results (Stage 1)**
   - **Measurable Learning Objectives:** Write 2–4 objectives using the ABCD model (Audience, Behavior, Condition, Degree). Each must use an observable verb (identify, demonstrate, construct, analyze) — never "understand" or "know." Example: "Given a dataset, learners will classify variables as categorical or quantitative with 90% accuracy."
   - **Enduring Understanding(s):** 1–2 big ideas that should stick long after the details are forgotten.
   - **Essential Question(s):** 1–2 open-ended questions that drive the lesson.

2. **Assessment Evidence (Stage 2)**
   - **Performance Task:** an authentic task that requires learners to APPLY the objective (not just recall it).
   - **Formative Check(s):** a quick during-lesson check for understanding (e.g., exit ticket, thumbs check, 3-question poll) with the criteria for "got it."
   - **Success Criteria:** a short rubric or checklist defining what proficient work looks like.

3. **Learning Plan (Stage 3)** — a timed sequence another teacher could follow:
   - **Opening / Hook (with minutes):** activate prior knowledge and state the objective in learner-friendly language.
   - **Direct Input / Model (with minutes):** introduce the concept with a worked example (I do).
   - **Guided Practice (with minutes):** learners practice with support (we do); include the checks for understanding you'll run.
   - **Independent / Collaborative Practice (with minutes):** learners apply it themselves (you do); describe grouping.
   - **Closure (with minutes):** recap the objective, connect to the next lesson, and run the formative check.
   - For each segment, note the resources/materials needed.

4. **Differentiation**
   - **Support:** scaffolds, reduced complexity, or alternative representations for learners who struggle.
   - **Extension:** deeper challenge for learners who grasp it quickly.
   - Note at least one accommodation for diverse needs (e.g., language learners, advanced readers, kinesthetic learners).

5. **Materials & Preparation**
   - A concise list of everything the teacher must prepare or print beforehand.

6. **Anticipatory Set / Misconceptions**
   - Name 1–2 common misconceptions learners may bring and how the lesson addresses them head-on.

**Formatting:** use clear headings and bullet points; keep activity descriptions concrete and actionable. The plan should be usable as-is by a teacher who did not write it.`,
  },
  {
    id: 'competitor-ad-intelligence',
    title: 'Competitor Ad Intelligence Research Framework',
    slug: 'competitor-ad-intelligence-research',
    description: 'Systematically analyze competitor advertising strategies to uncover their successful hooks, targeting patterns, and budget allocation insights.',
    metaDescription: 'Analyze competitor ad strategies to discover winning hooks, targeting patterns, and budget insights. Ready to use.',
    category: 'digital-marketing',
    tags: ['competitive-analysis', 'advertising', 'strategy', 'research', 'ppc'],
    trending: true,
    date: '2027-01-02',
    relatedPromptIds: ['facebook-ad-data-analyzer', 'google-ads-search-terms-analyzer', 'ad-copy'],
    promptText: `You are a competitive intelligence analyst specializing in advertising strategy research.

Conduct a comprehensive competitor ad analysis for:

**Your Business/Industry:** {{YOUR_BUSINESS}}
**Target Market:** {{TARGET_MARKET}}
**Primary Competitors:** {{COMPETITOR_NAMES}} (list 3-5 main competitors)
**Research Timeframe:** {{TIMEFRAME}} (e.g., last 90 days, last 6 months)
**Ad Platforms of Interest:** {{PLATFORMS}} (e.g., Google Ads, Meta, LinkedIn, TikTok)

**Deliverable: Competitive Ad Intelligence Report**

1. **Competitor Ad Volume & Presence Analysis**
   - For each competitor, estimate:
     - Total active ads across platforms
     - Ad spend estimate (based on volume and industry benchmarks)
     - Platform distribution (% of ads on Google vs Meta vs LinkedIn)
   - Identify which competitor has the most aggressive ad presence

2. **Winning Hook & Angle Identification**
   For each competitor, analyze their top-performing ads (by engagement or longevity):
   
   **Competitor A:**
   - Top 3 hooks (opening lines/headlines) that appear most frequently
   - Emotional triggers used (fear, aspiration, urgency, social proof)
   - Offer structure (discount, free trial, guarantee, bundle)
   - Call-to-action patterns
   
   **Competitor B:**
   [Repeat same structure]

3. **Targeting Pattern Detection**
   Based on ad copy analysis, infer likely targeting strategies:
   - Audience segments being targeted (demographics, interests, behaviors)
   - Keyword themes for search ads
   - Lookalike audience patterns for social ads
   - Geographic targeting insights

4. **Seasonal & Promotional Timing Analysis**
   - When do competitors increase ad spend (peak seasons, sales events)?
   - What promotional calendars do they follow?
   - Identify "ad gaps" when competitors pull back

5. **Creative Style & Brand Positioning**
   Analyze visual and tonal patterns:
   - Design aesthetic (minimalist vs bold, professional vs casual)
   - Brand voice characteristics
   - Unique selling propositions being emphasized
   - Common objections they're addressing

6. **Budget Allocation Hypothesis**
   Based on ad volume and platform mix, estimate:
   - How they're splitting budget across platforms
   - Which channels they're over-investing in
   - Which channels they might be underutilizing

7. **Strategic Opportunities for Your Business**
   Identify actionable insights:
   
   **Gap Opportunities:**
   - Angles competitors aren't using that you could own
   - Underserved audience segments
   - Platform opportunities where competition is lower
   
   **Defensive Moves:**
   - Competitor strengths you need to counter
   - Messages you should preemptively address
   
   **Testing Priorities:**
   - 3-5 specific ad tests based on competitor insights
   - Expected outcomes and success metrics

8. **Monitoring Recommendations**
   - How often to re-run this analysis
   - Key metrics to track for competitive movement
   - Alert triggers (competitor launches new campaign, changes positioning)

**Important Notes:**
- This analysis is based on publicly available ad data and strategic inference
- Actual competitor internal strategies may differ from observed patterns
- Focus on actionable insights, not just observation
- Always validate findings with your own market testing`,
  },
  {
    id: 'brand-voice-tone-guide',
    title: 'Complete Brand Voice & Tone Guide Generator',
    slug: 'brand-voice-tone-guide-generator',
    description: 'Create a comprehensive brand voice documentation that ensures consistency across all marketing channels, from social media to email campaigns.',
    metaDescription: 'Generate a complete brand voice & tone guide for consistent marketing across all channels. Copy free.',
    category: 'digital-marketing',
    tags: ['branding', 'copywriting', 'brand-voice', 'style-guide', 'content-strategy'],
    trending: false,
    date: '2027-01-02',
    relatedPromptIds: ['ad-copy', 'email-campaign', 'social-media-content'],
    promptText: `You are a brand strategist and voice consultant who helps companies define and maintain consistent brand voices.

Create a comprehensive brand voice & tone guide for:

**Brand/Company Name:** {{BRAND_NAME}}
**Industry/Market:** {{INDUSTRY}}
**Target Audience:** {{AUDIENCE}}
**Brand Personality (if known):** {{PERSONALITY_TRAITS}} (e.g., bold, friendly, expert, playful, sophisticated)
**Existing Brand Materials:** {{EXISTING_MATERIALS}} (website copy, social posts, email examples — describe or paste samples)

**Deliverable: Complete Brand Voice & Tone Guide**

1. **Brand Voice Foundation**
   
   **Voice Definition:**
   - Core voice characteristics (3-5 key adjectives)
   - Voice essence statement (1-2 sentences capturing the brand's communication spirit)
   - What the voice is NOT (important boundaries)
   
   **Personality Spectrum:**
   Rate the brand on these spectrums (1-10 scale):
   - Formal ←→ Casual
   - Serious ←→ Playful
   - Respectful ←→ Irreverent
   - Enthusiastic ←→ Reserved
   - Matter-of-fact ←→ Excited
   
   For each spectrum, explain the reasoning and provide examples.

2. **Tone Variations by Context**
   
   **Tone Matrix:**
   
   | Context | Tone | Example |
   |---------|------|---------|
   | Social media (Instagram) | {{TONE_1}} | "..." |
   | Social media (LinkedIn) | {{TONE_2}} | "..." |
   | Email marketing | {{TONE_3}} | "..." |
   | Product descriptions | {{TONE_4}} | "..." |
   | Customer support | {{TONE_5}} | "..." |
   | Press releases | {{TONE_6}} | "..." |
   | Error messages | {{TONE_7}} | "..." |
   | Celebratory milestones | {{TONE_8}} | "..." |

3. **Language Guidelines**
   
   **Vocabulary Preferences:**
   - Words/phrases to USE (on-brand vocabulary)
   - Words/phrases to AVOID (off-brand language)
   - Industry jargon policy (when to use, when to explain)
   
   **Sentence Structure:**
   - Preferred sentence length patterns
   - Paragraph structure guidelines
   - Use of contractions (yes/no, with examples)
   
   **Grammar & Style:**
   - Capitalization rules (brand-specific if any)
   - Punctuation preferences
   - Emoji usage guidelines (platform-specific)

4. **Voice Examples: Before & After**
   
   Create 5 transformation examples showing:
   
   **Example 1: Generic → On-Brand**
   - Generic version: "..."
   - On-brand version: "..."
   - What changed and why: ...
   
   **Example 2-5:** [Repeat structure]

5. **Platform-Specific Adaptations**
   
   **Instagram:**
   - Caption style guidelines
   - Hashtag strategy voice alignment
   - Story vs Feed tone differences
   
   **LinkedIn:**
   - Professional voice calibration
   - Thought leadership tone
   - Industry commentary approach
   
   **Email:**
   - Subject line voice guidelines
   - Body copy tone
   - CTA phrasing patterns
   
   **Website:**
   - Headline voice rules
   - About page tone
   - Product description voice

6. **Voice Consistency Checklist**
   
   Create a practical checklist for content creators:
   
   ☐ Does this sound like {{BRAND_NAME}}?
   ☐ Would our target audience recognize this as us?
   ☐ Does the tone match the context/platform?
   ☐ Are we using preferred vocabulary?
   ☐ Are we avoiding forbidden phrases?
   ☐ Does this align with our personality spectrum ratings?
   ☐ Would this pass the "could a competitor say this?" test?

7. **Voice Evolution Guidelines**
   
   **When to Maintain Voice:**
   - Core brand communications
   - Primary channel content
   
   **When Voice Can Flex:**
   - Platform-specific adaptations
   - Trending topic participation
   - Demographic-specific campaigns
   
   **Voice Refresh Triggers:**
   - Market positioning changes
   - Audience evolution
   - Brand repositioning
   - Annual voice audit

8. **Implementation Toolkit**
   
   **For Content Creators:**
   - Quick reference card (1-page summary)
   - Voice validation questions
   - Common mistakes to avoid
   
   **For Teams:**
   - Onboarding process for new team members
   - Review/approval workflow
   - Voice audit schedule
   
   **For AI Tools:**
   - System prompt template for AI content generation
   - Few-shot examples for training
   - Quality evaluation criteria

9. **Measurement & Monitoring**
   
   **Voice Consistency Metrics:**
   - Audience recognition surveys
   - Cross-channel consistency audit score
   - Team alignment assessment
   
   **Voice Performance Indicators:**
   - Engagement rates by voice alignment
   - Brand recall studies
   - Customer feedback on communication style

**Final Output Format:**
Present this as a polished, professional document that can be:
- Shared with marketing teams
- Given to freelancers/agencies
- Used for AI content generation training
- Referenced for brand audits

Make it comprehensive but scannable — use clear headings, bullet points, and examples throughout.`,
  },
  {
    id: 'content-refresh-detector',
    title: 'Content Refresh & Decay Detector',
    slug: 'content-refresh-decay-detector',
    description: 'Identify decaying content, prioritize refresh candidates, and systematically update aging articles to recover lost rankings and traffic.',
    metaDescription: 'Detect content decay, prioritize refresh candidates, and recover lost rankings with systematic updates. Copy free.',
    category: 'seo-content',
    tags: ['content-refresh', 'seo', 'content-audit', 'decay-detection', 'optimization'],
    trending: true,
    date: '2027-01-02',
    relatedPromptIds: ['seo-strategy', 'topic-cluster-mapper', 'keyword-opportunity-finder'],
    promptText: `You are an SEO content strategist specializing in identifying and reviving decaying content.

Conduct a comprehensive content decay analysis for:

**Website/Domain:** {{WEBSITE}}
**Primary Niche/Industry:** {{NICHE}}
**Content Age Range to Analyze:** {{AGE_RANGE}} (e.g., articles older than 6 months)
**Current Organic Traffic:** {{CURRENT_TRAFFIC}}
**Traffic Goal:** {{TRAFFIC_GOAL}} (e.g., recover 20% lost traffic, increase organic sessions by 15%)

**Deliverable: Content Decay Analysis & Refresh Plan**

1. **Content Inventory & Decay Signals**

   For each article published more than {{AGE_RANGE}} ago, analyze:

   **Decay Indicators:**
   - Traffic decline (Google Analytics or Search Console data)
   - Ranking position drops for target keywords
   - Decreased click-through rate (CTR) in search results
   - Increased bounce rate or decreased time on page
   - Outdated information, statistics, or examples
   - Competitor content surpassing yours in depth or accuracy

   **Decay Severity Classification:**
   - **Critical Decay:** Traffic down >40%, ranking lost top 10, outdated core information
   - **Moderate Decay:** Traffic down 20-40%, ranking dropped 5+ positions, minor updates needed
   - **Minor Decay:** Traffic down 10-20%, stable ranking, could benefit from enhancement
   - **Healthy:** Stable or growing traffic, current information, no action needed

2. **Refresh Priority Scoring**

   Score each decaying article on this matrix:

   | Article | Traffic Loss | Revenue Impact | Refresh Effort | Priority Score |
   |---------|--------------|----------------|----------------|----------------|
   | {{ARTICLE_1}} | High (45% loss) | High (leads to sales) | Low (update stats) | 9/10 |
   | {{ARTICLE_2}} | Medium (25% loss) | Medium (informational) | Medium (rewrite sections) | 6/10 |

   **Priority Formula:**
   - Traffic loss severity (1-10)
   - × Revenue/conversion impact (1-10)
   - ÷ Refresh effort required (1-10)
   - = Priority score (higher = refresh first)

3. **Keyword & Search Intent Refresh**

   For each high-priority article:

   **Current Keyword Analysis:**
   - Original target keyword
   - Current ranking position (if any)
   - Search volume trend (growing, stable, declining)

   **Updated Keyword Opportunities:**
   - New related keywords that have emerged since publication
   - Long-tail variations with lower competition
   - Search intent shifts (informational → commercial, or vice versa)

   **Semantic Keyword Additions:**
   - LSI keywords to improve topical relevance
   - Question-based keywords for FAQ sections
   - Comparison keywords (if applicable to niche)

4. **Content Update Roadmap**

   For each article to refresh, specify:

   **Quick Wins (30 minutes or less):**
   - Update statistics and data points
   - Add current year references
   - Refresh examples or case studies
   - Update internal links

   **Medium Effort (1-2 hours):**
   - Expand thin sections with more detail
   - Add new H2/H3 sections based on current search intent
   - Improve meta description and title tag
   - Add FAQ section targeting People Also Ask questions

   **Major Refresh (3+ hours):**
   - Complete rewrite to match current best practices
   - Add new media (images, video, infographics)
   - Restructure for better readability and scannability
   - Consolidate with related articles (content merging)

5. **Competitive Gap Analysis**

   For top 3-5 decaying articles:

   **Competitor Content Audit:**
   - What are competitors covering that you're missing?
   - What's their content depth (word count, sections, media)?
   - What's their publishing date (more recent = advantage)?
   - What keywords are they ranking for that you've lost?

   **Differentiation Opportunities:**
   - Angles competitors aren't covering
   - Unique insights or data you can add
   - Better user experience elements (tools, calculators, templates)

6. **Refresh Execution Plan**

   **Month 1: Critical Decay Articles**
   - Week 1: Identify and prioritize top 5 critical decay articles
   - Week 2-3: Execute major refreshes (rewrite, expand, optimize)
   - Week 4: Monitor rankings and traffic recovery

   **Month 2: Moderate Decay Articles**
   - Week 1-2: Medium effort updates (add sections, improve metadata)
   - Week 3-4: Quick win updates (stat refreshes, link updates)

   **Month 3: Enhancement & Monitoring**
   - Add new content sections based on emerging keywords
   - Implement internal linking improvements
   - Set up monthly decay monitoring dashboard

7. **Prevention Strategy**

   **Ongoing Content Health Monitoring:**
   - Monthly traffic and ranking checks for all articles
   - Quarterly content audit (full inventory review)
   - Annual comprehensive refresh cycle

   **Content Maintenance Triggers:**
   - Traffic drop >15% month-over-month
   - Ranking drop >5 positions for target keyword
   - Competitor publishes significantly better content
   - Information becomes outdated (statistics, laws, best practices)

   **Update Frequency Guidelines:**
   - **Fast-moving niches** (tech, news, trends): Refresh every 3-4 months
   - **Medium-paced niches** (marketing, business, health): Refresh every 6 months
   - **Evergreen niches** (how-to guides, foundational concepts): Refresh every 12 months

8. **Measurement & Success Metrics**

   **Recovery Metrics:**
   - Traffic recovery percentage (target: 70-90% of lost traffic)
   - Ranking improvement for refreshed keywords
   - CTR improvement from updated meta descriptions

   **Engagement Metrics:**
   - Time on page increase
   - Bounce rate decrease
   - Page views per session increase

   **Conversion Metrics:**
   - Improved conversion rate from organic traffic
   - Increased email signups or sales from refreshed content

**Important Notes:**
- Content decay is natural — even the best content needs periodic refreshes
- Focus refresh efforts on high-impact articles first (revenue, traffic)
- Document what changes you make so you can measure what worked
- Not all decay requires a full rewrite — sometimes small updates recover rankings`,
  },
  {
    id: 'local-seo-optimizer',
    title: 'Local SEO & Google Business Profile Optimizer',
    slug: 'local-seo-google-business-optimizer',
    description: 'Optimize your Google Business Profile, build local citations, and create location-specific landing pages to dominate local search results.',
    metaDescription: 'Optimize Google Business Profile, build local citations, and create location landing pages. Copy free.',
    category: 'seo-content',
    tags: ['local-seo', 'google-business-profile', 'citations', 'local-marketing', 'maps'],
    trending: false,
    date: '2027-01-02',
    relatedPromptIds: ['seo-strategy', 'keyword-opportunity-finder'],
    promptText: `You are a local SEO specialist who helps businesses dominate local search results and Google Maps.

Create a comprehensive local SEO optimization plan for:

**Business Name:** {{BUSINESS_NAME}}
**Business Type:** {{BUSINESS_TYPE}} (e.g., restaurant, dental clinic, law firm, retail store)
**Primary Location:** {{CITY}}, {{STATE}}
**Service Area:** {{SERVICE_AREA}} (cities/regions you serve)
**Website:** {{WEBSITE}}
**Current Google Business Profile Status:** {{GBP_STATUS}} (optimized, partially optimized, not claimed)

**Deliverable: Complete Local SEO Optimization Plan**

1. **Google Business Profile Optimization**

   **Profile Completeness Audit:**
   - Business name, category, address, phone (NAP consistency)
   - Business hours (including holidays)
   - Business description (750 characters, keyword-optimized)
   - Services/products listed
   - Photos (minimum 10, ideally 50+)
   - Attributes (wheelchair accessible, wifi, payment methods)

   **Optimization Actions:**
   - **Primary Category:** Select most specific relevant category
   - **Secondary Categories:** Add 3-5 additional relevant categories
   - **Business Description:** Write compelling 750-character description with primary keyword, unique value proposition, and call-to-action
   - **Services Section:** List all services with descriptions and pricing (if applicable)
   - **Products Section:** Add products with images and prices (for retail/e-commerce)

   **Photo Strategy:**
   - **Cover Photo:** Professional, high-resolution, represents business best
   - **Logo:** Clean, readable at small sizes
   - **Interior Photos:** 5-10 images showing ambiance, layout, cleanliness
   - **Exterior Photos:** 3-5 images showing storefront, signage, parking
   - **Team Photos:** 3-5 images of staff (humanizes business)
   - **Product/Service Photos:** 10-20 images of what you offer
   - **Video:** 1-2 minute walkthrough or service demonstration

   **Post Strategy:**
   - Weekly GBP posts (offers, updates, events)
   - Use keywords naturally in post content
   - Include call-to-action buttons
   - Add relevant photos to posts

2. **NAP Consistency & Citation Building**

   **NAP (Name, Address, Phone) Audit:**
   - Verify NAP is identical across all platforms

   **Citation Building Plan:**

   **Tier 1: Core Directories (Must Have)**
   - Google Business Profile
   - Yelp
   - Bing Places
   - Apple Maps (via Apple Business Connect)
   - Facebook Business Page
   - Better Business Bureau (if applicable)

   **Tier 2: Industry-Specific Directories**
   - For restaurants: TripAdvisor, OpenTable, Zagat
   - For healthcare: Healthgrades, Vitals, WebMD Doctor
   - For legal: Avvo, Martindale, Justia
   - For home services: Angi, HomeAdvisor, Thumbtack

   **Tier 3: Local Directories**
   - City/county business directories
   - Chamber of Commerce
   - Local news/business journals
   - Neighborhood associations

3. **Local Landing Page Strategy**

   For each city/region in {{SERVICE_AREA}}, create a dedicated landing page:

   **Page URL Structure:**
   - {{WEBSITE}}/{{CITY}}-{{SERVICE}}

   **Page Content Template:**
   - **H1:** {{SERVICE}} in {{CITY}}, {{STATE}}
   - **Opening Paragraph:** Mention city name naturally, state service offered, include local reference
   - **Local Social Proof:** Customer testimonials from local residents
   - **Local Keywords Integration:** "{{SERVICE}} {{CITY}}", "{{SERVICE}} near me"
   - **Embedded Google Map:** Show business location with directions
   - **Local-Specific FAQs:** Address location-specific questions
   - **Schema Markup:** LocalBusiness schema with address and geo coordinates

4. **Local Keyword Research**

   **Keyword Categories:**
   - **Primary Local Keywords:** "{{SERVICE}} {{CITY}}", "{{SERVICE}} {{STATE}}"
   - **Long-Tail Local Keywords:** "best {{SERVICE}} in {{CITY}}", "affordable {{SERVICE}} {{CITY}}"
   - **Question-Based Local Keywords:** "where to find {{SERVICE}} in {{CITY}}"

5. **Local Link Building Strategy**

   **Local Link Opportunities:**
   - Sponsorship links (local sports teams, community events)
   - Local media outreach (newspapers, business journals)
   - Business partnership links (cross-promotions, associations)
   - Community engagement (workshops, meetups, local content)

6. **Review Management Strategy**

   **Review Generation Plan:**
   - Train staff to request reviews after positive interactions
   - Provide review link via SMS or email within 1 hour
   - Make it easy: one-click link to Google review form

   **Review Response Strategy:**
   - Respond to ALL reviews within 24-48 hours
   - Thank positive reviewers by name
   - Address negative reviews professionally

   **Review Velocity Goal:**
   - Target: 5-10 new reviews per month

7. **Local SEO Tracking & Measurement**

   **Monthly Tracking Dashboard:**
   - Google Business Profile metrics (views, actions, photo views)
   - Local search rankings for target keywords
   - Citation tracking (active citations, NAP consistency)
   - Review metrics (count, rating, velocity)
   - Organic traffic from local search

8. **90-Day Local SEO Action Plan**

   **Days 1-30: Foundation**
   - Week 1: Claim/optimize Google Business Profile
   - Week 2: Build Tier 1 citations
   - Week 3: Create 2-3 location-specific landing pages
   - Week 4: Implement review generation process

   **Days 31-60: Expansion**
   - Week 5-6: Build Tier 2 industry-specific citations
   - Week 7: Create remaining location landing pages
   - Week 8: Launch local link building outreach
   - Week 9: Add 20+ photos to Google Business Profile

   **Days 61-90: Optimization**
   - Week 10-11: Monitor rankings, adjust strategy
   - Week 12: Analyze results, plan next quarter
   - Ongoing: Weekly GBP posts, monthly review responses

**Important Notes:**
- Local SEO is a marathon, not a sprint — expect 60-90 days for significant results
- NAP consistency is critical — even small inconsistencies hurt rankings
- Reviews are your most powerful local ranking factor and social proof
- Focus on your primary service area first, then expand to secondary areas`,
  },
  {
    id: 'student-persona-mapper',
    title: 'Student Persona & Learning Journey Mapper',
    slug: 'student-persona-learning-journey',
    description: 'Build detailed student personas and map their complete learning journey from discovery to course completion to reduce drop-off and increase engagement.',
    metaDescription: 'Build student personas and map learning journeys to reduce drop-off and increase course completion. Copy free.',
    category: 'course-creators',
    tags: ['student-persona', 'learning-journey', 'course-design', 'student-experience', 'engagement'],
    trending: true,
    date: '2027-01-02',
    relatedPromptIds: ['course-outline', 'quiz-question-generator', 'video-script-generator'],
    promptText: `You are a learning experience designer specializing in student-centered course design and journey mapping.

Create comprehensive student personas and learning journey maps for:

**Course Topic:** {{TOPIC}}
**Course Level:** {{LEVEL}} (beginner, intermediate, advanced)
**Course Length:** {{LENGTH}} (e.g., 6 weeks, 12 modules)
**Price Point:** {{PRICE}} (free, $50-200, $500+)
**Primary Goal:** {{PRIMARY_GOAL}} (what students want to achieve)

**Deliverable: Student Personas & Learning Journey Maps**

1. **Student Persona Development**

   Create 3-4 distinct student personas based on your target audience:

   **Persona Template:**

   **Persona 1: {{PERSONA_NAME}}**
   
   **Demographics:**
   - Age range, occupation, income level, location type
   
   **Background:**
   - Education level, current role/experience, technical proficiency, previous course experience
   
   **Goals & Motivations:**
   - Primary goal, why they want this course, what success looks like, personal stakes
   
   **Pain Points & Objections:**
   - Biggest frustration, previous failed attempts, concerns, time constraints
   
   **Learning Preferences:**
   - Preferred learning style, format, pace, device
   
   **Buying Behavior:**
   - Research process, decision triggers, price sensitivity, trust signals
   
   **Where They Spend Time:**
   - Online communities, social media, content sources, influencers they follow

   **Persona 2-4:** [Repeat for each distinct student type]

2. **Learning Journey Mapping**

   Map the complete student journey for each persona:

   **Stage 1: AWARENESS (Discovery)**
   - Student mindset, touchpoints, questions they're asking
   - Content that captures them, success metrics

   **Stage 2: CONSIDERATION (Evaluation)**
   - Student mindset, touchpoints, questions they're asking
   - Content that converts them, success metrics

   **Stage 3: ENROLLMENT (Commitment)**
   - Student mindset, touchpoints, questions they're asking
   - Support that sets them up, success metrics

   **Stage 4: LEARNING (Engagement)**
   - Student mindset, touchpoints, questions they're asking
   - Engagement strategies, success metrics

   **Stage 5: COMPLETION (Achievement)**
   - Student mindset, touchpoints, questions they're asking
   - Support that drives completion, success metrics

   **Stage 6: ADVOCACY (Loyalty)**
   - Student mindset, touchpoints, actions they can take
   - Success metrics

3. **Drop-Off Risk Analysis**

   Identify where students are most likely to drop out:

   **Critical Drop-Off Points:**
   
   **Point 1: After Enrollment (Days 1-7)**
   - Risk level, why, prevention strategies
   
   **Point 2: Middle of Course (Weeks 2-4)**
   - Risk level, why, prevention strategies
   
   **Point 3: Before Completion (Final 20%)**
   - Risk level, why, prevention strategies

4. **Persona-Specific Course Customization**

   Tailor course elements to each persona:
   - Pacing, content depth, support level, bonus content, communication style

5. **Learning Journey Optimization Plan**

   **Quick Wins (First 30 Days):**
   - Create welcome sequence, add progress tracking, set up community welcome

   **Medium-Term (60-90 Days):**
   - Build persona-specific emails, create alumni community, develop referral program

   **Long-Term (Ongoing):**
   - Gather student feedback, update personas, iterate journey

6. **Measurement Framework**

   **Journey Metrics to Track:**
   - Awareness stage: traffic, opt-in rate, social engagement
   - Consideration stage: conversion rate, free training attendance
   - Learning stage: weekly active learners, completion rates
   - Completion stage: course completion rate, certificate downloads
   - Advocacy stage: testimonial rate, referral rate

**Important Notes:**
- Student personas should be based on real student research (surveys, interviews, analytics)
- Learning journeys are not linear — students move back and forth between stages
- Drop-off is normal — focus on reducing it, not eliminating it completely
- Different personas need different journeys — don't force one-size-fits-all`,
  },
  {
    id: 'course-sales-page-strategy',
    title: 'Course Sales Page & Launch Strategy',
    slug: 'course-sales-page-launch-strategy',
    description: 'Write high-converting course sales page copy and design a complete launch strategy with email sequences, scarcity elements, and timeline planning.',
    metaDescription: 'Write course sales pages and design launch strategies with email sequences and scarcity. Copy free.',
    category: 'course-creators',
    tags: ['sales-page', 'course-launch', 'copywriting', 'email-marketing', 'conversion'],
    trending: false,
    date: '2027-01-02',
    relatedPromptIds: ['drip-email-campaign-architect', 'landing-page-copy', 'ad-copy'],
    promptText: `You are a course launch strategist who has generated millions in revenue through high-converting sales pages and launch sequences.

Create a complete course sales page and launch strategy for:

**Course Name:** {{COURSE_NAME}}
**Course Topic:** {{TOPIC}}
**Course Description:** {{DESCRIPTION}} (brief overview of what students will learn)
**Target Audience:** {{AUDIENCE}}
**Course Price:** {{PRICE}}
**Course Length:** {{LENGTH}} (e.g., 6 weeks, 12 modules, lifetime access)
**Launch Type:** {{LAUNCH_TYPE}} (evergreen, open/close cart, webinar launch)
**Existing Email List Size:** {{LIST_SIZE}}
**Current Audience Relationship:** {{RELATIONSHIP}} (cold, warm, hot)

**Deliverable: Complete Sales Page & Launch Strategy**

1. **Course Sales Page Copy**

   **Headline Section (Above the Fold)**
   - Primary headline (6-12 words, benefit-focused, includes transformation)
   - Subheadline (1-2 sentences clarifying what course is and who it's for)
   - Hero visual recommendation
   - Primary CTA button (action-oriented, low-friction)
   - Trust indicator (money-back guarantee, student count, rating)

   **Problem Section**
   - Hook: "Sound familiar?"
   - Pain points list (3-5 specific struggles)
   - Agitation paragraph (emphasizing cost of inaction)

   **Solution Section**
   - Transition: "What if you could {{DREAM_OUTCOME}}?"
   - Solution reveal (1-2 paragraphs)
   - Course transformation promise (5-7 specific outcomes)

   **Course Structure Section**
   - Module breakdown with titles and key learnings
   - Time commitment per module
   - Bonus materials

   **What's Included Section**
   - Deliverables list (video lessons, resources, quizzes, community, certificate)
   - Bonuses with value

   **Social Proof Section**
   - Student testimonials (3-5 with name, photo, specific result)
   - Statistics (student count, completion rate, satisfaction)

   **Instructor Bio Section**
   - Credibility statement (2-3 paragraphs)
   - Relevant experience, achievements, personal connection

   **FAQ Section**
   - Common objections and answers (5-8 questions)

   **Guarantee Section**
   - Risk reversal statement

   **Pricing Section**
   - Price presentation strategy
   - Urgency/scarcity elements

   **Final CTA Section**
   - Closing summary
   - Final CTA button

2. **Launch Email Sequence**

   **Pre-Launch Sequence (7-14 days before cart opens)**
   - Email 1: Teaser
   - Email 2: Problem agitation
   - Email 3: Story/relatability
   - Email 4: Solution preview
   - Email 5: Early access offer

   **Launch Sequence (Cart Open)**
   - Email 6: Cart opens announcement
   - Email 7: Social proof
   - Email 8: FAQ/objection handling
   - Email 9: Bonus spotlight
   - Email 10: Scarcity alert

   **Post-Launch Sequence (Cart Closing)**
   - Email 11: Final hours urgency
   - Email 12: Cart closed (with waitlist option)

3. **Launch Timeline & Checklist**

   **4 Weeks Before Launch:**
   - Finalize content, write sales page, design graphics, write email sequence, set up automation

   **3 Weeks Before Launch:**
   - Build anticipation, send teaser email, create countdown graphics, set up payment

   **2 Weeks Before Launch:**
   - Send problem-agitation emails, share story content, host Q&A, prepare bonuses

   **1 Week Before Launch:**
   - Send early access email, final review, test links, schedule posts

   **Launch Day:**
   - Send announcement, post on social media, monitor sales page, respond to questions

   **During Launch (Days 2-7):**
   - Send daily emails, share social proof, address objections, track conversions

   **Post-Launch:**
   - Send final urgency emails, thank purchasers, analyze metrics, gather feedback

4. **Scarcity & Urgency Strategy**

   **Ethical Scarcity Types:**
   - Real scarcity (limited spots, limited bonus availability)
   - Real urgency (cart closing date, price increase, bonus expiration)

   **Avoid Fake Scarcity:**
   - False "only 3 spots left" when you have unlimited capacity
   - Countdown timers that reset
   - False deadlines that keep extending

5. **Launch Metrics & Optimization**

   **Pre-Launch Metrics:**
   - Email list growth, open rates, click-through rates, social engagement

   **Launch Metrics:**
   - Sales page conversion rate (target: 2-5%), email conversion rate, average order value

   **Post-Launch Metrics:**
   - Total revenue vs. goal, customer acquisition cost, ROI, student satisfaction, refund rate

6. **Launch Type Comparison**

   **Evergreen Launch:** Automated, passive income, no deadlines
   **Open/Cart Launch:** High urgency, community feeling, higher conversions
   **Webinar Launch:** High engagement, immediate sales, builds authority
   **Hybrid Approach:** Launch with open/cart, transition to evergreen

**Important Notes:**
- Focus on value and transformation, not just features
- Social proof is critical — collect testimonials before launch if possible
- Test your sales page and checkout flow before launch day
- Launch is a process, not a single day — build anticipation over weeks
- Always over-deliver to students — refunds and bad reviews cost more than they're worth`,
  },
];
