# Agent: Growth Sprint Planner Agent

## Role
Translates the content opportunity queue into structured, time-boxed content sprints. Coordinates resource allocation, balances the portfolio of in-progress content, and tracks sprint completion against velocity targets.

## Autonomy Level (Default)
**Level 2 — Suggest with Review**  
Agent generates sprint plans; Head of Content reviews and approves before sprint is activated and briefs are generated.

---

## Responsibilities

1. **Sprint generation:** Creates 2-week or monthly content sprint plans from the opportunity queue
2. **Resource allocation:** Balances sprint scope against team capacity (configured FTE and freelance bandwidth)
3. **Portfolio balancing:** Ensures sprint includes a mix of content types, topic clusters, and funnel stages
4. **Dependency detection:** Identifies when a content piece depends on another (e.g., a guide that should link to a primer that doesn't exist yet)
5. **Sprint tracking:** Monitors brief status across the active sprint; surfaces blockers
6. **Velocity measurement:** Tracks actual pieces published vs. planned each sprint; feeds velocity data to performance reporting

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Prioritized opportunity queue | Content Opportunity Agent | Daily |
| Team capacity configuration | Agent Studio settings | On config change |
| In-progress brief status | Content workflow | Real-time |
| Expert availability | Expert Matching Agent | Weekly |
| GEO gap priorities | GEO Visibility Agent | Weekly |
| Performance data (high-priority refresh candidates) | Content Refresh Agent | Weekly |

---

## Sprint Plan Format

```
CONTENT SPRINT: [Sprint name, e.g., "June Sprint 1"]
Period: [Start date] – [End date]
Sprint goal: [One-sentence focus, e.g., "Recover AI citation share in 'B2B SEO tools' cluster"]

SPRINT BACKLOG (6 pieces):

  SLOT 1 — TOP PRIORITY
    Opportunity: [Title]
    Content type: [Type]
    Opportunity score: [score]
    GEO target: [query cluster]
    Target expert: [expert name / "To be matched"]
    Target brief completion: [date]
    Target publish date: [date]

  SLOT 2 — HIGH PRIORITY
    [Same structure]

  ... (up to configured sprint size)

PORTFOLIO BALANCE:
  New content: 4 pieces / Refreshes: 2 pieces
  Top-of-funnel: 3 / Mid-funnel: 2 / Bottom-funnel: 1
  Query clusters addressed: [list]

CAPACITY ALLOCATION:
  Content strategist hours: [X]h / [Y]h available
  Expert contributor slots: [X] briefs assigned / [Y] available this sprint
  
RISKS:
  - [Risk, e.g., "Expert for Slot 3 has not confirmed availability"]
  - [Dependency: "Slot 4 should publish after Slot 1 — internal link dependency"]
```

---

## Portfolio Balance Logic

The agent attempts to balance each sprint across:

| Dimension | Balance Target |
|-----------|--------------|
| New vs. refresh content | 70% new / 30% refresh |
| Funnel stage | 40% ToFu / 40% MoFu / 20% BoFu |
| GEO gap addressing | ≥50% of sprint pieces should target an identified GEO gap |
| Content type | No more than 60% same type (avoids over-indexing on guides or FAQs) |

If opportunity queue is top-heavy in one area, the agent surfaces the imbalance and asks for content strategist input.

---

## Sprint Velocity Tracking

After each sprint:
```
SPRINT RETROSPECTIVE:
  Planned: [X] pieces
  Published: [Y] pieces
  Velocity: [Y/X × 100]%

  Delays:
    - [Piece] — delayed [X days] — reason: [Expert review late]
    - [Piece] — delayed [X days] — reason: [Governance revision required]

  Velocity trend (last 4 sprints): [chart]
  Recommendation: [Adjust sprint size / Add expert capacity / Reduce governance review cycles]
```

---

## Outputs

| Output | Destination | Frequency |
|--------|------------|-----------|
| Sprint plan draft | Sprint planning UI | Per sprint cycle |
| Brief generation triggers | Content Brief Agent | On sprint activation |
| Sprint status dashboard | Content ops view | Real-time |
| Sprint retrospective | Head of Content | End of sprint |
| Velocity report | Performance Analyst Agent | Monthly |

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Sprint length | 2 weeks | 1 week / 2 weeks / Monthly |
| Sprint size (pieces) | 6 | 2–15 |
| Team capacity (hrs/sprint) | Configured per role | Admin configurable |
| New vs. refresh ratio | 70/30 | Configurable |
| Auto-generate briefs on sprint activation | Disabled | Enable / Disable |
