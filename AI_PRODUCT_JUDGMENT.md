# AI Product Judgment — Agentic Organic Growth OS

---

## Decision 1: Citation & Fact-Check Agent is the highest-risk, highest-priority agent

**What:** The Citation & Fact-Check Agent is designated as the highest-risk agent in the platform and runs as a mandatory gate before any content reaches publishing.

**Why:** Marketing content that contains a fabricated statistic, a misattributed quote, or an inaccurate claim damages brand credibility in ways that are very difficult to recover from. AI-generated content has a well-known tendency to fabricate plausible-sounding citations. In a content platform, this is not an edge case risk — it is a primary risk that affects every piece of AI-assisted content.

Positioning this agent as the highest-risk gate forces governance to be first-class in the platform architecture. It is not a post-publication alert; it is a pre-publication requirement. The ordering reflects the actual risk hierarchy.

**What this reflects:** Risk classification in AI systems should drive architecture decisions. High-risk agents get more restrictive autonomy settings, mandatory human review, and earlier placement in the production pipeline — not the same pipeline position as low-risk agents.

---

## Decision 2: GEO tracking alongside traditional SEO

**What:** AI search citation tracking (ChatGPT, Perplexity, Gemini, Google AI Overviews) is a first-class data source alongside traditional search analytics.

**Why:** A marketing platform built today that optimises only for traditional search results will be structurally obsolete within 2–3 years as AI-generated answers become the primary discovery surface for B2B research. Designing GEO measurement in from the start — rather than retrofitting it — determines whether the platform is positioned for the current moment or the next one.

This is an architectural bet: AI search visibility will matter enough to pay for measurement infrastructure. The platform can be right or wrong about this bet. Making it explicit is the correct product discipline.

**What this reflects:** Platform-level bets should be made explicitly and encoded in the architecture. Implicit bets — features that assume a future state without acknowledging the assumption — are harder to validate and harder to reverse.

---

## Decision 3: Expert matching as a human-in-the-loop inflection point

**What:** The platform explicitly designs expert review as a human-in-the-loop moment in the production workflow, not as an optional quality enhancement.

**Why:** B2B content in regulated or technical domains (healthcare, legal, financial services, enterprise software) requires domain expertise that AI cannot credibly replicate in all cases. Expert review is not a crutch that gets removed when the AI improves — it is a quality signal that differentiates AI-assisted expert content from pure AI generation.

The product value of expert review is not just accuracy — it is attributability. "This article was reviewed by [expert name, credentials]" is a content asset that AI-generated-only content cannot produce. Expert matching as a product feature enables a quality tier that has genuine B2B marketing value.

**What this reflects:** Human-in-the-loop design should consider the quality signal value of human participation, not just the safety value. Some use cases are improved by having humans in the loop even when AI accuracy is high, because the human presence itself is part of the product value.

---

## Decision 4: Performance attribution as a design constraint, not a reporting feature

**What:** The content-to-pipeline attribution model is designed into the platform data model, not added as a reporting layer after the fact.

**Why:** Most content platforms track publication and traffic. Attribution to pipeline requires connecting content consumption events to CRM opportunity data — a connection that requires a shared data model between the content platform and the CRM. Building this connection after the fact is technically complex and produces inconsistent attribution.

Designing the attribution model in from the start — what events to track, what the UTM scheme looks like, how to handle multi-touch attribution — means the platform produces defensible attribution data from the first piece of published content, not after a six-month retrospective integration project.

**What this reflects:** Measurement design is a product decision, not a post-launch analytics decision. If the product promise is "connects content to revenue," the platform must be designed to fulfill that promise from day one.
