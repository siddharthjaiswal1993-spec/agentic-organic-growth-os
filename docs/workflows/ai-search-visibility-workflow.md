# Workflow: AI Search Visibility Monitoring

## Trigger
Scheduled (daily or weekly per query cluster) or manually triggered by user.

## User Goal
Know, systematically and at scale, where the brand is present and absent in AI-generated answers — compared to competitors — across every target query cluster.

---

## Step-by-Step Journey

**Step 1: Query Cluster Configuration**
- SEO/GEO Lead or strategist defines query clusters in Settings → Query Clusters
- Each cluster: 5–50 representative queries that map to a topic or intent
- Configuration: brand name and variants, top 3 competitors, target AI platforms

**Step 2: Scheduled GEO Sampling**
- GEO Visibility Agent samples AI answers for each query at configured frequency
- For each sample: records whether brand is cited, which competitor is cited, which sources are cited, and the full answer text
- Sample size per query: configurable (default: 5 samples per query per run)

**Step 3: Signal Processing**
- Agent aggregates sample results into per-cluster scores
- Computes: brand AI visibility score, competitor citation share, source citation inventory
- Flags: clusters where brand visibility dropped >10% since last run
- Flags: clusters where competitor citation share exceeded brand by >30%

**Step 4: Dashboard Update**
- AI Search Visibility dashboard refreshes with new data
- Trend lines updated (14-day and 30-day)
- Change alerts surfaced in notification feed

**Step 5: Opportunity Detection**
- Content Opportunity Agent evaluates new visibility data
- Identifies query clusters with: high search volume + low brand AI visibility + competitor advantage
- These become new opportunity candidates in the Growth Opportunities backlog

**Step 6: Executive Summary Update**
- Weekly: GEO visibility data is included in the Executive Reporting Agent's weekly summary
- Changes of >5% (positive or negative) in overall AI visibility score are flagged as highlights

---

## Agent Involvement

| Step | Agent | Action |
|------|-------|--------|
| 2 | GEO Visibility Agent | AI platform sampling, result recording |
| 3 | GEO Visibility Agent | Score computation, change detection |
| 5 | Content Opportunity Agent | Gap-to-opportunity conversion |
| 6 | Executive Reporting Agent | Weekly summary compilation |

## Human Decision Points

| Decision | Owner | Required Action |
|---------|-------|----------------|
| Query cluster configuration | SEO/GEO Lead | Initial setup and quarterly review |
| Opportunity activation | Head of Organic Growth | Approve gap opportunities for backlog |
| Response to visibility drop alert | SEO/GEO Lead | Investigate and decide whether to trigger content response |

---

## Data Needed
- Query cluster definitions (team-configured)
- AI platform API access (ChatGPT, Gemini, Perplexity, Claude)
- Google Search Console (for SERP data alongside GEO)
- Historical sampling records (for trend computation)
- Competitor domain list

## Output
- AI visibility score per cluster (trend + current)
- Competitor citation gap by cluster and platform
- Source citation inventory
- New opportunities surfaced in backlog
- Visibility alerts in notification feed

## Success Metric
- Sample reliability: ≥85% of scheduled runs complete successfully
- Time to detect a significant visibility drop (>15%): within 48 hours of the change
- % of visibility gap opportunities that result in a content action within 30 days
