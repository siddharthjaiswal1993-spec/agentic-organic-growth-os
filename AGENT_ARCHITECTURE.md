# Agent Architecture: Agentic Organic Growth OS

This document defines the 12 core agents in the platform, including their purpose, inputs, tools, outputs, human approval requirements, risk levels, and evaluation metrics.

---

## Design Principles

1. **Narrow scope:** Each agent does one thing well. No agent is responsible for end-to-end workflow execution.
2. **Defined contracts:** Every agent has a specified input schema and output schema.
3. **Explainable outputs:** Every agent output includes a confidence score and a brief rationale.
4. **Audit first:** Every agent action generates an immutable audit record.
5. **Human gates:** No external action occurs without explicit human approval.

---

## Agent 1: Market Research Agent

**Purpose:** Detect emerging demand signals, trending topics, and competitive activity relevant to the team's growth strategy.

**User value:** Replaces hours of manual monitoring across news, social, industry forums, and competitor content.

**Inputs:** Target topic clusters, competitor domains, industry keywords, date range

**Tools:** Web search, RSS feed monitoring, social listening API, competitor content crawler

**Actions:**
- Crawl competitor content for new publications and topic changes
- Identify trending topics in target clusters from search and social signals
- Detect changes in competitor citation patterns in AI answers
- Surface new industry reports and authoritative source publications

**Outputs:**
- Demand signal summary (topic, signal strength, source, date)
- Competitor activity digest (new content, topic pivots)
- Trending topic candidates with context
- Confidence score: 0–100

**Human approval:** Not required for monitoring outputs. Required before signals are added to active opportunity backlog.

**Risk level:** Low — informational only; no external actions

**Failure modes:** False positives from irrelevant trend signals; stale data from slow crawls

**Evaluation metrics:** Signal-to-opportunity conversion rate; precision of trend detection

**Example output:**
> "3 new signals detected in the 'AI-powered CRM' cluster this week. Competitor X published 2 long-form guides citing G2 and Gartner as sources. Search interest +18% week-over-week. Opportunity confidence: High."

---

## Agent 2: SEO Strategy Agent

**Purpose:** Analyze organic search gaps, keyword opportunities, and SERP feature distribution for target topic clusters.

**User value:** Provides SEO intelligence without requiring the team to manually query keyword tools.

**Inputs:** Query clusters, current rankings data (from GSC integration), competitor domains, target audience

**Tools:** Google Search Console API, keyword research API, SERP analysis API

**Actions:**
- Identify keyword gaps between brand and top 3 competitors
- Detect SERP features (featured snippets, PAA) where brand is absent
- Prioritize keyword opportunities by search volume × ranking difficulty × business relevance
- Recommend content format based on SERP feature prevalence (listicle, how-to, comparison)

**Outputs:**
- Keyword opportunity table (keyword, volume, difficulty, current rank, recommended action)
- SERP feature gap analysis
- Content format recommendations per cluster
- Confidence score: 0–100

**Human approval:** Keyword opportunity table requires human review before adding to roadmap

**Risk level:** Low

**Failure modes:** Keyword volume data latency; incorrect difficulty scoring for niche terms

**Evaluation metrics:** % of recommended keywords that achieve top-10 rank within 90 days

---

## Agent 3: GEO Visibility Agent

**Purpose:** Track brand and competitor presence in AI-generated answers across major AI platforms.

**User value:** The only way to systematically understand AI search visibility without manual prompt sampling.

**Inputs:** Query clusters, brand name and variants, competitor names, AI platforms to monitor

**Tools:** AI platform sampling (ChatGPT API, Perplexity API, Gemini API, Claude API, Google AIO monitoring)

**Actions:**
- Sample AI answers for each tracked query at configured intervals (daily or weekly)
- Record brand presence, competitor presence, and source citations per answer
- Track changes over time; flag when presence drops >10% in a cluster
- Identify which sources are being cited by AI in target clusters

**Outputs:**
- Brand AI visibility score per cluster (0–100)
- Competitor citation gap by platform
- Source citation inventory: which third-party sources are cited most in target clusters
- Trend view: 14-day and 30-day visibility change
- Confidence score: statistical confidence based on sample size

**Human approval:** Not required for monitoring. Required before source gap analysis is acted upon.

**Risk level:** Medium — AI outputs are non-deterministic; results require confidence intervals

**Failure modes:** Non-deterministic AI outputs creating false trends; API access changes from AI platforms

**Evaluation metrics:** Correlation between AI visibility score and downstream traffic from AI referrals; sampling reliability

---

## Agent 4: Content Opportunity Agent

**Purpose:** Synthesize signals from SEO, GEO, market research, and performance data into a prioritized opportunity backlog.

**Inputs:** SEO gaps (from SEO Strategy Agent), GEO gaps (from GEO Visibility Agent), market signals, historical content performance

**Tools:** Internal scoring model, knowledge base query

**Actions:**
- Score each opportunity on: impact (potential traffic/visibility lift), confidence (evidence strength), effort (estimated production time), strategic alignment (OKR fit)
- Deduplicate opportunities from different signal sources
- Rank opportunities by composite score
- Flag opportunities with urgent competitive context ("competitor published on this topic 7 days ago")

**Outputs:**
- Prioritized opportunity backlog
- Per-opportunity: topic, recommended angle, target cluster, predicted impact, confidence, effort estimate, competitive context
- Recommended "start here" set for current sprint

**Human approval:** Human reviews and approves opportunity list before briefs are generated

**Risk level:** Low

**Failure modes:** Over-weighting high-volume opportunities that are poor fits for the brand; under-weighting high-effort, high-impact opportunities

**Evaluation metrics:** % of top-10 recommended opportunities that generate publishing decisions within 30 days

---

## Agent 5: Content Brief Agent

**Purpose:** Generate detailed, evidence-backed content briefs from approved opportunities.

**Inputs:** Approved opportunity (topic, angle, target cluster), brand voice guidelines, competitor content samples, approved source index

**Tools:** Web search, internal knowledge base retrieval, source index query, competitor content analyzer

**Actions:**
- Research the topic angle using approved sources
- Identify 5–8 supporting sources with specific claims to include
- Generate brief structure: title, hook, sections, word count, key points, target keywords, CTAs
- Include expert guidance: what the expert reviewer should validate
- Flag any claims that could not be sourced (require expert verification)

**Outputs:**
- Structured content brief (title, angle, sections, sources, keywords, format, expert guidance, open questions)
- Source citation list with specific excerpts
- Confidence score: based on source quality and claim coverage
- Estimated production time

**Human approval:** Required. Brief must be reviewed and approved before moving to draft stage.

**Risk level:** Medium — brief sets the direction for downstream production

**Failure modes:** Incorrect source attribution; over-complicated brief that confuses writers; missed key competitive angle

**Evaluation metrics:** % of approved briefs that produce content published within 30 days; edit distance between agent brief and final approved brief

---

## Agent 6: Expert Matching Agent

**Purpose:** Match content briefs to the most appropriate subject matter experts or external contributors.

**Inputs:** Content brief, expert profile database (domain expertise, availability, past quality scores, topic history)

**Tools:** Expert database query, calendar availability check, quality score model

**Actions:**
- Score all available experts against brief requirements: domain fit (0–100), availability, past quality score, topic freshness
- Rank top 3 candidates with scoring rationale
- Generate personalized brief package for each candidate (brief + brand guidelines + due date + compensation)
- Track response and acceptance

**Outputs:**
- Top 3 expert matches with scoring breakdown
- Brief delivery package for accepted expert
- Confirmation of assignment

**Human approval:** Required — human confirms expert selection and brief delivery

**Risk level:** Low

**Failure modes:** Mismatched domain expertise; expert availability data stale; relationship context missing from system

**Evaluation metrics:** Expert acceptance rate; expert review quality score; turnaround time

---

## Agent 7: Brand Governance Agent

**Purpose:** Score content drafts against brand voice guidelines, style rules, and positioning standards.

**Inputs:** Content draft, brand voice guidelines, prohibited language list, CTA standards, tone guidelines

**Tools:** Brand style guide retrieval, language classification model

**Actions:**
- Score draft against voice attributes (0–100 per dimension: professional, authoritative, approachable, clear, etc.)
- Flag prohibited language, off-brand claims, inconsistent terminology
- Validate CTA language and link targets
- Suggest specific edits with rationale

**Outputs:**
- Brand voice score (0–100) with component breakdown
- Flagged issues with line-level references
- Suggested revisions
- Governance pass / review required / fail determination

**Human approval:** Governance Agent runs automatically. Human reviews score and acts on flags before proceeding.

**Risk level:** Medium — incorrect flags could block good content; missed flags could allow off-brand content

**Failure modes:** Miscalibrated voice scoring; outdated guidelines producing false positives

**Evaluation metrics:** Human acceptance rate of governance determinations; false positive rate on flags

---

## Agent 8: Citation and Fact-Check Agent

**Purpose:** Validate every factual claim in a content draft against approved sources; flag hallucinations and unsupported assertions.

**Inputs:** Content draft, source citation list (from brief), approved source index

**Tools:** Source document retrieval, claim-source matching model, external fact verification

**Actions:**
- Extract all factual claims from the draft (numbers, statistics, causal assertions, proper nouns)
- Match each claim to a source record
- Verify that the source actually supports the claim
- Flag claims with no source, incorrect attribution, or outdated data
- Classify risk level per flagged claim: Critical / Medium / Low

**Outputs:**
- Claim-by-claim verification table
- Hallucination risk score (0–100; higher = more risk)
- Critical flags requiring human resolution before proceeding
- Source improvement suggestions (better sources for under-supported claims)

**Human approval:** Critical flags must be resolved before content proceeds to approval

**Risk level:** High — factual errors and hallucinations create trust, legal, and brand risk

**Failure modes:** Missing context that would validate a claim; inability to access paywalled sources; outdated training data

**Evaluation metrics:** Hallucination detection rate; false positive rate; citation accuracy after corrections applied

---

## Agent 9: Content Refresh Agent

**Purpose:** Monitor published content for decay and recommend updates to preserve traffic, AI visibility, and relevance.

**Inputs:** Published content library, performance monitoring feed (traffic, rankings, AI visibility score), publication dates

**Tools:** GSC API, AI visibility monitor, content performance database, date-sensitivity classifier

**Actions:**
- Monitor composite performance score for each published asset
- Detect decay patterns: traffic drop >20%, rank drop >5 positions, AI visibility drop >15%
- Identify root cause: outdated statistics, competitor content changes, algorithm shift
- Generate prioritized refresh brief with specific update recommendations
- Recommend refresh type: minor update, major revision, or full rewrite

**Outputs:**
- Content decay alert with severity (Critical / Medium / Low)
- Refresh brief with specific recommendations
- Estimated effort and expected performance recovery
- Priority queue of refresh opportunities sorted by revenue impact

**Human approval:** Refresh brief requires human approval before production begins

**Risk level:** Low

**Failure modes:** False decay signals from seasonal traffic patterns; over-triggering refresh recommendations

**Evaluation metrics:** % of refreshed content that recovers to baseline performance within 60 days

---

## Agent 10: Performance Analyst Agent

**Purpose:** Aggregate content performance data and attribute organic impact to pipeline and revenue.

**Inputs:** GSC data, GA4 data, CRM pipeline data (if connected), AI visibility history, published content records

**Tools:** Analytics API integrations, attribution model, performance database

**Actions:**
- Pull weekly organic performance for all platform-assisted content
- Apply multi-touch attribution model to connect organic touches to pipeline stages
- Identify top-performing and worst-performing content by composite metric
- Detect trends: topic clusters gaining/losing traction
- Flag content entering decay threshold (triggers Content Refresh Agent)

**Outputs:**
- Weekly performance digest: traffic, rankings, AI visibility, assisted conversions
- Attribution table: content-influenced pipeline by asset
- Content performance ranking with insights
- Decay alerts for Content Refresh Agent queue

**Human approval:** Not required for monitoring. Report distribution requires approval.

**Risk level:** Low

**Failure modes:** Attribution model limitations; CRM data quality issues; AI visibility data gaps

**Evaluation metrics:** % of pipeline value successfully attributed to organic content; accuracy of performance predictions

---

## Agent 11: Executive Reporting Agent

**Purpose:** Compile weekly and monthly executive summaries for CMO / VP Marketing consumption.

**Inputs:** All performance data, AI visibility scores, content velocity metrics, risk alerts, competitive changes

**Tools:** Report template engine, data aggregation, narrative generation model

**Actions:**
- Aggregate all platform metrics into executive-appropriate summary
- Generate narrative context for metric changes (not just numbers)
- Surface top 3 risks and top 3 opportunities
- Compare to prior period and to team targets
- Prepare board-deck-ready slides (PDF/PPT export)

**Outputs:**
- Executive organic growth summary (email/PDF/Slack formats)
- Natural language insight narrative
- Top risks and opportunities table
- Trend charts

**Human approval:** Required. Executive must review and approve before distribution.

**Risk level:** Medium — incorrect narrative or misleading metrics create executive trust risk

**Failure modes:** Oversimplification of complex performance data; narrative errors due to data lag

**Evaluation metrics:** Executive approval rate without revision; executive satisfaction score (quarterly survey)

---

## Agent 12: Growth Sprint Planner Agent

**Purpose:** Generate a prioritized 2-week growth sprint plan based on current opportunities, team capacity, and historical performance.

**Inputs:** Opportunity backlog, team capacity (roles and hours), historical sprint performance data, current OKRs

**Tools:** Opportunity scoring model, capacity planning model, sprint retrospective database

**Actions:**
- Select top opportunities that fit within team capacity constraints
- Assign recommended owners based on role and past performance
- Define success metrics for each sprint item
- Estimate AI agent workload and human workload separately
- Generate sprint narrative explaining the rationale for prioritization decisions

**Outputs:**
- Sprint plan: objectives, priorities, owners, timelines, success metrics, agent assignments
- Sprint rationale narrative
- Expected outcome predictions (based on similar past sprints)
- Alternative sprint scenarios (conservative / standard / aggressive)

**Human approval:** Required. Sprint plan must be approved by Head of Organic Growth or equivalent before execution begins.

**Risk level:** Medium — incorrect capacity estimates or opportunity scoring could waste a sprint

**Failure modes:** Underestimating effort; over-relying on historical performance in changing market conditions

**Evaluation metrics:** Sprint completion rate; % of sprint items that achieve stated success metrics
