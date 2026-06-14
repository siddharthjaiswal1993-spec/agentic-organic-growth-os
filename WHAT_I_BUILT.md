# What I Built — Agentic Organic Growth OS

---

## Repository Structure

| File/Folder | Contents |
|---|---|
| `README.md` | Platform overview, agent architecture, prototype setup |
| `GITHUB_PORTFOLIO_SUMMARY.md` | High-level project summary |
| `AGENT_ARCHITECTURE.md` | Detailed 12-agent design with coordination model |
| `AI_NATIVE_STRATEGY.md` | AI-native product strategy and differentiation thesis |
| `DEMO_SCRIPT.md` | Structured demo walkthrough |
| `METRICS_FRAMEWORK.md` | Product health, outcome, and AI quality metrics |
| `PRODUCT_REQUIREMENTS.md` | Functional requirements across all platform modules |
| `PRODUCT_STRATEGY.md` | GTM strategy, positioning, and market thesis |
| `PROJECT_OVERVIEW.md` | Comprehensive project overview |
| `RISK_AND_GOVERNANCE.md` | AI governance model and risk framework |
| `ROADMAP.md` | Phased roadmap from prototype to production |
| `SYSTEM_ARCHITECTURE.md` | Technical architecture and data flow |
| `docs/` | Agent docs, product docs, and strategy docs |
| `prompts/` | Agent system prompts (content brief agent, etc.) |
| `prototype/` | React prototype demonstrating the platform concept |

---

## Standard Portfolio Documents

| File | Contents |
|---|---|
| `PORTFOLIO_AUDIT.md` | Honest evaluation of completeness, strengths, and what's missing |
| `PRODUCT_THESIS.md` | The core bet, problem framing, and strategic rationale |
| `WHAT_I_BUILT.md` | This file |
| `OUTCOME_MODEL.md` | Business outcomes, success metrics, and how value is measured |
| `AI_PRODUCT_JUDGMENT.md` | AI-specific product decisions and the reasoning behind them |

---

## 12 Specialised Agents

| Agent | Purpose | Risk Level |
|---|---|---|
| Market Research | Detect demand signals and topic trends | Low |
| SEO Strategy | Identify organic search gaps and keyword opportunities | Low |
| GEO Visibility | Track brand presence in AI-generated answers | Medium |
| Content Opportunity | Prioritise content opportunities by impact and confidence | Low |
| Content Brief | Generate structured, evidence-backed briefs | Medium |
| Expert Matching | Match briefs to qualified subject matter experts | Low |
| Brand Governance | Score content against brand voice and policy | Medium |
| Citation & Fact-Check | Validate claims, sources, and factual accuracy | High |
| Content Refresh | Detect decay and recommend updates to existing content | Low |
| Performance Analyst | Attribute content to pipeline and revenue | Low |
| Executive Reporting | Compile executive summaries and insights | Medium |
| Growth Sprint Planner | Generate prioritised sprint plans | Medium |

---

## Key Design Decisions Encoded in the Docs

**Citation & Fact-Check Agent as highest-risk** — governance agents run before publishing, not after. The ordering is a product decision that reflects the actual risk of publishing unchecked content.

**GEO tracking as a first-class module** — AI search visibility is tracked alongside traditional SEO. This reflects a bet that AI-generated answers will become a primary traffic source, and that visibility in those answers requires different measurement and optimisation.

**Expert matching as a human-in-the-loop moment** — expert review is not a quality gate bolted on after AI production; it is a workflow step where human domain expertise is applied at the right point in the process.
