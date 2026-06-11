# North Star Metrics Framework

## North Star Metric

**Organic Growth Score — a composite 0–100 metric that measures a team's organic visibility, content velocity, and content-attributed revenue.**

The Organic Growth Score is the platform's core value delivery measurement. It is:
- Visible on every team's home dashboard
- Included in every weekly digest and monthly report
- The metric that tells a CMO whether the platform is working

---

## Organic Growth Score Composition

```
Organic Growth Score = 
  (AI_Visibility_Score × 0.35) + 
  (Organic_Traffic_Score × 0.25) + 
  (Content_Velocity_Score × 0.20) + 
  (Content_Pipeline_Score × 0.20)
```

| Component | Weight | What It Measures | Why This Weight |
|-----------|--------|-----------------|----------------|
| AI Visibility Score | 35% | % of monitored queries where brand is cited in AI answers | GEO is the primary differentiator and hardest to fake |
| Organic Traffic Score | 25% | Organic session trend vs. 90-day baseline | Traditional SEO health; validated by decades of data |
| Content Velocity Score | 20% | Published pieces vs. target cadence | Execution discipline; input to future output |
| Content Pipeline Score | 20% | Content-influenced pipeline $ vs. target | Ultimate business outcome |

---

## Component Scoring

### AI Visibility Score (0–100)
```
Weighted citation share across monitored query set × 100
```
- 0–30: Critical — significant AI visibility gap
- 30–60: Developing — some citations, major gaps remain
- 60–80: Healthy — brand present in most relevant AI answers
- 80–100: Leading — consistently cited across full query set

### Organic Traffic Score (0–100)
```
Normalized score based on organic sessions trend:
  - Sessions up ≥15% vs. 90-day baseline = 90–100
  - Sessions up 5–15% = 70–89
  - Sessions flat (±5%) = 50–69
  - Sessions down 5–15% = 30–49
  - Sessions down >15% = 0–29
```

### Content Velocity Score (0–100)
```
(Pieces published this period / Target cadence) × 100, capped at 100
```
Target cadence is configured by team. Default: 4 pieces per month.

### Content Pipeline Score (0–100)
```
(Content-influenced pipeline $ / Target $) × 100, capped at 100
```
Available only when CRM is integrated. If CRM not connected, score placeholder = 50 (neutral).

---

## Supporting Metrics (Operational)

### Content Performance
| Metric | Definition | Target |
|--------|-----------|--------|
| Platform-assisted content sessions (30-day avg per piece) | Organic sessions per platform-assisted piece | +40% vs. team baseline |
| AI citation rate (platform-assisted content) | % of platform-assisted pieces that earn AI citation within 60 days | ≥50% |
| Expert review acceptance rate | % of delivered briefs that experts complete without major revision | ≥75% |
| Time from opportunity to brief | P50 time from opportunity selected to brief approved | ≤4 hours |
| Time from brief to expert delivery | P50 time from brief approved to brief sent to expert | ≤24 hours |
| Content governance pass rate | % of pieces scoring ≥80 on first governance review | ≥85% |

### Attribution (when CRM connected)
| Metric | Definition |
|--------|-----------|
| Content-influenced pipeline | Pipeline $ from accounts that engaged with ≥1 organic piece before opportunity creation |
| Content-influenced closed revenue | Closed revenue from accounts with organic content touchpoints |
| Cost per influenced opportunity | Platform investment / content-influenced opportunities created |
| Organic attribution share | % of pipeline attributed to organic vs. other channels |

### Platform Health
| Metric | Definition | Target |
|--------|-----------|--------|
| Weekly active users | Users who take ≥1 action in platform per week | ≥70% of licensed seats |
| Brief generation per team per month | Briefs created | ≥4 (aligned with content velocity target) |
| Net Revenue Retention (NRR) | ARR retained + expansion vs. prior year | ≥110% |
| Payback period | Customer acquisition cost / monthly margin | ≤18 months |

---

## Benchmark Targets by Tier

| Tier | Organic Growth Score | AI Citation Share | Content Velocity |
|------|--------------------|--------------------|-----------------|
| Early stage (onboarding) | 30–50 | <20% | 2–4/month |
| Healthy | 55–70 | 30–50% | 4–8/month |
| High performing | 70–85 | 50–70% | 8–12/month |
| Category leader | 85–100 | >70% | 12+/month |

---

## Metric Review Cadence

| Metric | Who Reviews | Frequency |
|--------|------------|----------|
| Organic Growth Score | Head of Content + Leadership | Weekly |
| AI Visibility Score | SEO/GEO Lead | Daily |
| Content Velocity | Head of Content | Weekly |
| Attribution Report | CMO / VP Marketing | Monthly |
| Platform Health (NRR, WAU) | Platform team | Monthly |
