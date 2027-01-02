/**
 * Original editorial guidance for each prompt in the library.
 *
 * These guides exist so every prompt page delivers genuine value beyond the raw
 * prompt text: when to use it, how to run it effectively, pro tips, a concrete
 * example, useful variations, and common pitfalls. Content is written per prompt
 * (not auto-generated filler) and keyed by the prompt slug.
 *
 * Keep entries honest and specific. Do not pad with generic advice that would
 * read the same on every page.
 */

export interface PromptGuide {
  /** 1-2 sentences on the ideal use case / scenario. */
  whenToUse: string;
  /** 3 concise, actionable steps for running the prompt well. */
  howToUse: string[];
  /** 3 practical, prompt-specific tips. */
  proTips: string[];
  /** A short, concrete filled-in example so users see it in action. */
  exampleUsage: string;
  /** 2 useful variations or tweaks. */
  variations: string[];
  /** Common mistakes and limitations to watch for. */
  pitfalls: string;
}

export const promptGuides: Record<string, PromptGuide> = {
  'legally-compliant-job-description': {
    whenToUse:
      'Use this when drafting a job post that must attract a diverse candidate pool and stay clear of biased or discriminatory language. Ideal for HR teams, founders hiring their first employees, and anyone refreshing an outdated posting.',
    howToUse: [
      'Fill in the role title, department, location and experience level before running the prompt.',
      'Review the generated "Required vs Nice to Have" split and delete any requirement that is not genuinely job-relevant.',
      'Have someone familiar with your local employment law skim the equal-opportunity statement and any role-specific qualifications.',
    ],
    proTips: [
      'Replace vague years-of-experience requirements with the actual competencies you need; it widens the pool and reduces bias.',
      'Ask the model to produce a second, shorter version for job boards with character limits.',
      'Paste your existing job post and request a bias audit instead of writing from scratch when revising.',
    ],
    exampleUsage:
      'Role: Senior Backend Engineer; Department: Engineering; Location: Remote (EU); Level: Mid-Senior. The prompt returns an About Us block, 5-8 responsibilities, a required/nice-to-have split, benefits and an EOE clause — ready to paste into your ATS.',
    variations: [
      'Add "Also produce a gender-neutral rewording of this existing description: [paste]" to audit current copy.',
      'Append "Tailor the tone for a startup vs. a large enterprise" to match your employer brand.',
    ],
    pitfalls:
      'The output is a strong draft, not legal advice. Requirements like specific degrees, age-implying phrases or "digital native" can still create risk — verify against the laws of your jurisdiction before publishing.',
  },

  'behavioral-interview-questions': {
    whenToUse:
      'Reach for this when you want structured, competency-based interview questions rather than improvised chats, especially when several interviewers will assess the same candidate.',
    howToUse: [
      'List the 3-6 core competencies that actually predict success in the role.',
      'Run the prompt, then pick the questions that map to your real day-to-day challenges.',
      'Share the scoring rubric with every interviewer beforehand so everyone scores the same signals.',
    ],
    proTips: [
      'Ask the same core questions to every candidate for the same role; consistency is what makes scoring valid.',
      'Use the "what to listen for" notes to train junior interviewers before they sit in on a panel.',
      'Rotate in one role-specific technical question so you do not only measure soft skills.',
    ],
    exampleUsage:
      'Role: Customer Success Manager; Competencies: problem-solving, communication, adaptability; Values: ownership, empathy. You get 8 STAR questions, each with the competency tested, ideal indicators, red flags and a Strong/Adequate/Weak rubric.',
    variations: [
      'Add "Make 3 of the questions situational (hypothetical) instead of past-behavior" for entry-level hires with thin work history.',
      'Append "Add a follow-up probe for each question" to dig deeper when answers are vague.',
    ],
    pitfalls:
      'Behavioral questions predict future performance only when answers are specific. Guard against interviewers scoring "likability" instead of evidence, and avoid questions about protected characteristics.',
  },

  'linkedin-profile-optimization': {
    whenToUse:
      'Use this when your LinkedIn profile is not getting found by recruiters or is not converting profile views into opportunities — common during a job search, career pivot, or personal-brand rebuild.',
    howToUse: [
      'Paste your current headline, About section and experience so the model works from real content.',
      'Accept 2-3 headline options rather than the first; test the keyword-rich ones against recruiter searches.',
      'Rewrite experience bullets with the action + task + measurable-result formula the prompt suggests.',
    ],
    proTips: [
      'Front-load your headline with the keywords recruiters actually search (job title + core skills + niche).',
      'Quantify at least half your experience bullets; numbers are what make bullets stand out in skims.',
      'Mirror the keywords from 3-4 target job descriptions so your profile matches what search algorithms reward.',
    ],
    exampleUsage:
      'Current headline: "Marketing Manager". The prompt returns 5 headline options like "Growth Marketing Manager | B2B SaaS | Demand Gen & Lifecycle" plus a hook-driven About section and metric-backed experience rewrites.',
    variations: [
      'Add "Optimize specifically for [target role] at [company type]" for a focused pivot.',
      'Append "Suggest 5 featured-section items and 3 skills to pin" to complete the profile refresh.',
    ],
    pitfalls:
      'Do not invent results or credentials to make bullets sound stronger; the prompt rewards quantification, but every number must be truthful. Avoid keyword stuffing that makes the copy read robotically.',
  },

  'candidate-sourcing-strategy': {
    whenToUse:
      'Use this when you have a hard-to-fill role and need a multi-channel plan — not just a job board post — covering passive candidates, Boolean search and outreach.',
    howToUse: [
      'Define must-have vs nice-to-have skills and whether the role is remote, hybrid or onsite.',
      'Run the prompt, then launch on the 2-3 channels it ranks highest for your specific role first.',
      'Track response and qualification rates per channel for two weeks before scaling what works.',
    ],
    proTips: [
      'Personalize outreach with one genuine, specific detail about the candidate; generic InMails get ignored.',
      'Build your Boolean strings from real skill synonyms candidates actually use, not internal jargon.',
      'Treat referrals as a channel, not an afterthought — give the team a one-line message to share.',
    ],
    exampleUsage:
      'Role: Staff Platform Engineer; Skills: Kubernetes, Go, AWS; Remote. You get channel rankings, ready-to-paste LinkedIn and GitHub Boolean queries, and three outreach templates (InMail, email, community) tuned to the role.',
    variations: [
      'Add "Bias the plan toward passive candidates who are not job-seeking" for senior/scarce roles.',
      'Append "Estimate time-to-hire and cost-per-hire for each channel" to budget the search.',
    ],
    pitfalls:
      'Sourcing volume is not the bottleneck — quality and response are. Avoid spamming communities with job ads, and keep outreach compliant with privacy and anti-spam rules in your region.',
  },

  'interview-scoring-rubric': {
    whenToUse:
      'Use this when different interviewers rate candidates inconsistently, or when you need a defensible, bias-reduced way to compare applicants for the same role.',
    howToUse: [
      'Input the role, the core competencies and the team\'s biggest challenges so anchors fit reality.',
      'Have each interviewer score independently before any debrief discussion.',
      'Use the calibration guide to compare scores and resolve gaps with specific behavioral evidence.',
    ],
    proTips: [
      'Anchor scores to observable behaviors, not gut feeling or "culture fit" vibes.',
      'Calibrate against a known strong hire so the team shares a mental benchmark.',
      'Require a written evidence note next to every score; it exposes halo effects quickly.',
    ],
    exampleUsage:
      'Role: Product Designer; Competencies: user research, systems thinking, collaboration. The prompt returns leveled competency definitions, mapped questions with 1-4 scoring anchors, a per-interview assessment template and a bias-reduction checklist.',
    variations: [
      'Add "Reduce to a one-page rubric for a fast-moving startup" when the full system is too heavy.',
      'Append "Add a technical-skills section with coding-assessment anchors" for engineering roles.',
    ],
    pitfalls:
      'A rubric only works if people actually use it. Beware letting a strong first impression or personality similarity anchor every later judgment, and never score on demographics or background.',
  },

  'social-media-content-calendar': {
    whenToUse:
      'Use this when you need a structured posting plan — captions, formats and image directions — instead of scrambling for daily ideas across platforms.',
    howToUse: [
      'Answer the clarifying questions about brand, audience, goals and voice fully; vague inputs produce generic calendars.',
      'Check the content-mix percentages match your promotional appetite before trusting the schedule.',
      'Export the 30-day table into your scheduler, keeping the weekly themes intact.',
    ],
    proTips: [
      'Define your content balance (e.g. 50/50 educational vs promotional) up front; it is the biggest lever on output quality.',
      'Reuse the AI image prompts as a batch in MidJourney/DALL-E so visuals stay on-brand.',
      'Keep one anchor hashtag set consistent across posts for discoverability; rotate niche tags weekly.',
    ],
    exampleUsage:
      'Brand: specialty coffee roaster; Audience: remote workers; Goal: grow email list; Frequency: 5x/week. You get a content-mix framework, four weekly themes, a day-by-day table with captions and paste-ready image prompts, plus KPIs.',
    variations: [
      'Add "Optimize the calendar for a product launch in week 3" to sequence promotion deliberately.',
      'Append "Produce only the first two weeks so I can test before committing the month."',
    ],
    pitfalls:
      'If key fields are left blank the model may invent assumptions; the prompt asks clarifying questions for a reason — answer them. Also verify platform character limits before scheduling long captions.',
  },

  'high-converting-ad-copy': {
    whenToUse:
      'Use this when you need multiple testable ad variations across platforms and funnel stages, rather than a single headline you cannot A/B test.',
    howToUse: [
      'Write a sharp unique value proposition and list the real objections buyers raise.',
      'Generate the full suite, then shortlist 2-3 headlines and one body version per platform to test.',
      'Follow the built-in A/B testing framework: test one variable at a time with enough volume.',
    ],
    proTips: [
      'Match the CTA strength to funnel stage — soft CTAs for awareness, hard CTAs for bottom-funnel.',
      'Respect each platform\'s limits (Google Ads ~90 chars, Instagram hook-first) or the copy will be cut off.',
      'Feed winning angles back into the prompt to generate more variations in the same direction.',
    ],
    exampleUsage:
      'Offer: 14-day free trial of a project tool; Audience: agency owners; UVP: consolidate client reporting. You get 10 headlines across curiosity/benefit/problem/social-proof angles, 3 body versions (Problem-Solution-Proof, Story, Social-Proof), 8 CTAs and platform adaptations.',
    variations: [
      'Add "Rewrite the winners in a more contrarian voice" to stand out in a crowded feed.',
      'Append "Generate UGC-style script variants for TikTok/Reels" for short-form video.',
    ],
    pitfalls:
      'Avoid making unverifiable claims or fake scarcity; ad copy must stay truthful to avoid policy strikes and trust damage. Test before scaling — the first "best" version is rarely the winner.',
  },

  'drip-email-campaign-architect': {
    whenToUse:
      'Use this when new subscribers land in your list but nothing nurtures them toward a purchase, and you need a complete automated sequence rather than one-off blasts.',
    howToUse: [
      'Describe your product, audience, the trigger (lead magnet) and your brand tone in plain language.',
      'Answer the clarifying questions if audience/trigger/tone are vague; they drive personalization.',
      'Load the sequence into your ESP, mapping each email to a delay and a personalization token.',
    ],
    proTips: [
      'Keep email 1 trust-building and non-salesy; pitching immediately tanks open and click rates.',
      'Use the extra 5 subject lines and sign-offs the prompt generates for Email 1 to run a real A/B test.',
      'Space nurture emails 48-72 hours apart to avoid list fatigue and unsubscribes.',
    ],
    exampleUsage:
      'Product: online course; Trigger: free checklist; Cycle: 30 days; Tone: warm and conversational. You get a 5-email welcome series, a 2-week nurture rhythm, a conversion series ending in a breakup email, each with 3 subject lines, preview text, body and CTA.',
    variations: [
      'Add "Adapt the sequence for a B2B audience with a longer sales cycle."',
      'Append "Write only the welcome series so I can ship it this week."',
    ],
    pitfalls:
      'Personalization tokens only work if your ESP supports them and your data is clean. Over-automating with too-frequent emails burns the list; measure unsubscribes as closely as clicks.',
  },

  'landing-page-copy-generator': {
    whenToUse:
      'Use this when a page is getting traffic but not converting, or when launching a new offer and you need a full conversion-focused structure from hero to FAQ.',
    howToUse: [
      'Clarify the single conversion goal (signup, purchase, demo) and the target conversion rate.',
      'Pick the headline angle that matches your traffic temperature (direct for warm, problem-agitation for cold).',
      'Implement the benefits, social proof and objection-handling sections, then A/B test the headline first.',
    ],
    proTips: [
      'Write benefits, not features — each benefit should answer "what does the reader get out of it?"',
      'Reduce friction around the CTA ("no credit card", "takes 2 minutes") to lift clicks.',
      'Place social proof near the CTA, not only at the top, where it reassures at the decision point.',
    ],
    exampleUsage:
      'Offer: SaaS analytics tool; Goal: demo requests; Audience: ecommerce founders. You get 3 headline angles with recommendations, a clarifying subheading, hero copy, 3-5 benefit blocks, proof options, objection handling, CTAs, a post-CTA section and a 5-question FAQ.',
    variations: [
      'Add "Produce a short-form (800 word) version for paid-traffic landing."',
      'Append "Write 3 alternative hero headlines for a cold-audience variant."',
    ],
    pitfalls:
      'Only use social proof and metrics you can substantiate; fabricated testimonials or stats destroy trust and can breach ad/platform policies. Long copy is not always better — match length to traffic intent.',
  },

  'marketing-funnel-map-builder': {
    whenToUse:
      'Use this when marketing feels scattered — you are doing random activities without a connected journey from first touch to retention — and you need an architecture.',
    howToUse: [
      'State your current stage (awareness/consideration/conversion/retention) so the plan targets the real bottleneck.',
      'Map messaging and channels per stage, then identify the single stage with the worst drop-off.',
      'Work the quick-wins list first (welcome sequence and one case study usually move the needle fastest).',
    ],
    proTips: [
      'Apply UTM parameters to every link so you can attribute revenue to stages, not guess.',
      'Benchmark against the stated industry averages; a stage far below benchmark is your priority.',
      'Review monthly which stage is the bottleneck and reallocate effort there.',
    ],
    exampleUsage:
      'Product: B2B SaaS; Goal: $1M ARR year 1; Budget: modest; Cycle: 30 days. You get audience segments, a four-stage messaging framework with KPIs, a traffic-flow diagram, a month-by-month content roadmap, email sequences and conversion-rate targets.',
    variations: [
      'Add "Focus only on the conversion and retention stages; awareness is already handled."',
      'Append "Produce a version for a product-led-growth (free trial) motion."',
    ],
    pitfalls:
      'The benchmark conversion rates are illustrative, not guarantees — validate against your own funnel data. Avoid building an elaborate map you do not measure; untracked funnels cannot be improved.',
  },

  'bulk-instagram-quote-generator': {
    whenToUse:
      'Use this when you need a month of on-brand quote posts batched in one sitting, instead of writing a new quote every day under pressure.',
    howToUse: [
      'Specify your creator voice, theme, tone and a realistic batch size (20-50).',
      'Review the Top Picks shortlist and schedule those first while momentum is high.',
      'Drop the weekly 5-7 quote sets straight into your scheduler.',
    ],
    proTips: [
      'Ask for varied rhetorical styles (statement, question, contrast, direct address) so the batch does not feel templated.',
      'Explicitly ban the clichés of your niche; the prompt supports this and it raises originality.',
      'Keep one anchor hashtag consistent across posts and rotate the rest per weekly theme.',
    ],
    exampleUsage:
      'Creator: finance educator; Theme: wealth creation; Size: 30; Length: under 15 words; Tone: motivational. You get 30 numbered quote blocks with caption add-ons and hashtag clusters, grouped into weekly sets plus a 5-quote Top Picks list with reasoning.',
    variations: [
      'Add "Make the tone witty and contrarian instead of motivational."',
      'Append "Repurpose the Top Picks as Twitter/X threads."',
    ],
    pitfalls:
      'Bulk output needs a human edit pass — some quotes will land flat or repeat a pattern. Ensure quotes are original and not near-copies of widely known phrases you do not want to misattribute.',
  },

  'facebook-ad-data-analyzer': {
    whenToUse:
      'Use this when you have exported Meta Ads data and need clear scale-or-kill decisions per ad, rather than eyeballing a noisy spreadsheet.',
    howToUse: [
      'Export your ads data (CSV/XLSX) and upload it to an AI with code execution enabled.',
      'Set a minimum spend threshold so low-data ads are not judged on noise.',
      'Act on the Scale These 3 and Kill These lists, and review the misleading-data flags before reallocating budget.',
    ],
    proTips: [
      'Set the minimum-spend threshold high enough that verdicts are statistically meaningful.',
      'Watch for the "entertaining but not selling" flag — high video engagement with poor ROAS is a creative-message mismatch.',
      'Scale winners gradually (budget increases or duplication) rather than doubling spend at once.',
    ],
    exampleUsage:
      'Goal: profitable ROAS; Primary metric: ROAS; Min spend: $50. The model cleans the export, scores video engagement 1-10 relative to your account average, flags unreliable metrics, and returns a summary CSV plus Scale/Kill shortlists with next-step advice.',
    variations: [
      'Add "Optimize for lead volume at a target CPL instead of ROAS."',
      'Append "Group verdicts by campaign so I can pause whole underperformers."',
    ],
    pitfalls:
      'This prompt requires file upload and code execution (e.g. ChatGPT Code Interpreter or Claude with code execution); it will not work in a plain text chat. Never act on ads with spend below your threshold — the signal is too weak.',
  },

  'google-ads-search-terms-analyzer': {
    whenToUse:
      'Use this when your Google Ads spend is leaking into irrelevant queries and you need to find negative keywords and exact-match promotion candidates fast.',
    howToUse: [
      'Export the Search Terms report and upload it to an AI with code execution.',
      'Set a minimum-spend threshold and your account type so intent is judged correctly.',
      'Add the recommended negatives first (fastest savings), then promote proven terms to exact match.',
    ],
    proTips: [
      'Add negatives grouped by match type (broad/phrase/exact) so you do not over-block relevant queries.',
      'Promote only terms beating account average with enough volume; one or two clicks is not a signal.',
      'Review the intent clusters to decide which themes deserve new ad copy or landing pages.',
    ],
    exampleUsage:
      'Goal: profitable e-commerce ROAS; Metric: ROAS; Min spend: $20; Account: Shopping. The model aggregates duplicate terms, ranks wasted spend, returns a ready-to-paste negative list, exact-match candidates, intent clusters and an action CSV with a "Do This Today" shortlist.',
    variations: [
      'Add "Focus on lead-gen intent and a target CPL."',
      'Append "Separate mobile vs desktop search terms if the export includes device data."',
    ],
    pitfalls:
      'Requires file upload and code execution; it will not run in a text-only chat. Over-aggressive negative keywords can strangle relevant traffic — add them in reviewed batches, not all at once.',
  },

  'instagram-post-and-image-prompt-generator': {
    whenToUse:
      'Use this when you have one piece of source material (a transcript, blog post or topic) and want several distinct, ready-to-post visual concepts from it.',
    howToUse: [
      'Paste your source content or describe the topic, and set brand voice and visual style.',
      'Review the 3 angles to ensure they are genuinely different takeaways, not restatements.',
      'Copy each image prompt into MidJourney/DALL-E and pick the aspect ratio suggested per post.',
    ],
    proTips: [
      'Keep one anchor hashtag across all 3 posts for discoverability while varying the others.',
      'Match the visual style keyword to your existing feed so the grid stays cohesive.',
      'If your source is thin, ask for 3 differentiated angles rather than accepting generic restatements.',
    ],
    exampleUsage:
      'Source: a 5-minute video transcript on pricing psychology; Voice: bold and direct; Style: minimalist illustration. You get 3 post concepts, each with a caption (1 emoji, 3 hashtags), a distinct angle, a detailed image prompt and an aspect-ratio recommendation.',
    variations: [
      'Add "Make the 3 posts a cohesive carousel sequence instead of standalone posts."',
      'Append "Produce a Twitter/X text-only variant of each caption."',
    ],
    pitfalls:
      'Image prompts describe a visual but the AI image tool decides the result — regenerate and refine prompts that come back off-brand. Keep claims in captions truthful; visual flair should not carry misleading promises.',
  },

  'midjourney-logo-prompt-generator': {
    whenToUse:
      'Use this when you need real logo direction options — distinct styles, not five tweaks of one idea — before committing to a brand mark.',
    howToUse: [
      'Describe the brand, a core visual concept and the feeling it should convey.',
      'Generate the 5 prompts and run each in MidJourney to compare genuinely different directions.',
      'Pick the direction that stays legible at small sizes, then refine that single prompt further.',
    ],
    proTips: [
      'Always keep "on a white/plain background" so outputs are isolatable as real logos.',
      'Use --style raw and --ar 1:1 for cleaner, more literal logo results than MidJourney\'s default painterly look.',
      'Check the favicon note — a detailed emblem may fail at app-icon size; favor the flat or line-art direction for that.',
    ],
    exampleUsage:
      'Brand: luxury skincare; Concept: a leaf; Feeling: elegant, refined; Color: gold on white. You get 5 paste-ready prompts spanning line-art, emblem, abstract, hand-drawn and flat-icon styles, each with keywords, medium, color guidance and parameters, plus a favicon-suitability note.',
    variations: [
      'Add "Shift the color direction to black and gold for a premium feel."',
      'Append "Generate a monogram-only version using the brand initials."',
    ],
    pitfalls:
      'AI logo outputs are starting points, not trademark-ready artwork — they may resemble existing marks and are not automatically ownable. Commission or verify originality and clearance before commercial use or registration.',
  },

  'course-curriculum-designer': {
    whenToUse:
      'Use this when you have domain expertise but need to turn it into a structured, teachable course with modules, lessons and assessments.',
    howToUse: [
      'Define the target audience, prerequisites and the specific outcome learners should reach.',
      'Review the module breakdown and rebalance time so no single module is overloaded.',
      'Build the capstone project and rubric last, once the foundational modules are solid.',
    ],
    proTips: [
      'Write learning objectives with Bloom\'s Taxonomy verbs so assessments can actually measure them.',
      'Chunk lessons to 5-10 minutes of content each; long lessons hurt completion rates.',
      'Design the capstone first as a "backward design" anchor, then fill modules that lead to it.',
    ],
    exampleUsage:
      'Topic: introductory data analysis; Audience: career changers; Length: 6 weeks. You get Bloom\'s-based objectives, six modules each with lessons, activities, exercises and knowledge checks, plus a capstone project with milestones and a rubric.',
    variations: [
      'Add "Compress into a 2-week intensive bootcamp format."',
      'Append "Add a self-paced vs cohort-based delivery option for each module."',
    ],
    pitfalls:
      'The curriculum is a scaffold, not a finished course — you must supply real content, videos and assessments. Avoid modules that promise outcomes the lessons do not actually deliver.',
  },

  'educational-video-script': {
    whenToUse:
      'Use this when you need a camera-ready video script with hooks, visual cues and pacing, rather than ad-libbing in front of the camera.',
    howToUse: [
      'Set the lesson topic, audience, length and the single learning objective.',
      'Follow the hook-context-core-recap structure; keep the first 30 seconds tight.',
      'Use the visual/B-roll notes to plan your screen recordings and graphics before filming.',
    ],
    proTips: [
      'Open with a problem or statistic, not a long intro; viewers decide to stay in the first seconds.',
      'Break core content into 3-4 segments so each idea gets a clean beat.',
      'End with a concrete "your turn" action and a next-video pointer to boost watch-through.',
    ],
    exampleUsage:
      'Topic: writing better prompts; Audience: beginners; Length: 8 minutes; Format: screencast. You get a timed script — hook, context, four core segments with visual suggestions, mistakes, pro tip, and a recap with CTA — plus per-scene audio and B-roll notes.',
    variations: [
      'Add "Adapt the script for a 60-second vertical (Shorts/Reels) version."',
      'Append "Provide a teleprompter-ready plain-text version with no stage directions."',
    ],
    pitfalls:
      'Read the script aloud and time it; written length often overruns when spoken. Avoid packing too many ideas into one video — one objective per video keeps retention high.',
  },

  'video-script-generator': {
    whenToUse:
      'Use this for online course lessons specifically, when you want a production-ready script with chunked teaching, examples and creator notes.',
    howToUse: [
      'Provide the lesson topic, objective, audience, length and where it sits in the course.',
      'Work through the hook, context, three teaching chunks, mistakes and recap in order.',
      'Use the production notes (pacing, energy, assets, camera) to plan the recording session.',
    ],
    proTips: [
      'Use the built-in engagement hooks ("here\'s where most people get confused...") to reset attention mid-lesson.',
      'Keep each teaching chunk to one concept with an analogy, a walkthrough and a real example.',
      'Write the full word-for-word script (the prompt includes one) so filming is execution, not improvisation.',
    ],
    exampleUsage:
      'Topic: setting up a local dev environment; Objective: learners can install and run a project; Length: 6 minutes; Style: conversational. You get a hook, context linking to the previous lesson, three chunks (concept, walkthrough, example), common mistakes, recap, assignment and a next-lesson teaser.',
    variations: [
      'Add "Make the teaching style energetic and fast-paced for a Gen-Z audience."',
      'Append "List every on-screen asset I need to prepare before recording."',
    ],
    pitfalls:
      'Course context matters — a script that ignores prerequisites confuses learners. Match pacing notes to your actual delivery speed; an energetic script read slowly feels off.',
  },

  'quiz-question-generator': {
    whenToUse:
      'Use this when you want assessments that test real understanding (not memorization or trick questions) to reinforce a lesson and keep learners accountable.',
    howToUse: [
      'List the learning objectives and difficulty level so questions map to what you taught.',
      'Mix question types — multiple choice, short answer and scenario-based — to test different cognitive levels.',
      'Use the provided explanations and feedback so wrong answers teach, not just mark down.',
    ],
    proTips: [
      'Weight questions toward understanding and application, not just recall; that is where learning happens.',
      'Write distractors from real misconceptions, not obviously wrong throwaways.',
      'Allow 2-3 retakes with slight variations to reward mastery over memorization.',
    ],
    exampleUsage:
      'Lesson: supply and demand; Level: intermediate; Length: 10 minutes. You get a question mix by Bloom\'s level, multiple-choice items with per-distractor explanations, short-answer rubrics, a scenario question and a passing-score recommendation.',
    variations: [
      'Add "Make it a low-stakes knowledge check rather than a graded assessment."',
      'Append "Generate a second variant of each question for retakes."',
    ],
    pitfalls:
      'Avoid ambiguous questions where multiple answers could be correct, and never quiz on content you did not teach. Auto-grading short answers is unreliable — use the rubric for human review.',
  },

  'seo-strategy-blueprint': {
    whenToUse:
      'Use this when you need a coordinated SEO plan — keywords, content architecture, technical priorities and links — instead of chasing random articles.',
    howToUse: [
      'Provide your site, niche, real competitors and current traffic so the strategy is grounded.',
      'Start with the keyword clusters and pillar architecture before writing any content.',
      'Sequence technical fixes by impact (Core Web Vitals and indexability first).',
    ],
    proTips: [
      'Build pillar-and-cluster structure so topical authority compounds instead of scattering.',
      'Categorize every keyword by search intent; mismatched intent is the most common ranking failure.',
      'Track a small set of KPIs monthly rather than everything at once.',
    ],
    exampleUsage:
      'Website: a SaaS blog; Niche: HR software; Goal: organic demo requests. You get 5 pillar topics with head/body/long-tail clusters, a content-pillar architecture with internal linking, a prioritized technical audit, on-page frameworks and a link-building plan.',
    variations: [
      'Add "Focus the strategy on a single new product launch."',
      'Append "Produce a 90-day content calendar from the cluster map."',
    ],
    pitfalls:
      'Keyword volumes and difficulty the model estimates are directional, not measured — validate with real tools (Search Console, a keyword tool). Avoid building a strategy you cannot execute with your team size.',
  },

  'seo-optimized-blog-post': {
    whenToUse:
      'Use this when you need a search-optimized article that still reads well for humans, balancing ranking requirements with genuine usefulness.',
    howToUse: [
      'Pick one primary keyword and a clear search intent before generating.',
      'Use the outline to ensure the post answers the intent in the first section, not after filler.',
      'Edit for accuracy and voice; add real examples and internal links the model cannot know.',
    ],
    proTips: [
      'Place the primary keyword in the H1, first 100 words and one H2 — naturally, never stuffed.',
      'Write for skimmers with short paragraphs, lists and bolded key phrases.',
      'Add 2-3 internal links and 1-2 authoritative external sources to strengthen the page.',
    ],
    exampleUsage:
      'Keyword: "remote team onboarding"; Intent: informational; Audience: people managers; Length: 1200. You get meta title/description/slug, a hook-driven intro, five H2/H3 sections, keyword placement guidance and a conclusion with a CTA and discussion question.',
    variations: [
      'Add "Rewrite the intro to be more conversational and story-led."',
      'Append "Generate 3 alternative SEO titles under 60 characters."',
    ],
    pitfalls:
      'Never publish unedited AI output as expert content — verify facts and add firsthand insight, or the page risks being thin and unhelpful. Over-optimizing keyword density hurts both readers and rankings.',
  },

  'keyword-opportunity-finder': {
    whenToUse:
      'Use this when you want underexploited, high-intent keywords with realistic competition, rather than fighting for dominated head terms.',
    howToUse: [
      'Describe your niche, main topic, audience and the competitors you actually face.',
      'Work through the five awareness clusters (problem, solution, product, question, comparison).',
      'Prioritize the quick-win keywords you could realistically rank for within 30 days.',
    ],
    proTips: [
      'Target the 100-1000 monthly search sweet spot: enough demand, low enough competition.',
      'Match each keyword to a content type (post, comparison, FAQ) before you invest in writing.',
      'Favor comparison and "best X for Y" terms — they carry the highest purchase intent.',
    ],
    exampleUsage:
      'Niche: personal finance; Topic: budgeting apps; Audience: young professionals; Geo: US. You get keyword clusters with estimated volume, difficulty, intent, content opportunity, why-it-matters and traffic-quality notes, plus 2-3 quick wins.',
    variations: [
      'Add "Focus only on long-tail question keywords for a new domain with no authority."',
      'Append "Map each quick-win keyword to an existing page I can optimize instead."',
    ],
    pitfalls:
      'The model cannot pull live search volume or difficulty — these are estimates. Always verify with a keyword tool and Search Console before committing to a target, and beware keywords with volume but no buyer intent.',
  },

  'topic-cluster-mapper': {
    whenToUse:
      'Use this when your content is a collection of unrelated posts and you want to organize it into pillar-and-cluster architecture that builds topical authority.',
    howToUse: [
      'Choose one pillar topic and list what content you already have.',
      'Define 4-8 cluster articles, each owning a specific subtopic of the pillar.',
      'Implement the internal-linking blueprint so pillar and clusters reinforce each other.',
    ],
    proTips: [
      'Link every cluster article back to the pillar and to 1-2 sibling clusters with descriptive anchors.',
      'Keep each cluster focused on one keyword theme to avoid content cannibalization.',
      'Audit existing posts for cannibalization before publishing new ones.',
    ],
    exampleUsage:
      'Pillar: "email marketing"; Audience: small business owners; Goal: topical authority. You get a pillar-page spec, 4-8 cluster articles with keywords and word counts, an ASCII internal-linking blueprint, a gap analysis and a week-by-week roadmap.',
    variations: [
      'Add "Plan the cluster around a new pillar I have not covered yet."',
      'Append "Identify which existing posts to merge to fix cannibalization."',
    ],
    pitfalls:
      'A cluster map is only valuable if you actually build and interlink the content. Avoid sprawling clusters that compete with each other for the same keyword, and do not chase volume at the expense of relevance.',
  },

  'youtube-transcript-to-blog-post': {
    whenToUse:
      'Use this to repurpose a YouTube video (yours or one you have rights to) into an original SEO article plus a short-form script, multiplying one piece of content.',
    howToUse: [
      'Paste the transcript and let the model confirm it has read it before giving the next instruction.',
      'Set the target keyword, audience, reading level and word count for the article.',
      'Edit the output into a genuine article in your voice — do not publish a reformatted transcript.',
    ],
    proTips: [
      'Paste the transcript first and confirm the model has read it before requesting output.',
      'Set a single target keyword and reading level; the post ranks and reads better when both are specific.',
      'Rewrite the draft in your own structure and voice — a reformatted transcript adds no unique value.',
    ],
    exampleUsage:
      'Target keyword: "sourdough starter guide"; Audience: home bakers; Reading level: grade 6-8; Length: 800. Task 1 returns an original article with title, meta description, markdown body and internal-link suggestions; Task 2 returns a timestamped 60-second Shorts script with a 3-second hook.',
    variations: [
      'Add "Also extract 3 tweetable insights and a quote graphic caption from the transcript."',
      'Append "Repurpose the same transcript into a LinkedIn post."',
    ],
    pitfalls:
      'Only repurpose content you have the rights to use. The output needs a genuine editing pass for accuracy and voice, and keyword placement must stay natural — stuffing the target keyword hurts both readers and rankings.',
  },

  'restful-api-design-spec': {
    whenToUse:
      'Use this before writing backend code, when you need a production-grade API contract — endpoints, auth, errors and scaling — rather than discovering conventions mid-build.',
    howToUse: [
      'Define the service, core entities, auth model and expected scale so the design fits reality.',
      'Review the endpoint definitions for consistency (naming, pagination, idempotency) before implementing.',
      'Adopt the standard error format and caching strategy from day one; retrofitting them is painful.',
    ],
    proTips: [
      'Use noun-based, pluralized resource names and consistent versioning from the start.',
      'Specify idempotency for unsafe operations (POST/PUT/DELETE) to make retries safe.',
      'Generate the OpenAPI spec from the design so docs and client SDKs stay in sync.',
    ],
    exampleUsage:
      'Service: orders API; Domain: ecommerce; Entities: Order, OrderItem, Customer; Auth: OAuth2; Scale: high. You get design principles, per-endpoint request/response schemas with error examples, an auth/RBAC model, an error catalog, caching guidance and OpenAPI/SDK notes.',
    variations: [
      'Add "Produce an OpenAPI 3.1 YAML skeleton for these endpoints."',
      'Append "Design the webhook/event schema for order status changes."',
    ],
    pitfalls:
      'The spec is a starting point, not a finished contract — validate it against your framework\'s constraints. Over-engineering for hypothetical scale early can slow delivery; right-size for current needs.',
  },

  'automated-code-review': {
    whenToUse:
      'Use this when you want a second pair of eyes on code across security, performance and maintainability, especially before a merge or release.',
    howToUse: [
      'Specify the language, framework, file purpose and paste the code under review.',
      'Triage findings by priority (Critical/Major/Minor) and fix critical security issues first.',
      'Apply the suggested fixes, then re-run the review to confirm nothing regressed.',
    ],
    proTips: [
      'Never paste secrets, tokens or production data into the prompt; redact them first.',
      'Ask for line references and concrete fix examples so feedback is actionable, not vague.',
      'Pair this with your linter and tests — AI review complements, but does not replace, them.',
    ],
    exampleUsage:
      'Language: TypeScript; Framework: Express; Purpose: user auth route. The review checks SQL injection, XSS, auth checks, secrets handling and input validation, plus performance (N+1, caching) and maintainability, returning prioritized issues with fix code.',
    variations: [
      'Add "Focus only on security vulnerabilities for this diff."',
      'Append "Check adherence to our SOLID and naming conventions."',
    ],
    pitfalls:
      'AI reviews can miss context-specific bugs and produce false positives — verify every finding before acting. Do not treat the output as a substitute for human review, testing or a security audit.',
  },

  'saas-performance-optimization': {
    whenToUse:
      'Use this when your application is slow or scaling poorly and you need a structured audit across frontend, backend, database and infrastructure — not random tweaks.',
    howToUse: [
      'Describe the app type, stack, current issues, traffic patterns and infrastructure.',
      'Start with the quick wins (week 1) before tackling architecture changes.',
      'Measure before and after each change so you keep what actually helps.',
    ],
    proTips: [
      'Profile before optimizing; the bottleneck is rarely where you assume it is.',
      'Target Core Web Vitals on the frontend and query/index analysis on the database first.',
      'Add caching and connection pooling early — they are high-leverage, low-risk wins.',
    ],
    exampleUsage:
      'App: SaaS dashboard; Stack: Node + Postgres + React; Issues: slow load, spike latency; Traffic: spiky. You get a frontend plan (bundle splitting, image/font optimization, lazy loading), backend caching and queuing, DB indexing advice, scaling triggers and a phased roadmap.',
    variations: [
      'Add "Prioritize database query optimization above all else."',
      'Append "Produce a load-testing plan to validate the improvements."',
    ],
    pitfalls:
      'Optimizing without measurement wastes effort and can add complexity for no gain. Some recommended architecture changes (read replicas, queues) are only worth it at real scale — do not premature-optimize.',
  },

  'unit-test-suite-generator': {
    whenToUse:
      'Use this when you want a thorough test suite — happy path, edge cases and error handling — designed before or alongside the code (TDD-style).',
    howToUse: [
      'Describe the function or module, its language, test framework and expected input/output types.',
      'Review the generated edge and error cases; add any boundary conditions specific to your domain.',
      'Run the suite, then wire it into CI so every commit is tested.',
    ],
    proTips: [
      'Follow the arrange-act-assert pattern the prompt uses; it keeps tests readable and isolated.',
      'Mock external dependencies (APIs, databases) so unit tests stay fast and deterministic.',
      'Aim for 80%+ coverage, but prioritize critical paths and edge cases over chasing a number.',
      'Add a test for the most recent bug you fixed, and keep the suite in CI on every commit.',
    ],
    exampleUsage:
      'Function: parseAmount; Language: TypeScript; Framework: Jest; Inputs: string, number; Outputs: number. You get a test plan (happy path, edge, error, performance), an AAA-structured Jest suite, mock examples for a DB/API dependency and a coverage breakdown targeting 80%+.',
    variations: [
      'Add "Target pytest instead of Jest, with fixtures for parametrized cases."',
      'Append "Add property-based tests for the input validation logic."',
    ],
    pitfalls:
      'Brittle tests that break on harmless refactors waste time — test behavior, not implementation. Tests that depend on execution order or leave side effects will flake in CI; keep each test independent.',
  },

  'incident-response-postmortem': {
    whenToUse:
      'Use this after a production incident is resolved, to turn messy notes, logs, or chat transcripts into a clear, blameless postmortem with owned action items. Ideal for SREs, on-call leads, and engineering teams running incident reviews.',
    howToUse: [
      'Paste the raw incident notes, alert logs, or the response chat transcript into the incident-notes field — completeness matters more than polish.',
      'Fill in the service, time window, and team context; leave severity blank if unknown and let the prompt assess it.',
      'Review the generated action items and assign real owners and dates before the review meeting.',
    ],
    proTips: [
      'Include detection details — the prompt flags observability gaps when a human noticed before monitoring did.',
      'Ask for the "where we got lucky" list; it surfaces fragile dependencies that should become real mechanisms.',
      'Run the blameless-language check on the final draft so the postmortem improves systems instead of assigning personal blame.',
    ],
    exampleUsage:
      'Service: checkout API; window: 14:05–14:48 UTC; severity: unknown. The prompt returns a SEV assessment, a 3-line summary, measured impact, a timestamped timeline, systemic root causes via 5 Whys, detection analysis, three reflective lists, and a SMART action-item table.',
    variations: [
      'Add "Produce a one-paragraph executive summary for leadership separately from the technical postmortem."',
      'Append "Compare this incident to our last SEV2 and note whether the same root-cause pattern recurs."',
    ],
    pitfalls:
      'The postmortem is only as good as the notes you feed it — vague inputs yield vague timelines. Keep the analysis systemic; never let it drift into naming individuals, and verify every action item is actually owned and verifiable.',
  },

  'technical-documentation-generator': {
    whenToUse:
      'Use this when you need a README, API doc, onboarding guide, or runbook written from real code context — especially when docs tend to drift from what the code actually does.',
    howToUse: [
      'Paste the relevant code, package.json, config, or a project description into the context field.',
      'Specify the doc type, audience, and tone so the output matches your readers.',
      'Review the "Assumptions / Open Questions" section and resolve anything the model flagged before publishing.',
    ],
    proTips: [
      'Give it more context than you think you need — the prompt only documents what the context proves, so richer input means fewer TODOs.',
      'Ask for runnable examples explicitly; the prompt is example-driven but benefits from naming the exact commands you want shown.',
      'Use it to audit existing docs by pasting the current README and asking what claims the code does not support.',
    ],
    exampleUsage:
      'Context: a Node CLI repo with package.json and src/. Doc type: README.md; audience: new contributors. You get a what-it-is intro, prerequisites, copy-pasteable install steps, a quick-start example, config notes, and troubleshooting — with unsupported claims removed and assumptions listed.',
    variations: [
      'Add "Generate an internal onboarding runbook for a new engineer joining this repo."',
      'Append "Produce a short changelog entry summarizing recent changes from the provided git log."',
    ],
    pitfalls:
      'Documentation quality is bounded by context quality — thin input produces thin, TODO-heavy docs. Always verify the examples actually run, and never publish invented features the code does not support.',
  },

  'database-schema-designer': {
    whenToUse:
      'Use this before writing backend code, when you need a normalized, production-ready schema with explicit relationships, constraints, indexing rationale, and safe migration notes.',
    howToUse: [
      'Describe the application domain, core entities, and the database engine you are using.',
      'State your expected scale and access patterns — indexing advice depends entirely on how the data is queried.',
      'Review the open-questions section and resolve ambiguities (multi-tenancy, soft vs hard delete) before implementing.',
    ],
    proTips: [
      'Give real query patterns; the prompt tailors composite-index column order to your actual WHERE/JOIN/ORDER BY usage.',
      'Name the engine explicitly — type and indexing choices (e.g., DECIMAL for money, timestamptz, FK indexing) differ by database.',
      'Use the migration notes to plan additive, low-downtime changes before your tables grow large.',
    ],
    exampleUsage:
      'Application: multi-tenant freelance marketplace; entities: Users, Projects, Proposals, Invoices; engine: PostgreSQL; scale: read-heavy, ~1M users. You get an ER overview, table definitions with constraints, a normalization analysis, an indexing strategy, integrity rules, and evolution notes.',
    variations: [
      'Add "Output the schema as migration SQL for the specified engine."',
      'Append "Identify which queries would benefit from a materialized view or caching layer."',
    ],
    pitfalls:
      'Avoid speculative indexes — every index taxes writes, and the prompt warns against pre-creating them without evidence. Schema decisions are expensive to reverse later, so confirm the open questions (tenancy model, delete strategy) before committing.',
  },

  'lesson-plan-designer': {
    whenToUse:
      'Use this when you need a complete, classroom-ready lesson plan with measurable objectives, aligned assessment, and timed activities — built on backward design rather than activity-first planning.',
    howToUse: [
      'Specify the subject, topic, learner audience, and lesson length so the plan fits your context.',
      'Note prerequisite knowledge so the hook and activities start from the right place.',
      'Adapt the success criteria and differentiation suggestions to your actual class before teaching.',
    ],
    proTips: [
      'Lean on the ABCD objective format — observable verbs and degree criteria make the objectives genuinely measurable.',
      'Use the performance task to check application, not recall; pair it with a quick formative check mid-lesson.',
      'Fill in the differentiation section for your specific learners (mixed levels, ELL, advanced) rather than skipping it.',
    ],
    exampleUsage:
      'Subject: introductory statistics; topic: categorical vs quantitative variables; audience: grade 9; length: 50 minutes. You get measurable objectives, an enduring understanding, a performance task, a formative exit check, and a timed learning sequence another teacher could follow.',
    variations: [
      'Add "Adapt this lesson for a fully online, self-paced format."',
      'Append "Generate a one-page parent/guardian summary of what students will learn."',
    ],
    pitfalls:
      'Beware objectives that use unobservable verbs like "understand" — the prompt deliberately forbids them, so keep them that way. A plan is a scaffold: adjust timing and materials to your real class rather than following it rigidly.',
  },
  'competitor-ad-intelligence-research': {
    whenToUse:
      'Use this when you need to systematically analyze competitor advertising strategies to uncover winning hooks, targeting patterns, and strategic opportunities. Ideal for marketing strategy planning, competitive positioning, and identifying market gaps before launching campaigns.',
    howToUse: [
      'Identify 3-5 direct competitors and gather their public ad data from Meta Ad Library, Google Ads Transparency Center, TikTok Creative Center, and LinkedIn Ad Library.',
      'Paste competitor ad copies, headlines, and CTAs into the prompt variables, then configure the timeframe (90 days typically works well) and the platforms relevant to your audience.',
      'Run the prompt to get pattern analysis, detected targeting strategies, and a prioritized list of actionable strategic opportunities.',
    ],
    proTips: [
      'Focus on ads that have run for extended periods — longevity often indicates profitability.',
      'Look for patterns across multiple competitors, not just one-off successful ads.',
      'Document findings in a competitive intelligence repository for quarterly reviews.',
      'Balance competitive analysis with your own first-party performance data.',
      'Set time limits for research to avoid analysis paralysis — 80% confidence is enough to start testing.',
    ],
    exampleUsage:
      'B2B SaaS company analyzing 3 project management competitors. Variables: YOUR_BUSINESS="project management software for remote teams", COMPETITOR_NAMES="Competitor A, B, C", TIMEFRAME="last 90 days", PLATFORMS="Meta, Google Ads, LinkedIn". Output reveals competitor A dominates Meta with "async collaboration" angle, competitor B uses productivity stats on LinkedIn, competitor C has minimal paid presence. Strategic opportunities: own "hybrid team" angle, increase LinkedIn spend (underutilized by competitors), test stat-driven headlines.',
    variations: [
      'Add "Focus specifically on seasonal campaign timing and promotional calendars."',
      'Append "Generate counter-positioning ad copy based on identified competitor weaknesses."',
      'Modify to analyze only organic social content instead of paid ads.',
      'Add "Include budget allocation hypothesis with estimated spend ranges."',
    ],
    pitfalls:
      'Never attempt to access private competitor data or engage in industrial espionage. High ad volume doesn\'t guarantee success — competitors might be burning money. Don\'t copy competitor ads directly; use their successful angles as inspiration for unique execution. Always validate insights with your own market testing rather than assuming competitor patterns will work identically for your brand.',
  },
  'brand-voice-tone-guide-generator': {
    whenToUse:
      'Use this when you need to create comprehensive brand voice documentation that ensures consistent communication across all marketing channels. Perfect for teams with multiple content creators, freelancers, or when onboarding new team members who need to understand your brand\'s communication style.',
    howToUse: [
      'Gather your brand inputs: company name, industry, target audience, known personality traits, and 2-3 existing copy samples (website, social posts, emails).',
      'Paste these into the prompt variables so the AI generates a complete voice guide — voice foundation, tone matrix by context, language guidelines, before/after examples, and an implementation toolkit.',
      'Review and refine the output to ensure it authentically represents your brand before distributing it to your team.',
    ],
    proTips: [
      'Create a 1-page quick reference card from the full guide for daily use.',
      'Build voice validation into content workflows with checklist questions.',
      'Include the voice guide in AI content generation system prompts for consistency.',
      'Schedule quarterly voice audits to ensure continued alignment.',
      'Train new team members with the guide on day 1, review examples in week 1.',
    ],
    exampleUsage:
      'Sustainable skincare brand "PureLeaf Botanicals" targeting environmentally-conscious women 25-45. Variables: BRAND_NAME="PureLeaf Botanicals", INDUSTRY="organic skincare", AUDIENCE="eco-conscious women", PERSONALITY_TRAITS="natural, knowledgeable, warm, trustworthy". Output creates voice foundation (Grounded, Educational, Warm, Transparent), tone matrix for Instagram/LinkedIn/email, language guidelines (USE: "nourish", "balance"; AVOID: "miracle", "anti-aging"), and before/after transformation examples showing generic copy becoming on-brand.',
    variations: [
      'Add "Generate platform-specific voice calibration guides for TikTok and YouTube."',
      'Append "Create a voice consistency scoring rubric for content reviews."',
      'Modify to focus only on email marketing voice guidelines.',
      'Add "Include voice evolution guidelines for brand repositioning scenarios."',
    ],
    pitfalls:
      'Avoid creating guides that are too abstract ("innovative and customer-centric" gives no actionable guidance) or too rigid (micromanaging every word choice kills authenticity). Don\'t ignore platform differences — Instagram tone shouldn\'t be forced into LinkedIn posts. Ensure the guide actually gets used by creating quick reference cards and building validation into workflows. Schedule regular audits because brands and audiences evolve.',
  },
  'content-refresh-decay-detector': {
    whenToUse:
      'Use this when your existing content is losing rankings and traffic over time, or when you suspect articles are becoming outdated. Perfect for content audits, recovery campaigns, and establishing systematic content maintenance processes.',
    howToUse: [
      'Identify your content inventory and gather performance data from Google Analytics and Search Console, focusing on articles published more than 6 months ago.',
      'Input your website details, niche, and traffic goals into the prompt variables.',
      'Run the prompt to get decay signal analysis, prioritized refresh candidates, and a systematic update roadmap with specific actions for each article.',
    ],
    proTips: [
      'Start with critical decay articles (traffic down >40%) for fastest ROI.',
      'Document what changes you make so you can measure what worked.',
      'Not all decay requires a full rewrite — sometimes updating stats and examples recovers rankings.',
      'Set up monthly monitoring to catch decay early before it becomes critical.',
      'Focus refresh efforts on high-revenue articles first, not just high-traffic ones.',
    ],
    exampleUsage:
      'A tech blog with 50+ articles notices 15 articles losing 20-40% traffic over 6 months. Using the prompt with WEBSITE="techblog.com", NICHE="software development", AGE_RANGE="6 months", CURRENT_TRAFFIC="50k monthly", TRAFFFIC_GOAL="recover 25% lost traffic". Output identifies 5 critical decay articles, prioritizes them by revenue impact, provides specific update actions (update stats, add new sections, improve metadata), and creates a 90-day execution plan.',
    variations: [
      'Add "Focus specifically on seasonal content and holiday-related articles."',
      'Append "Generate before/after content comparisons for portfolio building."',
      'Modify to analyze only competitor content gaps instead of your own decay.',
      'Add "Include content consolidation recommendations for overlapping articles."',
    ],
    pitfalls:
      'Don\'t refresh every article equally — prioritize by business impact, not just traffic loss. Avoid major rewrites without first testing small updates (stats, examples, metadata). Don\'t ignore the prevention strategy — ongoing monitoring prevents future decay. Be careful not to keyword-stuff during updates; maintain natural readability.',
  },
  'local-seo-google-business-optimizer': {
    whenToUse:
      'Use this when you have a local business that needs to dominate local search results and Google Maps. Ideal for businesses with physical locations, service-area businesses, or anyone targeting local customers in specific geographic areas.',
    howToUse: [
      'Gather your business information: name, type, primary location, service area, website, and current Google Business Profile status.',
      'Input these into the prompt variables.',
      'Run the prompt to get a comprehensive optimization plan including GBP optimization, a citation building strategy, local landing page templates, keyword research, and a 90-day action plan.',
    ],
    proTips: [
      'NAP consistency is critical — even small inconsistencies hurt rankings. Verify everywhere.',
      'Reviews are your most powerful local ranking factor — aim for 5-10 new reviews monthly.',
      'Add photos weekly to your Google Business Profile — fresh content signals activity.',
      'Focus on your primary service area first, then expand to secondary areas.',
      'Local SEO takes 60-90 days for significant results — be patient and consistent.',
    ],
    exampleUsage:
      'A dental clinic in Austin, TX wants to rank for "dental implants Austin". Using the prompt with BUSINESS_NAME="Austin Dental Center", BUSINESS_TYPE="dental clinic", PRIMARY_LOCATION="Austin, TX", SERVICE_AREA="Austin, Round Rock, Cedar Park". Output creates GBP optimization checklist, builds Tier 1-3 citation strategy, provides local landing page template for "dental-implants-austin", identifies 15 local keywords, and creates 90-day action plan with weekly tasks.',
    variations: [
      'Add "Focus specifically on multi-location businesses with different service areas."',
      'Append "Generate local link building outreach email templates."',
      'Modify to prioritize review management and response strategies.',
      'Add "Include local social media integration strategy."',
    ],
    pitfalls:
      'Never use fake addresses or virtual offices — Google will suspend your profile. Don\'t incentivize reviews with discounts or rewards (violates Google guidelines). Avoid keyword stuffing in your business description. Don\'t ignore negative reviews — respond professionally and take conversations offline. Be consistent with NAP across all platforms.',
  },
  'student-persona-learning-journey': {
    whenToUse:
      'Use this when designing a new course or improving an existing one to better understand and serve your students. Perfect for course creators who want to reduce drop-off rates, increase engagement, and create more student-centered learning experiences.',
    howToUse: [
      'Define your course topic, level, length, price point, and primary goal, then input these into the prompt variables.',
      'Run the prompt to get 3-4 detailed student personas with demographics, goals, pain points, and learning preferences.',
      'Use the output to map each persona\'s complete learning journey across 6 stages (awareness, consideration, enrollment, learning, completion, advocacy) with specific touchpoints and metrics.',
    ],
    proTips: [
      'Base personas on real student research — surveys, interviews, and analytics beat assumptions.',
      'Learning journeys are not linear — students move back and forth between stages.',
      'Drop-off is normal — focus on reducing it, not eliminating it completely.',
      'Different personas need different journeys — don\'t force one-size-fits-all.',
      'Track metrics at each journey stage to identify where students struggle most.',
    ],
    exampleUsage:
      'A business course creator targeting busy professionals wants to improve completion rates. Using the prompt with TOPIC="digital marketing for small business", LEVEL="beginner", LENGTH="6 weeks", PRICE="$199", PRIMARY_GOAL="launch profitable marketing campaign". Output creates 3 personas (Time-Crunched Professional, Career Switcher, Side Hustler), maps their 6-stage journeys with specific touchpoints, identifies 3 critical drop-off points with prevention strategies, and provides persona-specific customization recommendations.',
    variations: [
      'Add "Focus specifically on cohort-based courses with scheduled live sessions."',
      'Append "Generate email sequence templates for each journey stage."',
      'Modify to prioritize mobile-first learning experiences.',
      'Add "Include accessibility considerations for diverse learning needs."',
    ],
    pitfalls:
      'Don\'t create personas based on assumptions — validate with real student feedback. Avoid mapping idealized journeys that don\'t match real behavior. Don\'t ignore the drop-off analysis — this is where most students leave. Be careful not to over-customize to the point of creating multiple course versions. Remember that personas evolve as your course and audience mature.',
  },
  'course-sales-page-launch-strategy': {
    whenToUse:
      'Use this when you need to create a complete course sales page and launch strategy from scratch, or when revamping an existing course launch. Perfect for course creators who want to maximize conversions and revenue from their launches.',
    howToUse: [
      'Gather your course details: name, topic, description, target audience, price, length, and launch type.',
      'Input your existing email list size and audience relationship (cold, warm, hot) into the prompt variables.',
      'Run the prompt to get complete sales page copy with all sections, a 12-email launch sequence, a detailed timeline and checklist, a scarcity strategy, and a metrics framework.',
    ],
    proTips: [
      'Focus on transformation and outcomes, not just course features and content.',
      'Social proof is critical — collect testimonials before launch if possible.',
      'Test your sales page and checkout flow before launch day — broken links kill conversions.',
      'Launch is a process, not a single day — build anticipation over 2-4 weeks.',
      'Always over-deliver to students — refunds and bad reviews cost more than they\'re worth.',
    ],
    exampleUsage:
      'A fitness coach launching a 12-week home workout program. Using the prompt with COURSE_NAME="Home Fitness Revolution", TOPIC="bodyweight training", AUDIENCE="busy parents", PRICE="$297", LENGTH="12 weeks", LAUNCH_TYPE="open/close cart", LIST_SIZE="5,000", RELATIONSHIP="warm". Output creates complete sales page with problem-agitation-solution structure, 12-email launch sequence (5 pre-launch, 5 launch, 2 post-launch), 4-week timeline with daily tasks, ethical scarcity strategy (cart closes in 7 days), and metrics framework targeting 3% conversion rate.',
    variations: [
      'Add "Focus specifically on webinar launch strategy with live presentation."',
      'Append "Generate social media content calendar for launch promotion."',
      'Modify to prioritize evergreen launch with automated evergreen sequences.',
      'Add "Include upsell and downsell strategy for cart abandonment recovery."',
    ],
    pitfalls:
      'Never use fake scarcity (countdown timers that reset, false "only 3 spots left") — it destroys trust. Don\'t focus only on features; always connect to transformations and outcomes. Avoid launching without testing your checkout flow. Don\'t ignore post-launch — onboarding and follow-up sequences determine refunds and reviews. Be honest about deadlines and honor them.',
  },
};
