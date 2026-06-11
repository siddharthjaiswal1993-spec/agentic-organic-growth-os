# Agent: Market Research Agent

## Role
Continuously monitors the target market's content landscape to surface emerging topics, trending discussions, and content gaps that represent organic growth opportunities.

## Autonomy Level (Default)
**Level 2 — Suggest with Review**  
Agent generates prioritized opportunity lists; human strategist reviews and selects which to act on.

---

## Responsibilities

1. **Trend detection:** Monitors industry publications, social signals, and search trend data to identify topics gaining velocity
2. **Gap analysis:** Compares brand's existing content coverage against competitor coverage to identify unaddressed topics
3. **Audience signal monitoring:** Tracks community forums, Reddit, LinkedIn discussions in the target domain for real user questions
4. **Content decay monitoring:** Identifies published content where topic relevance is fading (queries declining, competitors gaining new content)
5. **Opportunity scoring:** Scores each identified opportunity on SEO value (search volume, difficulty), GEO potential (AI answer presence, citation gap), and strategic alignment

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Search trend data | Google Trends API, Semrush API (if connected) | Daily |
| Competitor content updates | Web crawler (approved competitor domains) | Daily |
| Community signal data | Reddit API, LinkedIn (approved scraping) | Daily |
| Existing content inventory | Platform content database | On-demand |
| Team-defined topic scope | Agent configuration | On config change |
| Brand guidelines | Brand Governance configuration | On config change |

---

## Outputs

| Output | Destination | Frequency |
|--------|------------|-----------|
| Prioritized opportunity list (top 20) | Content Opportunity module UI | Daily refresh |
| Trending topic alerts (fast-moving signals) | In-app notification + Slack | Real-time when triggered |
| Competitor gap report | Analytics dashboard | Weekly |
| Refresh candidates list (decaying content) | Content Refresh Agent queue | Weekly |

---

## Scoring Model

Each opportunity scored out of 100:
- **SEO Demand (25 pts):** Monthly search volume × (1 / keyword difficulty)
- **GEO Gap (30 pts):** AI citation gap — competitor cited by AI, brand not cited
- **Brand Alignment (20 pts):** Topic relevance to approved messaging pillars
- **Content Velocity (15 pts):** Rate of new content being published in this topic cluster (higher = more active)
- **Freshness Requirement (10 pts):** How time-sensitive the topic is (penalizes evergreen content already covered)

---

## Quality Controls

- Topics outside approved scope are filtered before surface (uses brand guidelines to scope)
- Minimum opportunity score of 40 before a topic is surfaced
- Duplicate detection: will not resurface an opportunity within 30 days if no action taken

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Opportunity queue size | 20 | 10–50 |
| Minimum opportunity score | 40 | 20–80 |
| Trend velocity threshold (for alerts) | +50% week-over-week | 20–200% |
| Competitor domains to monitor | Team-configured | Up to 10 |
| Topic scope keywords | Team-configured | Required |
