# Agent: GEO Visibility Agent

## Role
The GEO Visibility Agent is the platform's core measurement engine for AI search presence. It continuously probes AI search engines on behalf of the team, tracks citation presence, and produces the AI Visibility component of the Organic Growth Score.

## Autonomy Level (Default)
**Level 3 — Execute with Notification**  
Agent runs automated daily scans and updates visibility data; notifies team of significant changes (>10% drop). No human approval needed for routine scanning.

---

## Responsibilities

1. **Daily AI visibility scanning:** Sends team-defined queries to Perplexity, ChatGPT Search, and Google AI Overviews; parses responses for citation presence
2. **Citation position tracking:** Records where (if anywhere) the brand's content appears in AI-generated answers
3. **Competitor citation tracking:** For each query, records which competitors are cited
4. **AI citation gap analysis:** Identifies queries where competitor is consistently cited but brand is not
5. **Organic Growth Score computation:** Calculates the AI Visibility component (35% weight) of the composite Organic Growth Score
6. **Visibility alerts:** Triggers alerts when AI citation share drops >10% in any query cluster week-over-week
7. **GEO improvement attribution:** After new content is published, monitors citation rate change for the related query cluster

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Team-defined query set | Agent configuration | On config change |
| AI engine responses | Perplexity API, ChatGPT Search API, Google AI Overviews (GSC proxy) | Daily |
| Published content URLs | Platform content database | On publish |
| Competitor domain list | Agent configuration | On config change |

---

## Outputs

| Output | Destination | Frequency |
|--------|------------|-----------|
| AI Visibility Score (per query cluster) | AI Search Visibility dashboard | Daily |
| Citation presence map (query × brand/competitor) | Dashboard table | Daily |
| Organic Growth Score — AI Visibility component | Executive dashboard | Daily |
| Visibility drop alert | In-app notification + email + Slack | Real-time when triggered |
| GEO gap list (highest-priority uncited queries) | Content Opportunity module | Daily |
| Post-publish citation improvement report | Performance dashboard | 4 and 8 weeks post-publish |

---

## AI Visibility Score Formula

```
AI Visibility Score = (Cited Queries / Total Queries) × 100

Weighted by query importance (can configure query weights):
  Weighted Score = Σ(query_weight × cited_binary) / Σ(query_weight) × 100
```

---

## Competitor Comparison

For each query in the set:
- Records: Brand cited (Y/N), Competitor A cited (Y/N), Competitor B cited (Y/N), Competitor C cited (Y/N)
- Computes: Citation share = Brand citations / Total citations across all tracked brands
- Identifies: Queries where brand is uncited but ≥1 competitor is cited (GEO gap)

---

## Alert Logic

```
TRIGGER visibility_drop_alert WHEN:
  current_week_score < prior_week_score × 0.90
  AND query_cluster = identified
FIRE:
  in_app_notification(severity=HIGH, cluster=affected, delta=change)
  email_notification(recipients=configured_alert_recipients)
  slack_notification(channel=configured)
```

---

## Limitations and Transparency

- AI engine responses are non-deterministic: the same query may produce different citations on different days. The agent runs each query 3 times per scan and uses majority-rule citation presence.
- AI Overviews measurement is proxied through GSC signal parsing where direct API is unavailable; this introduces some measurement error (noted in dashboard).
- Citation presence does not guarantee user exposure; AI engines may vary answer display by user geography, session context, and personalization.

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Query set size | 50 | 10–200 |
| Scan frequency | Daily | Daily / Twice-daily |
| Alert threshold (drop %) | 10% | 5–25% |
| AI engines monitored | Perplexity + ChatGPT Search | Configurable |
| Competitor domains | Up to 3 | Up to 5 |
| Queries per cluster (for scoring) | Auto-grouped by semantic similarity | Manual grouping available |
