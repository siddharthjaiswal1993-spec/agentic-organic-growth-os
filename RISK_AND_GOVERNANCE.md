# Risk and Governance Framework: Agentic Organic Growth OS

---

## Risk Overview

An AI-native content platform introduces risks that traditional software does not. The governance framework must be designed to catch these risks before they reach external publication, not after.

This framework organizes risks into seven categories, defines human review requirements, and specifies the approval matrix for content at different risk levels.

---

## Risk Category 1: AI Hallucination

**Risk:** AI agents generate plausible-sounding but factually incorrect claims, statistics, or source attributions.

**Severity:** Critical for external content

**Mitigations:**
- Citation & Fact-Check Agent validates every factual claim against the approved source index before content reaches human review
- Claims that cannot be grounded to a source are flagged as "unverified" and require explicit human resolution
- Hallucination risk score is displayed on every draft (0–100; >20 = mandatory human review of all flagged claims)
- No content with unresolved hallucination flags can advance to the Approved stage

**Residual risk:** The Fact-Check Agent can miss claims that require domain expertise to evaluate. Expert reviewer is responsible for validating domain-specific claims.

---

## Risk Category 2: Brand Safety

**Risk:** Content contains off-brand language, prohibited topics, inconsistent positioning, or inappropriate tone.

**Severity:** High

**Mitigations:**
- Brand Governance Agent scores every draft against the team's brand voice guidelines before human review
- Prohibited language list is maintained by the Brand Governance team and updated in the platform
- Brand voice score below 65/100 triggers mandatory human review with specific flags
- Any content mentioning competitors requires a dedicated legal-review flag

**Process requirement:** Brand governance settings must be reviewed and confirmed by the Brand/Communications Lead at least quarterly.

---

## Risk Category 3: Legal and Compliance

**Risk:** Content makes unsubstantiated claims, contains regulated language (financial, medical, legal), or reproduces third-party content without appropriate attribution.

**Severity:** Critical for regulated industries

**Mitigations:**
- Legal review flag is automatically triggered for content containing: health claims, financial performance claims, legal advice language, government/regulatory citations, or content from regulated industries
- Legal review flag requires manual clearance by a designated reviewer before content can be approved
- Copyright check: AI drafts are checked for excessive similarity to source materials (>10% verbatim similarity triggers a flag)

**Enterprise configuration:** Teams in regulated industries (healthcare, financial services, legal) can configure additional legal triggers in Settings > Governance > Legal Policy.

---

## Risk Category 4: Source Reliability

**Risk:** Content cites sources that are unreliable, biased, outdated, or of low authority.

**Severity:** Medium-High

**Mitigations:**
- Approved source index is curated by the team; only index-approved sources can be used in automated brief generation
- Source authority score is displayed per citation (based on domain authority and recency)
- Citations older than 24 months trigger a "source freshness" flag requiring confirmation
- Sources flagged as "low authority" (<40 domain authority) require explicit human confirmation to use

**Process requirement:** Teams should review and update their approved source index quarterly.

---

## Risk Category 5: Over-Automation

**Risk:** Teams over-rely on agent outputs, reducing human judgment and producing a content library that is generic, predictable, and fails to differentiate.

**Severity:** Medium — strategic/product risk

**Mitigations:**
- Platform design maintains human approval gates at every content decision point
- Edit distance is tracked: if human edits consistently fall below 0.05 (near-zero edits), the system flags "low engagement with content review" and recommends a governance policy review
- Expert reviewer is mandatory for any piece of content that will be attributed to an expert or used for competitive comparison queries
- Growth Sprint Planner provides multiple scenario options, not just a single recommendation, to encourage strategic thinking

---

## Risk Category 6: Attribution and Measurement

**Risk:** Over- or under-attribution of revenue to organic content; misleading executive reporting.

**Severity:** Medium — trust risk with leadership

**Mitigations:**
- Attribution model methodology is disclosed in every report
- Attribution reports distinguish between "assisted" and "primary" touch; no "influenced ARR" claim without defined methodology
- Attribution model can be configured by the team; default is time-decay multi-touch
- Pipeline attribution requires CRM integration to be active; platform does not estimate pipeline without data

---

## Risk Category 7: Data Privacy

**Risk:** Platform ingests customer or personal data through integrations (CRM, analytics) that should not be exposed in agent prompts or stored in retrieval indexes.

**Severity:** High for enterprise customers

**Mitigations:**
- CRM integration ingests only anonymized pipeline stage and content interaction data — no personal contact data
- PII detection runs on all ingested data; flagged PII is quarantined before entering any agent context
- User data from analytics is processed at the aggregate level; no individual session data is stored
- All data processed by LLM APIs uses contractually zero-retention API agreements (enterprise configuration)

---

## Human Review Requirements

| Content Type | Brand Governance Review | Fact-Check Review | Legal Review | Expert Review |
|-------------|------------------------|------------------|-------------|--------------|
| Informational blog post | Required | Required | Optional | Optional |
| Technical deep-dive | Required | Required | Optional | Required |
| Comparison / competitor content | Required | Required | Required | Required |
| Case study / customer story | Required | Required | Required | Required |
| Regulated industry content | Required | Required | Required | Required |
| Executive / board summary | Required | Required | Required | N/A |
| Product documentation | Required | Required | Optional | Recommended |

---

## Approval Matrix by Risk Level

| Risk Level | Governance Score | Action |
|-----------|----------------|--------|
| Low | 80–100, no flags | Auto-advance to approval queue; human reviews summary |
| Medium | 65–79, minor flags | Human reviews flags and decides; can approve with acknowledgment |
| High | 50–64, significant flags | Human must resolve all flags before approval is available |
| Critical | Below 50, critical flags | Content blocked from advancement; mandatory human review + revision |
| Escalated | Any legal flag | Assigned to designated legal reviewer; approval blocked until cleared |

---

## Audit Log Requirements

Every audit record must include:

- **Action type:** Agent output delivered / Human approval / Human override / Human rejection / Legal flag / Governance flag
- **Timestamp:** UTC timestamp to millisecond precision
- **Actor:** User ID (for human actions) or Agent ID + version (for agent actions)
- **Content ID:** Unique identifier for the content asset
- **Input state snapshot:** Full context provided to agent at time of execution
- **Output state snapshot:** Full agent output
- **Decision:** Approve / Edit + Approve / Reject / Escalate
- **Edit record:** If human edited agent output, diff is stored
- **Confidence score:** Agent confidence at time of output

Audit logs are write-once; no audit record can be modified after creation. Export available in JSON Lines format for SIEM integration.

---

## Enterprise Readiness Checklist

- [ ] SAML 2.0 / SSO integration available
- [ ] Role-based access control with defined roles (Admin, Editor, Reviewer, Viewer)
- [ ] SOC 2 Type II certification (V2 target — Month 12)
- [ ] Data processing agreement (DPA) available for enterprise contracts
- [ ] API rate limiting and abuse prevention
- [ ] EU data residency option for European customers
- [ ] GDPR-compliant data subject rights workflow
- [ ] Configurable data retention policies
- [ ] Immutable audit log with export capability
- [ ] Legal review workflow integration
- [ ] Incident response SLA: P0 (4-hour response), P1 (24-hour response)
