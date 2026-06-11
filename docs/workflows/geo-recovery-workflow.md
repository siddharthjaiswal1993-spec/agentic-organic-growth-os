# Workflow: GEO Recovery

## Trigger
GEO Visibility Agent detects a significant drop (>15%) in brand AI visibility for a query cluster, OR a competitor citation gap exceeds a configured threshold.

## User Goal
Understand why brand visibility dropped in AI answers for a key cluster and take a targeted content action to recover it.

---

## Step-by-Step Journey

**Step 1: Alert Generated**
- GEO Visibility Agent flags drop in cluster visibility
- Alert appears in notification feed: "AI visibility in [Cluster Name] dropped 22% — competitor now holds 47% citation share"
- Severity: P2 (significant) or P1 (critical, if affects top-revenue-linked cluster)

**Step 2: Root Cause Analysis**
- SEO/GEO Lead reviews the alert and opens the cluster detail
- System shows: citation share trend, source inventory change, competitor content activity
- Likely root causes (presented by system):
  - Competitor published new, more comprehensive content on this topic
  - A new authoritative source was added to AI training data (e.g., new Gartner/Forrester report)
  - Brand's existing content is outdated relative to new industry developments
  - A brand source previously cited was removed or significantly revised

**Step 3: Recovery Plan Generation**
- SEO/GEO Lead clicks "Generate GEO Recovery Plan"
- Content Opportunity Agent synthesizes: cluster analysis, gap sources, competitor content patterns, and brand's current content coverage
- Recovery plan includes:
  - Recommended content action: new deep-dive / existing refresh / structured data addition
  - Target sources to earn citations from
  - Recommended content format (guided by what AI platforms are citing in this cluster)
  - Estimated recovery timeline: 45–90 days typically

**Step 4: HITL Gate — Plan Review**
- SEO/GEO Lead reviews recovery plan
- Approves, modifies, or rejects
- Approved plan generates a high-priority opportunity in the Growth Opportunities backlog

**Step 5: Content Brief Generated**
- Approved recovery opportunity flows into content brief generation
- Brief is tagged as "GEO Recovery — High Priority"
- Expert review required flag is set

**Step 6: Performance Monitoring**
- After recovery content is published, GEO monitoring continues at higher frequency for this cluster (daily instead of weekly)
- Recovery is confirmed when AI visibility score returns to or exceeds pre-drop level
- System closes the recovery workflow and logs outcome

---

## Output
- GEO alert with root cause analysis
- Recovery plan with recommended content action
- High-priority content brief (if plan approved)
- Recovery confirmation (when visibility returns to baseline)

## Success Metric
- GEO recovery velocity: days from alert to AI visibility returning to baseline (target: ≤45 days)
- % of GEO alerts that result in a content action within 5 business days: >80%
