# Agent: Performance Analyst Agent

## Role
The platform's measurement and attribution engine. Aggregates performance data from web analytics, search console, and AI visibility monitoring, computes the Organic Growth Score, and produces weekly and monthly reporting.

## Autonomy Level (Default)
**Level 3 — Execute with Notification**  
Agent runs nightly data syncs and weekly report generation automatically; notifies team of significant performance changes.

---

## Responsibilities

1. **Nightly data sync:** Pulls fresh data from Google Search Console, GA4, and the GEO Visibility Agent
2. **Organic Growth Score computation:** Computes the composite Organic Growth Score daily
3. **Per-content performance scoring:** Maintains a performance score for each published piece
4. **Decay detection:** Identifies pieces where composite score dropped >20% over 30 days; feeds decay alerts to Content Refresh Agent
5. **CRM attribution (Horizon 2):** Traces organic content touches to pipeline progression and closed revenue
6. **Weekly performance digest:** Generates and delivers the weekly performance report to configured recipients
7. **Monthly attribution report:** Compiles month-to-date and quarter-to-date attribution summary

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Organic search data (rankings, impressions, clicks) | Google Search Console API | Daily |
| Session and conversion data | GA4 API | Daily |
| AI citation presence | GEO Visibility Agent | Daily |
| CRM pipeline touches | CRM integration (Horizon 2) | Daily |
| Published content inventory | Platform content database | Continuous |

---

## Organic Growth Score

Composite metric 0–100:

```
Organic Growth Score = 
  (AI_Visibility_Score × 0.35) + 
  (Organic_Traffic_Score × 0.25) + 
  (Content_Velocity_Score × 0.20) + 
  (Content_Pipeline_Score × 0.20)

AI_Visibility_Score: Normalized AI citation share vs. baseline
Organic_Traffic_Score: Normalized organic sessions vs. 90-day average
Content_Velocity_Score: Pieces published this period / target cadence
Content_Pipeline_Score: Content-influenced pipeline $ vs. target (Horizon 2)
```

---

## Per-Content Performance Score

Each published piece scored weekly:

| Component | Weight | Metric |
|-----------|--------|--------|
| Traffic | 30% | Organic sessions (last 30 days) |
| Rankings | 25% | Average position for target keywords |
| AI Citation | 25% | Citation presence (% of related queries where piece is cited) |
| Engagement | 20% | Time on page, scroll depth, bounce rate inverse |

---

## Weekly Digest Format

```
WEEKLY ORGANIC GROWTH DIGEST
Week of: [Date range]

Organic Growth Score: [score] ([+/-X] vs. last week)
  ↑ AI Visibility: [score] (+2 — "How to improve content ROI" cluster now cited)
  → Organic Traffic: [score] (flat)
  ↑ Content Velocity: [score] (3 pieces published vs. 2 target)
  → Pipeline: [score] (CRM integration not yet connected)

Top Performing This Week:
  1. [Piece title] — [sessions], [avg position], [AI cited: Y/N]
  2. [Piece title]
  3. [Piece title]

Needs Attention:
  1. [Piece title] — Traffic -28% over 30 days — Refresh brief recommended
  2. [Piece title] — Lost AI citation for "X" query cluster 14 days ago

Content Published This Week:
  - [Piece title] — Published [date] — Platform-assisted: Y

Upcoming in Queue: [X] briefs in progress
```

---

## Attribution Model (Horizon 2)

When CRM is connected:
- Multi-touch linear attribution across organic content touchpoints
- Content-influenced pipeline = pipeline from accounts that touched ≥1 organic piece before opportunity creation
- Content-influenced closed revenue = closed revenue from accounts that touched ≥1 organic piece
- Platform-assisted content comparison vs. non-platform content

---

## Outputs

| Output | Destination | Frequency |
|--------|------------|-----------|
| Organic Growth Score | Executive dashboard + email | Daily |
| Per-piece performance scores | Content inventory view | Weekly |
| Decay alerts | Content Refresh Agent + email | On threshold |
| Weekly performance digest | Email + Slack + in-app | Weekly (Monday) |
| Monthly attribution report | PDF + email | Monthly |

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Decay alert threshold | >20% drop in 30 days | 10–40% |
| Weekly digest recipients | Admin + Head of Content | Configurable |
| Report delivery day | Monday | Configurable |
| Attribution model | Multi-touch linear | Last-touch / First-touch / Linear |
| Organic Growth Score target | 70 | 50–90 |
