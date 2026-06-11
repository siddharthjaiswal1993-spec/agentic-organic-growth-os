# GitHub Portfolio Summary: Agentic Organic Growth OS

**Author:** Siddharth Jaiswal
**Type:** Independent product strategy and prototype project

---

## Why I Built This

Organic growth is one of the highest-leverage, most under-tooled functions in modern B2B marketing. Teams routinely invest significant budget in content and SEO, but the strategy-to-execution loop is slow (6–8 weeks from insight to published content), the measurement is incomplete (attribution rarely makes it to pipeline), and the new challenge of AI search visibility (GEO) has outpaced the available tooling.

I built this project to explore what a purpose-built platform for this problem space would look like, using AI-native design principles — not AI as a feature bolt-on, but as the primary orchestration layer.

---

## What Product Problems This Explores

1. **GEO measurement gap:** Most teams cannot systematically measure their brand's presence in AI-generated answers. This is a growing blind spot as AI search tools capture more of the research journey.

2. **Signal-to-action latency:** The time from "we should create content about this" to a published, reviewed asset is too long. Agentic automation of the research and brief phases is one of the most tractable ways to compress this.

3. **In-workflow governance:** Brand voice, fact accuracy, and legal compliance are checked at the end of the production process, creating rework cycles. Building governance into the workflow — before a human reviewer even sees a draft — is a structural improvement.

4. **Revenue attribution opacity:** Content teams struggle to demonstrate revenue impact. Multi-touch attribution connected to CRM pipeline data is technically available but rarely implemented for organic content.

---

## What AI-Native Capabilities This Demonstrates

- **Agent orchestration:** 12 coordinated agents with defined scopes, contracts, and HITL gates
- **Retrieval-augmented generation:** Content briefs grounded in approved sources, not model memory
- **Confidence scoring:** Every agent output includes a composite confidence score
- **Governance-as-workflow:** Brand voice and fact-check scoring embedded in the production loop
- **Audit trail design:** Immutable record of every agent action and human decision
- **Autonomy calibration:** Different autonomy levels (Inform / Recommend / Draft / Execute) per risk level

---

## How This Reflects Principal PM Thinking

- **User-first:** All platform design decisions start from a job-to-be-done, not a feature idea
- **Strategic clarity:** The product strategy memo articulates a clear market shift (SEO to AI discovery) and positions the product against a specific structural opportunity
- **Risk-first design:** The governance framework was designed before the feature list — because enterprise AI requires trust before adoption
- **Metrics as a discipline:** The metrics framework distinguishes product health (activation, workflow completion), outcome impact (AI visibility lift, pipeline), and AI quality (hallucination rate, human acceptance rate) — and ties them to a North Star composite
- **Conceptual honesty:** The project is framed as a prototype and concept throughout — claims are measured, outcomes are hypothesized, validation is explicitly called out as a next step

---

## What I Would Validate with Real Customers

1. **Does the GEO visibility dashboard surface insights teams would change behavior based on?** A team that sees their 12% citation share vs. competitors' 43% should change their content investment. Would they? A 4-week design partner test with 3 organic growth teams would answer this.

2. **What is the actual acceptance rate for AI-generated content briefs?** The hypothesis is >70%. The real number — and where the gaps are by topic cluster — would inform how much human editing is needed and where to improve agent quality.

3. **Is the governance layer fast enough to not create a new bottleneck?** If governance review takes 5 minutes and adds confidence, teams will use it. If it takes 30 minutes and generates noisy false positives, it becomes friction. Calibration work with real brand guidelines is required.

4. **Who is the real economic buyer?** The product is positioned at Head of Organic Growth, but the economic buyer may be the VP Marketing or CMO. Understanding who controls the budget and what their primary buying trigger is would refine the GTM strategy.

---

## What I Would Build Next

1. **Live GEO tracking on 3 query clusters for a real team** — to validate the hypothesis that seeing the visibility gap changes investment decisions

2. **Brief quality A/B test** — compare a team's existing brief process vs. agent-generated briefs on: time to approve, edit distance, content quality score at publish

3. **Governance calibration sprint** — work with a real brand team to configure voice guidelines and run 20 drafts through the governance layer; measure precision and recall of flags

4. **Attribution plumbing proof of concept** — connect GA4 + Salesforce pipeline data for one customer and demonstrate content-influenced pipeline in a report

---

## Project Scope

This is an independent product strategy and prototype project. It is not affiliated with any company or employer. All market data referenced in documentation is drawn from publicly available research and analyst reports. All data in the prototype is synthetic mock data created for demonstration purposes only.
