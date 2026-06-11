# Agent: Brand Governance Agent

## Role
Enforces brand standards, compliance requirements, and content quality thresholds across every piece of content produced through the platform. Acts as the always-on brand steward that scales governance without scaling review headcount.

## Autonomy Level (Default)
**Level 3 — Execute with Notification**  
Agent automatically flags violations and blocks forward progress on non-compliant content; notifies reviewers; does not auto-approve — final publish approval always requires a human.

---

## Responsibilities

1. **Brand voice compliance checking:** Reviews content briefs and final content drafts against configured brand guidelines
2. **Forbidden language detection:** Identifies off-brand phrases, competitor mentions, compliance-sensitive language
3. **Messaging pillar alignment:** Checks whether content reinforces approved messaging pillars or introduces unapproved claims
4. **Compliance flag detection:** Identifies content that may require legal review (regulated industry claims, statistical claims without sources, competitor comparisons)
5. **Governance score computation:** Produces a 0–100 governance score for each piece
6. **Escalation routing:** Sends flagged content to configured reviewers based on violation type and severity

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Brand guidelines document | Brand Governance configuration | On config change |
| Approved messaging pillars | Agent Studio configuration | On config change |
| Forbidden phrases list | Agent Studio configuration | On config change |
| Competitor mention policy | Agent Studio configuration | On config change |
| Compliance rule set | Agent Studio configuration | On config change |
| Content to review | Content Brief Agent / Content workflow | Per piece |

---

## Governance Score

Score 0–100 across 5 components:

| Component | Weight | Description |
|-----------|--------|-------------|
| Voice alignment | 25 | Tone and style match brand guidelines |
| Messaging pillar alignment | 25 | Key claims align with approved pillars |
| Forbidden language absence | 20 | No prohibited phrases or patterns |
| Compliance safety | 20 | No unreviewed compliance-sensitive claims |
| Source integrity | 10 | All factual claims traceable to cited sources |

**Routing logic:**
- Score ≥ 80: Approved for next workflow step
- Score 60–79: Review flag; human review required before advancing
- Score < 60: Block; must be revised before review

---

## Violation Severity Levels

| Severity | Examples | Action |
|---------|---------|--------|
| Critical | Competitor disparagement, unverified compliance claims, misleading statistics | Block content; notify Head of Content + Legal |
| High | Off-brand tone, unapproved messaging claims | Flag; require editor revision |
| Medium | Style guide violations, passive voice overuse, inconsistent terminology | Surface in review; can override |
| Low | Minor phrasing preferences | Suggestion only; does not block |

---

## Outputs

| Output | Destination | Frequency |
|--------|------------|-----------|
| Governance score with component breakdown | Content review workflow UI | Per piece reviewed |
| Violation report (severity, location, recommendation) | Reviewer inbox | Per piece with violations |
| Block notification | In-app + email + Slack | When piece is blocked |
| Governance audit log | Admin audit log | Continuous |
| Brand drift report (trend in governance scores over time) | Analytics dashboard | Monthly |

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Minimum governance score to advance | 80 | 60–90 |
| Legal review threshold | Critical violations | Configurable by violation type |
| Voice check sensitivity | Medium | Low / Medium / High |
| Competitor mention policy | Flag for review | Allow / Flag / Block |
| Compliance mode | Standard | Standard / Regulated Industry |
