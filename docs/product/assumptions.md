# Assumptions and Hypotheses: Agentic Organic Growth OS

This document captures the key assumptions underlying the platform concept and the validation approach for each.

---

## Market Assumptions

| # | Assumption | Risk if Wrong | Validation Approach |
|---|-----------|--------------|-------------------|
| M1 | B2B marketing teams are aware of GEO as a strategic problem and allocating budget to address it | Low demand for GEO tooling; harder to sell | 10 discovery interviews with Head of Organic Growth / VP Marketing |
| M2 | The AI search visibility gap (between SERP rank and AI citation presence) is large enough to motivate action | Product solves a problem teams don't feel urgently | Show prospect their own citation share in a live demo; observe reaction |
| M3 | Teams are willing to pay for AI visibility data as a standalone dashboard before full workflow integration | Can't get to revenue without building full platform | Offer Horizon 1 dashboard as free trial; convert on workflow upsell |
| M4 | The GEO measurement problem remains unsolved by major platforms (Semrush, HubSpot) for 18+ months | Major platform ships GEO feature; erodes differentiation | Monitor competitor roadmaps quarterly; have a "what if Semrush ships GEO" contingency plan |

---

## Product Assumptions

| # | Assumption | Risk if Wrong | Validation Approach |
|---|-----------|--------------|-------------------|
| P1 | Teams will accept AI-generated briefs with >70% approval rate (without major revision) | Brief quality is too low; teams abandon agent | Design partner program: track edit distance and time-to-approve on first 50 briefs |
| P2 | Governance scoring reduces brand review time by ≥40% | Governance layer creates new friction instead of reducing existing friction | A/B test: one team with governance layer vs. one without; measure review time per piece |
| P3 | Expert contributors are willing to work within a platform rather than email/Google Docs | Expert adoption is low; coordination still happens outside platform | Design expert experience as part of design partner program; track contribution completion rate |
| P4 | Content teams trust the fact-check agent enough to reduce their manual verification time | Teams re-verify everything anyway; no time saved | Track correlation between hallucination risk score and human override rate over time |

---

## Technical Assumptions

| # | Assumption | Risk if Wrong | Validation Approach |
|---|-----------|--------------|-------------------|
| T1 | AI visibility can be sampled at sufficient scale (≥50 samples per cluster per week) to produce statistically reliable scores | GEO data is too noisy to be actionable | Run sampling study on 5 query clusters for 30 days before building the dashboard |
| T2 | LLM-based brief generation produces results consistent enough in quality to be commercially viable | High variance in brief quality creates support burden | Evaluate first 100 generated briefs against quality rubric before scaling |
| T3 | Brand voice scoring can be calibrated to match a specific team's standards with <2 hours of configuration | Brand governance produces too many false positives; teams ignore it | Configuration session with 3 design partners; measure flag accuracy before and after calibration |
| T4 | Multi-touch attribution connecting content to pipeline is achievable with standard CRM + GA4 integration | Attribution is always incomplete; value can't be proven | Pilot with 2 design partners who have clean CRM + analytics data; validate before building attribution module |

---

## Business Assumptions

| # | Assumption | Risk if Wrong | Validation Approach |
|---|-----------|--------------|-------------------|
| B1 | Teams experiencing the platform value in Horizon 1 (intelligence) will upgrade to Horizon 2 (agentic workflow) | Low upsell rate; revenue model requires full workflow adoption | Track dashboard → workflow conversion rate in first cohort |
| B2 | The economic buyer (VP Marketing / CMO) is different from the primary user (Head of Organic Growth / SEO Lead) | Misaligned sales motion; selling to user who doesn't control budget | Test both top-down (CMO-first) and bottom-up (team lead-first) GTM in design partner cohort |
| B3 | Annual contracts are achievable from the first cohort | Month-to-month creates revenue instability | Price annual contracts at meaningful discount vs. monthly; pilot commitment from design partners |

---

## Open Questions

See `/docs/product/open-questions.md` for a full list of unresolved product questions.
