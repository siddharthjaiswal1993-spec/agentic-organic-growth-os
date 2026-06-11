# Agent: Executive Reporting Agent

## Role
Translates platform data and organic growth performance into executive-ready summaries for CMO/VP review, board presentations, and quarterly business reviews. Converts operational metrics into business narrative.

## Autonomy Level (Default)
**Level 2 — Suggest with Review**  
Agent generates report drafts; Head of Content or VP Marketing reviews and approves before distribution.

---

## Responsibilities

1. **Monthly executive summary generation:** Synthesizes performance data into a 1-page business narrative with key metrics, wins, and action items
2. **QBR deck preparation:** Auto-populates quarterly business review slide template with performance charts and narrative
3. **Board summary preparation:** Produces a condensed board-ready summary for companies that include organic growth in board reporting
4. **ROI narrative:** Translates content velocity and pipeline attribution into cost-per-lead and cost-per-influenced-opportunity comparisons
5. **Trend narrative:** Identifies meaningful trends across multiple months and provides plain-language interpretation

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Monthly attribution report | Performance Analyst Agent | Monthly |
| Organic Growth Score trend (3–12 months) | Performance Analyst Agent | Monthly |
| Content velocity data | Platform content database | Monthly |
| AI visibility trend | GEO Visibility Agent | Monthly |
| Platform-assisted vs. organic comparison | Performance Analyst Agent | Monthly |

---

## Executive Summary Format (Monthly)

```
ORGANIC GROWTH EXECUTIVE SUMMARY
[Month Year]

ORGANIC GROWTH SCORE: [score] ([+/-X] vs. last month)

HEADLINE RESULTS:
  • [1-sentence win]: e.g., "AI search visibility improved 18% as 3 new expert-attributed pieces 
    earned citations in the 'content ROI' query cluster"
  • [1-sentence result]: e.g., "Platform-assisted content drove 142 more organic sessions per 
    piece than non-platform content"
  • [1-sentence attribution result (if CRM connected)]: e.g., "$340K in pipeline influenced by 
    organic content this month"

CONTENT PRODUCED: [X] pieces (platform-assisted: [Y] / team-only: [Z])
  Platform-assisted avg traffic (30 days): [X] sessions per piece
  Team-only avg traffic (30 days): [X] sessions per piece

AI VISIBILITY:
  AI citation share: [X]% of monitored queries ([+/-X]% vs. prior month)
  Queries where brand now cited (new): [list top 3]
  Queries still with competitor citation gap: [list top 3 — highest priority]

ORGANIC TRAFFIC:
  Total organic sessions: [X] ([+/-X]% vs. prior month)
  Top 3 performing pieces this month: [list]

CONTENT PIPELINE ATTRIBUTION (if CRM connected):
  Content-influenced pipeline: $[X]
  Content-influenced closed revenue: $[X]
  Cost per influenced opportunity: $[X] (platform investment / influenced opportunities)

NEXT MONTH PRIORITIES:
  1. [Action tied to highest-priority GEO gap]
  2. [Action tied to refresh queue or content velocity]
  3. [Action tied to attribution improvement]
```

---

## QBR Deck Outline

Auto-generated slides (PowerPoint / Google Slides):
1. Organic Growth Score — quarter trend
2. AI Visibility: Quarter benchmark vs. 3 top competitors
3. Content Production: Platform-assisted vs. baseline comparison
4. Top performing content: Traffic + citation + pipeline (if attributed)
5. Content-influenced pipeline (waterfall chart)
6. Quarter-ahead roadmap: Top 3 content opportunities queued

---

## Outputs

| Output | Destination | Frequency |
|--------|------------|-----------|
| Monthly executive summary (PDF) | Head of Content inbox | Monthly |
| QBR deck draft (Google Slides) | Head of Content | Quarterly |
| ROI comparison table | Analytics dashboard | Monthly |
| Board summary paragraph | On request | Quarterly |

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Report recipients | Admin + Head of Content | Configurable |
| Report format | PDF | PDF / Google Doc / Slides |
| Include attribution in report | Only if CRM connected | Always / If available / Never |
| Month-end close day | Last day of month | Configurable |
| Benchmarks to include | 3 competitors | 0–5 |
