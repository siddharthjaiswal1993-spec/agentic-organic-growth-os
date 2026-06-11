# PRD: MVP — Agentic Organic Growth OS

**Document status:** Draft  
**Version:** 0.1  
**Scope:** MVP (Horizon 1 — Intelligence Layer)

---

## Problem Statement

Organic growth teams at B2B SaaS companies lack a unified system for measuring AI search visibility, prioritizing content opportunities, and producing high-quality expert-reviewed content efficiently. As a result:

- Teams don't know how their brand performs in AI-generated answers
- Content prioritization is based on intuition rather than opportunity scoring
- Expert-reviewed content takes 4–6 weeks to produce due to manual briefing and review coordination
- Attribution is unclear, making it hard to defend organic budget in executive reviews

---

## MVP Goal

Deliver a working product that enables a 5–15 person organic growth team to:
1. See their current AI search visibility score and trend
2. Get an AI-prioritized list of content opportunities
3. Produce a fully-briefed content piece with expert-matching suggestions in ≤48 hours (vs. 4–6 week baseline)
4. See performance attribution for published content

---

## MVP Scope

### In Scope

**Module 1: AI Visibility Dashboard**
- Connect to Perplexity and ChatGPT search APIs
- Ingest team-defined query set (up to 100 queries)
- Daily visibility scan — track citation presence per query
- Organic Growth Score widget (composite metric)
- Competitor comparison (up to 3 competitors)
- Visibility trend chart (90 days)
- Alerts: visibility drop >10% in any query cluster

**Module 2: Content Opportunity Intelligence**
- Market Research Agent: surfaces trending topics in the team's target domain
- SEO + GEO scoring: each opportunity scored for traditional SEO value AND AI citation potential
- Prioritized opportunity queue (top 20)
- Opportunity details: search volume, GEO gap, competitor coverage, suggested angle
- One-click: "Create Content Brief" from opportunity

**Module 3: Content Brief Generation**
- Content Brief Agent: generates full brief from opportunity
  - Target audience, key questions, recommended structure
  - Source recommendations (up to 10 cited sources)
  - Expert attribution recommendations (suggested expert profile to recruit)
  - Target GEO elements (stats to include, schema to use)
- Human review: brief editable before expert handoff
- Brief approval by Head of Content required before brief sent to expert

**Module 4: Expert Matching (Basic)**
- Expert profile database (internal team experts + approved external contributors)
- Matching: suggest 2–3 experts per brief based on topic alignment
- Brief delivery package: auto-assembled PDF brief sent to expert
- Status tracking: brief sent → review in progress → expert review complete
- Automated reminders at 48h / 24h overdue thresholds

**Module 5: Performance Dashboard**
- Published content inventory
- Per-piece metrics: organic sessions, ranking, AI citation presence
- Platform-assisted vs. organic content performance comparison
- Weekly digest email

### Out of Scope for MVP
- Full governance workflow (Horizon 2)
- Content generation (AI writes the piece) — MVP generates briefs, not final content
- CRM attribution integration (Horizon 2)
- Executive Reporting Agent (Horizon 2)
- Growth Sprint Planning (Horizon 2)

---

## User Stories

| Role | Story | Priority |
|------|-------|---------|
| Head of Content | I want to see our AI visibility score and how it's trending so I can prioritize where to invest | P0 |
| Head of Content | I want to see a prioritized list of content opportunities so I can plan the next sprint | P0 |
| SEO/GEO Lead | I want to see per-query citation status so I can identify specific gaps | P0 |
| Content Strategist | I want a fully-briefed content brief generated in <1 hour so I can focus on strategic decisions | P0 |
| Content Strategist | I want expert recommendations per brief so I don't have to search my network manually | P1 |
| Head of Content | I want to see which published pieces are driving traffic and citations so I can attribute ROI | P1 |
| Content Ops | I want to track brief status across all in-progress pieces so nothing falls through the cracks | P1 |

---

## Success Metrics (MVP)

| Metric | Target |
|-------|--------|
| Brief generation time (P50) | ≤ 2 hours (vs. 1–2 day baseline) |
| Content calendar lead time (from brief to expert delivery) | ≤ 48 hours (vs. 1–2 week baseline) |
| AI citation share improvement at 60 days post-onboarding | +15% vs. baseline |
| Weekly active users (brief generation and review) | ≥70% of licensed seats |
| Brief acceptance rate (brief sent to expert without major revision) | ≥60% |

---

## Technical Requirements

- Authentication: SSO (Google Workspace, Okta)
- Data residency: US-east default; EU option at GA
- AI visibility scanning: API integration with Perplexity; web-based for ChatGPT (API when available); Google AI Overviews via GSC signal parsing
- Brief generation: OpenAI GPT-4o with RAG grounding from source index
- Source index: Crawled from team-approved source domains; refreshed weekly
- Export: Content brief as PDF and Google Doc
- Notifications: Email + in-app; Slack integration (optional)
- API-first backend: All features accessible via REST API for future integrations
