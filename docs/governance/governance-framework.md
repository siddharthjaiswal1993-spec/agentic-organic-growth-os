# Governance Framework

## Purpose

Every piece of content produced through the platform carries the brand's name. The governance framework defines how the platform ensures that AI-assisted content meets the brand's quality, accuracy, compliance, and voice standards before it reaches an audience.

Governance is not a bottleneck — it is a speed enabler. A team without governance spends time manually reviewing every piece. A team with well-configured governance delegates routine checking to agents and focuses human judgment on the edge cases that actually require it.

---

## Governance Principles

**1. Govern at the brief, not just the draft.**  
Most governance errors are preventable at brief generation, not at final review. Brand guidelines, approved sources, and messaging constraints are embedded in the brief so the expert contributor works within guardrails from the start.

**2. Human approval required at every forward gate.**  
No content advances from one stage to the next without explicit human approval:
- Brief → Expert: Head of Content must approve
- Expert review complete → Governance review: auto-triggered, but human required to advance
- Governance reviewed → Publish: Final approver (configured by team)

**3. Automate routine checks; escalate genuine edge cases.**  
Forbidden phrase detection, source freshness checks, broken link detection — these are automatable and run automatically. Competitive claims, compliance-sensitive copy, and brand-sensitive judgment calls are escalated to human reviewers, not auto-resolved.

**4. Full audit trail, always.**  
Every agent action, every human approval, every revision is logged with timestamp, user, and rationale. The audit trail cannot be modified after the fact.

**5. Trust is earned incrementally.**  
Agents start at Level 2 (Suggest with Review). Promotion to Level 3+ is only available after 90 days of tracked accuracy in a given task type, and requires explicit admin opt-in.

---

## Content Review Workflow

```
Opportunity Selected
        ↓
Brief Generated (Content Brief Agent)
        ↓
Brand Pre-Check (Brand Governance Agent) ← auto
        ↓
[Human: Head of Content approves brief]
        ↓
Expert Assigned + Brief Delivered
        ↓
Expert Completes Review
        ↓
Citation & Fact-Check (Citation Agent) ← auto
Brand Governance Review (Brand Governance Agent) ← auto
SEO/GEO Optimization Check (SEO Strategy + GEO Agents) ← auto
        ↓
[Human: Editor / Content Strategist reviews all agent reports]
        ↓
[Human: Head of Content or Final Approver approves publish]
        ↓
Published
        ↓
Performance tracking begins (Performance Analyst Agent) ← auto
```

---

## Governance Gate Definitions

| Gate | Description | Who Approves |
|------|-------------|-------------|
| Brief Approval | Brief has passed brand pre-check; ready for expert | Head of Content |
| Expert Delivery | Expert selection confirmed; package assembled | Content Ops or Head of Content |
| Post-Expert Governance | All agent checks complete; violations resolved | Content Strategist (minor) / Head of Content (high severity) |
| Final Publish Approval | All reviews complete; governance score ≥ threshold | Configured final approver |

---

## Violation Response Protocol

| Severity | Definition | Response |
|---------|-----------|---------|
| Critical | Competitor disparagement, unverified compliance claim, misleading data | Block publish; notify Head of Content + Legal; require explicit override |
| High | Off-brand messaging, unapproved claims, attribution errors | Block publish; require specific revision and re-review |
| Medium | Style guide violations, suboptimal structure | Flag for editor review; can approve with acknowledgment |
| Low | Suggestions, preferences | Surface in review view; does not block |

---

## Compliance Modes

**Standard Mode** (default): Brand voice, messaging, source quality enforcement.

**Regulated Industry Mode** (configurable): Adds:
- HIPAA-sensitive language detection (healthcare)
- Financial advice disclaimer requirements (finance)
- Legal claim review requirement (legal services)
- Expanded source freshness requirements

---

## Override Policy

Any governance block can be overridden by an admin. Overrides are:
- Permanently logged with justification text (required)
- Surfaced in monthly governance audit report
- Flagged if override rate exceeds 10% in any category (review governance rules)
