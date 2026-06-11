# Product Requirements Document: Agentic Organic Growth OS

**Version:** 0.1 (Concept)
**Type:** Portfolio project — conceptual PRD
**Author:** Siddharth Jaiswal

---

## Problem Statement

Marketing and organic growth teams lack a unified system that connects AI visibility measurement to agentic content production, quality governance, and performance attribution. Signal detection, content strategy, production, review, and measurement happen in disconnected tools, creating slow feedback loops and invisible revenue connections.

---

## Goals

1. Give organic growth teams continuous, real-time visibility into their AI search presence and competitor citation gaps
2. Reduce content production cycle time from 6–8 weeks to 2–3 weeks through agentic workflow automation
3. Embed brand governance and factual verification into the production workflow rather than at the end
4. Make content-to-pipeline attribution measurable and board-reportable

---

## Non-Goals (V1)

- Building a CMS or publishing tool — the platform integrates with existing systems
- Replacing human strategists or content creators — agents assist, humans approve
- Supporting non-English language content in V1
- Providing paid media or social media management

---

## Personas

See `/docs/personas/` for full persona specs. Summary:

| Persona | Primary need | Success metric |
|---------|-------------|---------------|
| CMO / VP Marketing | Prove content ROI to board | Pipeline attribution from organic |
| Head of Organic Growth | Close AI visibility gaps faster than competitors | Brand citation share increase |
| Head of Content | Reduce brief-to-publish cycle | Content velocity (assets/week) |
| SEO / GEO Lead | Measure and improve AI answer presence | AI visibility score |
| Content Ops Manager | Reduce manual workflow coordination | Approval cycle time |
| Brand Governance Lead | Ensure brand voice and compliance pre-publish | Brand voice score / legal escalation rate |

---

## Jobs to Be Done

1. **When I check our organic performance, I want to see AI visibility alongside SEO metrics so I can understand our total search presence.**
2. **When I plan next quarter's content, I want the platform to show me which topics will have the highest impact on AI citation share so I invest in the right areas.**
3. **When I need to create a content brief, I want it generated in 15 minutes with evidence already sourced so my strategist can review instead of research.**
4. **When content goes to expert review, I want the expert to have context about brand voice and target keywords so their feedback is aligned.**
5. **When a draft is ready, I want it to pass automated brand and fact-check gates before a human sees it so review time is spent on judgment, not basic quality checks.**
6. **When a piece of content is published, I want to track its impact on rankings, AI visibility, and pipeline so I can prove organic ROI.**

---

## User Stories (Priority Order)

### P0 — Core Value
- As a Head of Organic Growth, I can view my brand's AI visibility score across ChatGPT, Gemini, Perplexity, Claude, and Google AI Overviews so I understand where I'm present and where I'm absent.
- As a Content Strategist, I can generate a content brief from an opportunity with one click so I spend time reviewing and editing, not researching.
- As a Head of Content, I can see all active content in a single workflow view so I know what's in progress and what is blocked.

### P1 — High Value
- As a CMO, I can view a weekly executive summary of organic growth performance, AI visibility changes, and content velocity so I can stay informed without needing to log into the platform.
- As a Brand Governance Lead, I can review automated brand voice, citation, and fact-check scores before approving content so I can approve faster with confidence.
- As a Content Ops Manager, I can see agent activity, approval queues, and blockers in one dashboard so I can manage the workflow without status meetings.

### P2 — Valuable
- As an Expert Contributor, I can see a brief, brand guidelines, and expected format before I start reviewing so my contribution is focused and efficient.
- As an SEO/GEO Lead, I can set up query clusters and track prompt-level AI visibility changes over time so I can detect shifts before they impact traffic.
- As a CMO, I can generate a growth sprint plan showing prioritized opportunities, owners, and success metrics so I can align the team in a weekly review.

---

## Functional Requirements

### Intelligence Layer
- **FR-01:** Display AI answer presence rate by query cluster across ≥5 AI platforms
- **FR-02:** Track brand citation share vs. top 3 competitors per query cluster
- **FR-03:** Identify source authority gaps (which sources are being cited instead of ours)
- **FR-04:** Generate query cluster configurations via natural language input
- **FR-05:** Surface trending topic opportunities from external signal feeds

### Agentic Workflow Layer
- **FR-06:** Generate content briefs from approved opportunities with evidence retrieval
- **FR-07:** Match expert contributors to briefs based on domain, availability, and quality history
- **FR-08:** Support parallel agent execution (Brand Governance + Fact-Check run concurrently)
- **FR-09:** Maintain human approval gates at Brief, Draft, Governance, and Publish stages
- **FR-10:** Support workflow stage overrides with required reason logging

### Governance Layer
- **FR-11:** Score every content draft against brand voice guidelines (0–100)
- **FR-12:** Validate every factual claim against approved source index
- **FR-13:** Flag high-risk content for legal review before proceeding
- **FR-14:** Generate audit trail for every governance decision

### Attribution Layer
- **FR-15:** Track content asset performance: organic clicks, rankings, AI visibility score
- **FR-16:** Attribute pipeline contribution to content using multi-touch model
- **FR-17:** Detect content decay (performance degradation over time)
- **FR-18:** Trigger content refresh workflow when decay threshold is met

---

## Non-Functional Requirements

- **Latency:** Brief generation should complete in <60 seconds; governance review in <90 seconds
- **Reliability:** Core intelligence dashboard should be available 99.5% of the time
- **Data freshness:** AI visibility data refreshed at least every 24 hours per query cluster
- **Audit immutability:** Audit log records cannot be modified or deleted
- **Access control:** Role-based permissions; content in governance review is not visible to external users
- **API compliance:** AI platform sampling must comply with each platform's ToS

---

## Integration Requirements

| Integration | Priority | Type |
|------------|---------|------|
| Google Search Console | P0 | Read (SEO data) |
| CMS (WordPress, Webflow, etc.) | P0 | Read/Write (content publishing) |
| CRM (Salesforce, HubSpot) | P1 | Read (pipeline attribution) |
| Slack | P1 | Write (notifications) |
| Google Analytics / GA4 | P1 | Read (traffic attribution) |
| Semrush / Ahrefs | P2 | Read (keyword data enrichment) |
| Expert network (email or external platform) | P2 | Write (brief delivery) |

---

## UX Requirements

- Navigation: persistent side nav with active state
- Primary action: always visible "Ask GrowthOS" command bar
- Workflow state: all content must show current stage and next action clearly
- Mobile: dashboard read-only on mobile; workflow actions desktop-only
- Governance: governance scores displayed with explanation, not just number
- Agent activity: real-time feed of agent actions visible to workspace admin

---

## Agent Requirements

- Each agent has a defined scope, defined inputs, and defined output schema
- Each agent records its confidence score with every output
- No agent can perform an external action (publish, send, update CRM) without an explicit human approval record
- Agents can be paused, rate-limited, or disabled per workspace
- Agent versions are tracked; rollback to previous version must be supported

---

## Success Metrics

**Activation:** 60% of new teams complete their first query cluster setup within 7 days

**Core value:** Teams that use the AI visibility dashboard at least 2x/week show 3x higher retention than teams that don't

**Production acceleration:** Median brief-to-approval cycle time <10 business days (vs. industry baseline ~25 days)

**Governance trust:** Human acceptance rate of governance-reviewed content >75%

**Attribution:** Teams that connect CRM show >20% content-influenced pipeline identified within 90 days

---

## MVP Scope

**In scope for V1:**
- AI search visibility dashboard (5 platforms)
- Query cluster management
- Opportunity scoring and backlog
- Content brief generation (with human approval)
- Content workflow management (Kanban)
- Governance review (Brand voice + Citation check)
- Basic performance tracking (traffic, rankings)

**Deferred to V2:**
- Expert matching automation
- Content refresh agent
- Growth sprint planning
- Revenue attribution
- Executive command center with cross-team reporting

---

## Future Scope

- Autonomous content refresh (agent detects decay and submits updated draft for approval)
- Predictive opportunity scoring (ML model trained on what opportunities historically drove best outcomes)
- Multi-language content workflows (V3)
- Brand monitoring beyond content (social, PR, partnerships)
- Integration marketplace (third-party agent plugins)
