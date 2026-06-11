# Feature Inventory

**Last updated:** 2025-Q1  
**Scope:** All planned platform features across Horizon 1, 2, and 3

---

## Feature Status Legend

| Status | Definition |
|--------|-----------|
| MVP | Shipping in Horizon 1 |
| H2 | Planned for Horizon 2 (Agentic Execution Layer) |
| H3 | Planned for Horizon 3 (Organic Growth OS Layer) |
| Open | Under consideration; not scheduled |

---

## Module 1: AI Visibility & GEO Intelligence

| Feature | Status | Notes |
|---------|--------|-------|
| AI search visibility score (Organic Growth Score) | MVP | Composite: AI visibility 35% + organic traffic 25% + content velocity 20% + pipeline 20% |
| Daily AI citation scan (Perplexity, ChatGPT search) | MVP | Up to 100 queries in base tier |
| Per-query citation status (cited / not cited / competitor cited) | MVP | |
| Competitor AI visibility comparison (up to 3) | MVP | |
| 90-day visibility trend chart | MVP | |
| Visibility drop alerts (>10% week-over-week) | MVP | |
| GEO gap analysis per query cluster | MVP | Gap = competitor cited, brand not cited |
| AI answer content analysis (what was cited and why) | H2 | Requires answer parsing and attribution modeling |
| Google AI Overviews integration | H2 | Pending Google API availability |
| AI citation share reporting (% of relevant queries where brand is cited) | H2 | |
| Query cluster expansion (auto-suggest adjacent queries) | H2 | Market Research Agent feeds this |
| Cross-channel AI visibility (Bing Copilot, Claude, Gemini) | H3 | |

---

## Module 2: Content Opportunity Intelligence

| Feature | Status | Notes |
|---------|--------|-------|
| Prioritized opportunity queue (top 20) | MVP | SEO + GEO composite scoring |
| Opportunity detail view (search volume, GEO gap, competitor coverage) | MVP | |
| One-click brief creation from opportunity | MVP | |
| Content gap detection (competitor has, brand doesn't) | MVP | |
| Trending topic detection (search trend + AI answer trend) | H2 | |
| Opportunity scoring explanation (why this was ranked #1) | H2 | Transparency for strategist review |
| Keyword cluster grouping (auto-group related opportunities) | H2 | |
| Content calendar integration (assign opportunity to date slot) | H2 | |
| Refresh queue (existing content flagged for update) | H2 | Feeds from Performance module |
| Sprint planning view (opportunity queue → sprint assignment) | H3 | Growth Sprint Planner Agent |

---

## Module 3: Content Brief Generation

| Feature | Status | Notes |
|---------|--------|-------|
| AI-generated content brief from opportunity | MVP | |
| Recommended sources (up to 10 with authority scores) | MVP | |
| Expert attribution recommendations | MVP | Suggested expert profile, not matched to DB yet |
| Target GEO elements (schema, stats, structure recommendations) | MVP | |
| Brief editing (inline, track changes) | MVP | |
| Head of Content approval required before expert send | MVP | |
| Export brief to PDF | MVP | |
| Export brief to Google Doc | MVP | |
| Brand governance auto-check on brief | H2 | Brand Governance Agent |
| Citation & fact-check on brief sources | H2 | Citation & Fact-Check Agent |
| Brief quality score (predicted GEO performance) | H2 | |
| Multi-version brief comparison | H2 | |
| Brief templates per content type | H2 | |
| Cluster briefs (auto-create 5+ related briefs for a topic cluster) | H3 | |

---

## Module 4: Expert Network

| Feature | Status | Notes |
|---------|--------|-------|
| Internal expert profile database | MVP | Manual upload initially |
| Expert matching per brief (top 2–3 suggestions) | MVP | Keyword-based matching v1 |
| Brief delivery package (auto-assembled PDF) | MVP | |
| Status tracking (sent / in review / complete) | MVP | |
| Automated reminders (48h / 24h overdue) | MVP | |
| External expert profile ingestion (LinkedIn, personal site) | H2 | |
| Semantic expert matching (topic embedding similarity) | H2 | Expert Matching Agent v2 |
| Expert review portal (browser-based review, no platform login required) | H2 | |
| Expert performance scoring (review quality, turnaround time) | H2 | |
| Expert fee management and payment tracking | H3 | |
| Expert talent marketplace (source new experts for specific topics) | H3 | Open question — partner vs. build |

---

## Module 5: Brand Governance

| Feature | Status | Notes |
|---------|--------|-------|
| Brand guidelines upload (PDF) | H2 | |
| Approved messaging pillars configuration | H2 | |
| Forbidden phrases / off-brand language detection | H2 | |
| Competitor mention policy enforcement | H2 | |
| Industry compliance rules (HIPAA, GDPR flags) | H2 | |
| Governance review workflow (review queue, approve/reject/revise) | H2 | |
| Governance audit trail | H2 | |
| Brand Governance Agent Studio configuration | H2 | |
| Brand drift detection (content gradually drifting from guidelines) | H3 | |
| Real-time governance check during expert review | H3 | |

---

## Module 6: Performance & Attribution

| Feature | Status | Notes |
|---------|--------|-------|
| Published content inventory | MVP | |
| Per-piece organic traffic and ranking metrics | MVP | Requires GSC + GA4 integration |
| Per-piece AI citation presence | MVP | |
| Platform-assisted vs. organic performance comparison | MVP | |
| Weekly performance digest email | MVP | |
| Content decay detection (performance drop >20% over 30 days) | H2 | Feeds Content Refresh queue |
| CRM attribution (content-influenced pipeline) | H2 | Requires CRM integration |
| Multi-touch attribution model | H2 | |
| Monthly attribution report (PDF + Slides export) | H2 | |
| Executive Reporting Agent (board-ready summaries) | H2 | |
| Predictive performance scoring (new content forecasted performance) | H3 | |
| Full revenue attribution (content → pipeline → closed/won) | H3 | |

---

## Module 7: Agent Studio (Configuration)

| Feature | Status | Notes |
|---------|--------|-------|
| Per-agent autonomy level selector (L1–L5) | H2 | All agents start at L2 |
| Agent trigger configuration | H2 | |
| Brand governance rule configuration | H2 | |
| Workflow builder (drag-and-drop approval chain) | H2 | |
| Agent activity feed (real-time audit log) | H2 | |
| Team permissions and role management | H2 | |
| Agent quality threshold configuration | H2 | |
| Export audit log (CSV, PDF) | H2 | |
| Agent performance benchmarking (accuracy over time) | H3 | |
| Custom agent creation (build new agent from template) | H3 | |

---

## Infrastructure & Platform

| Feature | Status | Notes |
|---------|--------|-------|
| SSO (Google Workspace, Okta) | MVP | |
| Role-based access control | MVP | |
| Slack integration (notifications) | H2 | |
| REST API access | H2 | |
| Webhook support | H2 | |
| SOC 2 Type II certification | H2 | Required for enterprise close |
| EU data residency | H2 | |
| On-premises deployment option | H3 | Enterprise only |
| HIPAA-compliant tier | H3 | Healthcare vertical |
