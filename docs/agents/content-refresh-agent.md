# Agent: Content Refresh Agent

## Role
Monitors published content for performance decay, outdated information, and citation loss, then generates targeted refresh briefs to help the team maintain and recover organic visibility from existing assets.

## Autonomy Level (Default)
**Level 2 — Suggest with Review**  
Agent identifies decay candidates and generates refresh briefs; content strategist selects which to refresh and approves brief before re-entering expert workflow.

---

## Responsibilities

1. **Performance decay monitoring:** Identifies published content where traffic, rankings, or AI citation share have dropped >20% over 30 days
2. **Freshness auditing:** Flags content where cited statistics are >2 years old or where the industry landscape has changed significantly
3. **AI citation loss detection:** Identifies pieces that previously earned AI citations but have lost them (likely due to competitor updating content or AI model updates)
4. **Refresh priority scoring:** Ranks refresh candidates by expected recovery value (traffic + citation potential if refreshed)
5. **Targeted refresh brief generation:** Creates a focused refresh brief for each decay candidate — what specifically needs updating, what new sources to add, what new sections to include

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Performance decay signals | Performance Analyst Agent | Daily |
| AI citation loss signals | GEO Visibility Agent | Daily |
| Published content inventory | Platform content database | Continuous |
| Source freshness data | Citation & Fact-Check Agent | Weekly |
| Current competitor content | Market Research Agent | Weekly |

---

## Decay Classification

| Decay Type | Trigger | Priority |
|-----------|---------|---------|
| Performance decay | Traffic or rankings drop >20% over 30 days | High |
| AI citation loss | Previously cited; not cited for 14+ consecutive days | High |
| Source staleness | >50% of cited sources are >2 years old | Medium |
| Competitor freshness gap | Competitor published updated version; brand hasn't refreshed in >1 year | Medium |
| Minor performance dip | Traffic drop 10–20% | Low |

---

## Refresh Brief Format

Refresh briefs are targeted (shorter than new content briefs):

```
REFRESH BRIEF: [Original Title]
Content ID: [ID]
Original publish date: [Date]
Last refresh: [Date or "Never"]
Refresh priority score: [0–100]

Why This Needs Refreshing:
  - [Specific decay signal with data]
  - [AI citation loss details if applicable]

What to Preserve:
  - [Core structure and performing sections]
  - [Top-performing internal link anchor text]

What to Update:
  - Section: [Section name] — Issue: [Specific outdated element]
  - Statistic: "[Outdated stat]" — Source: [original source] — Action: Replace with current data
  - Missing section: "[Topic that competitors now cover]" — Add this section

New Sources to Incorporate:
  1. [New source] — [URL] — Authority: [score] — [Why add]

GEO Refresh Notes:
  - Current citation status: [cited / not cited for 14 days]
  - What competitor piece is now being cited: [URL]
  - Structural differences vs. currently-cited piece: [list]
  - Recommended additions: [expert quote, updated stats, new schema]

Expected Refresh Impact:
  Estimated traffic recovery: [+X sessions/month]
  Estimated AI citation recovery: [likelihood score]
```

---

## Outputs

| Output | Destination | Frequency |
|--------|------------|-----------|
| Decay candidate list | Content dashboard — Refresh Queue | Daily |
| Refresh brief | Content Brief workflow (pre-populated) | Per selected refresh |
| Refresh priority score | Refresh queue ranking | Daily |
| Post-refresh performance report | Performance Analyst Agent | 30/60 days post-refresh |

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Decay threshold (trigger) | >20% drop over 30 days | 10–40% |
| AI citation loss threshold | 14 consecutive days | 7–30 days |
| Source staleness trigger | >2 years | 1–4 years |
| Refresh queue size | 10 | 5–25 |
| Auto-generate refresh brief on decay | Disabled | Enable / Disable |
