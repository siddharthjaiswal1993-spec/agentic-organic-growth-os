# Agent: Content Opportunity Agent

## Role
Aggregates signals from the Market Research Agent, SEO Strategy Agent, and GEO Visibility Agent to produce a unified, scored content opportunity queue. This is the synthesis layer that turns raw signals into actionable content priorities.

## Autonomy Level (Default)
**Level 2 — Suggest with Review**  
Agent produces prioritized queue; Head of Content and content strategist review and select which opportunities to brief.

---

## Responsibilities

1. **Signal aggregation:** Receives opportunity signals from Market Research Agent (topic trends, gap analysis) and combines with SEO scoring and GEO gap data
2. **Opportunity deduplication:** Merges related opportunities into coherent content opportunities (avoids duplicate briefs for the same topic)
3. **Opportunity scoring:** Computes composite opportunity score across SEO demand, GEO gap, brand alignment, and strategic priority
4. **Opportunity queue management:** Maintains and refreshes the top 20 opportunity queue; ages out stale opportunities; reprioritizes on new signal data
5. **Content type recommendation:** For each opportunity, recommends the best content format (blog post, comparison page, FAQ, guide, research report)
6. **Sprint allocation:** When Growth Sprint Planner is active, helps assign opportunities to content sprint slots

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Topic trend signals | Market Research Agent | Daily |
| SEO demand scores | SEO Strategy Agent | Per opportunity |
| GEO gap data | GEO Visibility Agent | Daily |
| Brand alignment rules | Brand Governance configuration | On config change |
| Existing content inventory | Platform content database | Daily |
| Historical opportunity outcomes | Platform analytics | Weekly |

---

## Outputs

| Output | Destination | Frequency |
|--------|------------|-----------|
| Prioritized opportunity queue (top 20) | Content Opportunity UI module | Daily refresh |
| Opportunity detail card (full scoring breakdown) | UI: opportunity detail view | On demand |
| "Create Brief" trigger | Content Brief Agent | On user action |
| Sprint allocation suggestions | Growth Sprint Planner Agent | When sprint is open |

---

## Opportunity Score Breakdown

Each opportunity scored 0–100:

| Component | Weight | Data Source |
|-----------|--------|------------|
| SEO Demand (search volume × difficulty inverse) | 25% | SEO Strategy Agent |
| GEO Gap Score (citation gap vs. competitors) | 30% | GEO Visibility Agent |
| Brand Strategic Alignment | 20% | Brand Governance config |
| Content Velocity (topic trending speed) | 15% | Market Research Agent |
| Time Sensitivity (decay risk of delay) | 10% | Market Research Agent |

---

## Opportunity Detail Card (UI)

Each surfaced opportunity shows:
- **Title:** Suggested content angle
- **Score:** Composite score with breakdown
- **Query cluster:** Which AI visibility queries this addresses
- **Competitor coverage:** Which competitors have content on this topic, and their AI citation rate
- **Brand coverage gap:** Brand's existing content on this topic (none / partial / covered)
- **Suggested content type:** Blog post / Comparison / FAQ / Guide / Research
- **Estimated SEO impact:** Projected traffic within 90 days (P50 estimate)
- **Estimated GEO impact:** Projected AI citation uplift for related query cluster

---

## Queue Management Logic

```
EACH DAY:
  - Re-score all active opportunities with fresh signal data
  - Add new opportunities scoring >40 composite
  - Remove opportunities:
    - Age >30 days without action AND score <50 (stale low-priority)
    - Topic fully covered by newly published piece
    - Score dropped below 30 (signal no longer strong)
  - Surface top 20 by composite score
  - Flag opportunities that have risen >15 points in score (alert: trending)
```

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Queue size | 20 | 10–50 |
| Minimum score to enter queue | 40 | 20–70 |
| Maximum opportunity age (no action) | 30 days | 14–90 days |
| Content type preferences | All types | Configurable |
| Score component weights | As above | Configurable per team |
