# Workflow: Governance Review

## Trigger
A content draft is submitted by a writer or expert contributor for review.

## User Goal
Ensure every content asset passes brand voice, factual accuracy, and citation standards before a human reviewer sees it — reducing review time and revision cycles.

---

## Step-by-Step Journey

**Step 1: Draft Submitted**
- Writer or contributor submits draft from within the platform (or via document upload)
- System records submission timestamp and triggers governance pipeline

**Step 2: Parallel Governance Checks**
Both agents run simultaneously:

*Brand Governance Agent:*
- Scores draft against brand voice guidelines (0–100 per dimension)
- Flags prohibited language
- Validates CTA language and positioning claims
- Checks tone alignment per audience
- Produces: brand voice score + specific line-level flags

*Citation & Fact-Check Agent:*
- Extracts all factual claims
- Matches each claim to a source record
- Verifies source actually supports the claim
- Flags: unsupported claims, incorrect attributions, outdated data (>24 months)
- Produces: hallucination risk score + claim verification table

**Step 3: Governance Score Computed**
- System computes composite governance score from both agents
- Score determines routing:
  - Score ≥80, no critical flags → **Auto-advance to Approval Queue** with notification
  - Score 65–79, minor flags → **Route to reviewer with "Review Required" status**
  - Score <65, significant flags → **Route to reviewer with "Major Revision Required" status**
  - Any legal trigger → **Route to Legal Reviewer immediately; block advancement**

**Step 4: Reviewer Receives Governance Summary**
- Head of Content or Brand Lead receives notification
- Governance review screen shows:
  - Composite score with breakdown
  - Specific flags with line references and suggested fixes
  - Hallucination risk score with flagged claims
  - Legal trigger status

**Step 5: Reviewer Acts**
- **Resolve flags:** Reviewer acknowledges each flag (accept / revise / override with reason)
- **Request revision:** Reviewer sends specific revision guidance to writer
- **Approve:** If all critical flags resolved, reviewer approves for publishing

**Step 6: Audit Record Created**
- Every governance decision is logged: who reviewed, what was flagged, what was decided
- Governance score at approval time is permanently stored with the content asset

---

## Agent Involvement

| Step | Agent | Action |
|------|-------|--------|
| 2 | Brand Governance Agent | Voice scoring + flag generation |
| 2 | Citation & Fact-Check Agent | Claim validation + hallucination scoring |
| 3 | Orchestrator | Score routing logic |

## Human Decision Points

| Decision | Owner | Required Action |
|---------|-------|----------------|
| Flag resolution | Brand Lead / Head of Content | Resolve each governance flag |
| Legal review | Legal Reviewer | Clear legal trigger before advancement |
| Final approval | Head of Content | Explicit approval action required |

---

## Data Needed
- Brand voice guidelines (configured in Settings)
- Prohibited language list
- Approved source index
- Legal trigger ruleset (configured by team)

## Output
- Governance score (0–100) with breakdown
- Resolved flag record
- Approved content ready for publishing
- Audit trail entry

## Success Metric
- % of drafts that pass governance on first submission (target: >65%, improving to >80% by Month 6)
- Time from draft submission to governance approval: <24 hours (target)
- Legal escalation rate: <5% of all content
