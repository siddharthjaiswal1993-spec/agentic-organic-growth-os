# Workflow: Performance Intelligence and Attribution

## Trigger
Continuous (nightly batch) for routine tracking; weekly for team reporting; monthly for attribution reporting.

## User Goal
Understand which content is performing, why it's performing (or not), and how it connects to pipeline and revenue — without manually pulling data from multiple tools.

---

## Step-by-Step Journey

**Step 1: Nightly Performance Sync**
- Performance Analyst Agent syncs data from: Google Search Console (rankings, impressions, clicks), GA4 (sessions, engagement, conversions), AI visibility monitor (citation presence), CRM (if connected, pipeline touches)
- Data normalized and stored per content asset

**Step 2: Decay Detection**
- Agent computes composite performance score for each published asset
- Flags assets where score dropped >20% over 30 days: decay alert generated
- Decay alerts queued for Content Refresh Agent review (next workflow)

**Step 3: Attribution Computation (Weekly)**
- For accounts in CRM that converted or progressed pipeline stages, attribution model traces back organic content touches
- Multi-touch model distributes credit across touchpoints
- Content-influenced pipeline $ updated in Performance dashboard

**Step 4: Weekly Performance Report**
- Performance Analyst Agent compiles weekly digest:
  - Top 5 performing pieces (traffic, ranking gains, AI visibility gains)
  - Bottom 5 pieces (decay, ranking drops)
  - Content-influenced pipeline summary
  - Platform-assisted vs. non-platform content comparison
- Report delivered to Head of Content and Head of Organic Growth via notification and email

**Step 5: Monthly Attribution Report**
- Deeper attribution analysis with quarter-to-date view
- Board-ready summary chart: organic content investment vs. pipeline influenced
- Exported to PDF / Slides format for executive distribution
- Executive Reporting Agent incorporates into monthly executive summary

---

## Output
- Real-time performance scores per content asset
- Weekly performance digest
- Monthly attribution report
- Decay alerts feeding into Content Refresh Agent queue

## Success Metric
- % of published platform-assisted content with measurable traffic lift within 60 days: >70%
- Attribution data completeness: >80% of content-influenced pipeline touchpoints captured
- Weekly report delivery on time: 100% (automated; no human assembly required)
