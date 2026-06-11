# Metrics Framework: Agentic Organic Growth OS

---

## Metric Philosophy

Three categories of metrics serve three different purposes:

- **Product metrics** measure whether the platform delivers value to users
- **Organic growth metrics** measure whether the platform moves the needle on what customers actually care about
- **AI quality metrics** measure whether the agents are trustworthy and improving over time

All metrics should be visible to the team in the platform. The executive summary surfaces the 5–7 most business-critical metrics for each customer.

---

## Core Product Metrics

### Activation

| Metric | Definition | Target |
|--------|-----------|--------|
| Activation rate | % of new teams that complete their first query cluster setup within 7 days | >65% |
| Time to first insight | Minutes from account creation to first AI visibility gap surfaced | <20 min |
| Time to first brief | Hours from first insight to first content brief generated | <48 hrs |
| Onboarding completion rate | % of teams that complete all 4 onboarding steps | >70% |

### Engagement

| Metric | Definition | Target |
|--------|-----------|--------|
| Weekly active teams | % of teams with at least 1 active user per week | >70% |
| Daily active users | % of seats with activity in last 24 hours | >30% |
| Recommendation adoption rate | % of AI-generated opportunities added to workflow within 7 days | >40% |
| Dashboard check frequency | Avg times per week team opens AI visibility dashboard | >3x/wk |

### Workflow

| Metric | Definition | Target |
|--------|-----------|--------|
| Content workflow completion rate | % of briefs that reach "Published" status within 30 days | >55% |
| Approval cycle time | Median days from "Draft" to "Approved" status | <5 days |
| Content velocity | Content assets published per team per month | Baseline + 30% in 90 days |
| Expert review turnaround time | Median days from expert assignment to review complete | <3 days |
| Content refresh rate | % of decaying content assets that receive a refresh within 30 days of alert | >50% |
| Governance pass rate | % of drafts that pass automated governance review on first submission | >75% |

---

## Organic Growth Metrics

These are the business outcomes teams care about. The platform tracks these for each team and attributes platform-assisted content separately from non-platform content.

### Search & AI Visibility

| Metric | Definition | Notes |
|--------|-----------|-------|
| Organic traffic lift | % change in organic sessions to platform-assisted content vs. baseline | Measured against pre-platform 90-day baseline |
| Search ranking improvement | Average ranking change for target keywords | Per query cluster |
| AI visibility score | Composite: % of tracked query clusters where brand is cited in ≥1 AI platform | 0–100 scale |
| Brand answer presence rate | % of tracked queries where brand appears in AI-generated answer | Per platform |
| Brand citation share | Brand citations as % of total citations in target query cluster | vs. top 3 competitors |
| Competitor citation gap | Competitor citation share minus brand citation share | Negative = gap; positive = advantage |
| Source authority score | Authority rating of sources citing brand vs. sources citing competitors | Derived from domain authority signals |
| Prompt cluster visibility | # of query clusters where brand has ≥30% AI answer presence | Absolute count |
| GEO recovery velocity | Days from GEO gap identified to AI visibility score improvement measurable | Shorter = better |

### Business Impact

| Metric | Definition | Notes |
|--------|-----------|-------|
| Content-influenced pipeline | Total pipeline value where ≥1 organic touch attributed | Requires CRM integration |
| Assisted conversions | Conversions where organic content appeared in journey | Multi-touch model |
| Organic-influenced ARR | ARR attributed to accounts with organic content in journey | Lagging indicator |
| Cost per content-influenced lead | Total content investment / content-influenced leads | Efficiency metric |

---

## AI Quality Metrics

These metrics measure whether agents are trustworthy, improving, and operating safely.

### Accuracy

| Metric | Definition | Target |
|--------|-----------|--------|
| Factual accuracy rate | % of AI-generated claims validated as accurate by Fact-Check Agent | >97% |
| Citation accuracy rate | % of cited sources that actually contain the attributed claim | >98% |
| Hallucination risk rate | % of AI outputs flagged as containing unsupported or fabricated claims | <2% |
| Source coverage rate | % of factual claims with a linked source record | >95% |

### Quality

| Metric | Definition | Target |
|--------|-----------|--------|
| Brand voice match score | Average governance score for AI-generated drafts against brand style guide | >75/100 |
| Human acceptance rate | % of AI outputs that humans approve without major revision | >70% |
| Human override rate | % of AI recommendations that humans override | <25% |
| Edit distance score | Levenshtein-based measure of how much humans edit AI drafts (0=identical, 1=completely rewritten) | <0.25 |

### Operations

| Metric | Definition | Target |
|--------|-----------|--------|
| Agent task completion rate | % of triggered agent tasks that complete successfully (no error, no timeout) | >98% |
| Escalation rate | % of agent tasks that escalate to human due to confidence below threshold | <10% |
| Trust score | Composite: Factual accuracy × Human acceptance rate × Brand voice score | >75/100 |
| Generation latency (p95) | 95th percentile time to complete agent task | <90 seconds |
| Cost per AI action | Average LLM API cost per agent task | Track and optimize |

---

## Reporting Cadence

| Audience | Report | Frequency |
|---------|-------|----------|
| CMO / VP Marketing | Executive organic growth summary | Weekly |
| Head of Organic Growth | AI visibility + opportunity backlog | Daily |
| Head of Content | Content workflow status + velocity | Daily |
| Content Ops Manager | Approval queue + blockers + agent activity | Daily |
| Marketing Operations | Platform health + AI quality metrics | Weekly |
| Board / Exec Team | Pipeline attribution + organic ROI | Monthly/Quarterly |

---

## North Star Metric

A single metric that captures the platform's core value proposition:

> **Organic Growth Score** — a composite 0–100 score that combines AI visibility score (35%), organic traffic trend (25%), content velocity (20%), and content-influenced pipeline rate (20%).

When teams' Organic Growth Score increases by 10+ points, retention is near-universal. When it doesn't improve in the first 90 days, churn risk is high. This metric is the primary leading indicator of platform value delivery.
