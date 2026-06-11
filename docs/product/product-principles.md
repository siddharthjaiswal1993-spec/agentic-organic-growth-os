# Product Principles: Agentic Organic Growth OS

These principles guide product decisions when trade-offs arise.

---

## 1. Trust Precedes Speed

We will not ship a feature that increases automation at the cost of trust. The value of this platform depends entirely on marketing teams trusting the AI outputs. A governance failure that causes a factual error to be published damages trust for months. Shipping more slowly to validate quality is the right trade-off.

**In practice:** New agent capabilities ship at autonomy level 1 (Inform) first. They graduate to higher autonomy only after 30+ days of usage data shows accuracy above threshold.

---

## 2. Humans Own the Decisions

Every consequential output of this platform — content published under a brand's name, a growth sprint plan, an executive report — is owned by a human. Agents research, draft, score, and recommend. Humans decide and approve.

**In practice:** Every content approval gate requires an explicit human action. There is no "auto-approve after 48 hours of silence" or passive approval mechanism.

---

## 3. Visibility Over Abstraction

When the platform does something, it shows its work. Scores have component breakdowns. Briefs cite sources. Governance flags reference specific lines. Agent task logs are accessible.

This transparency is not a feature — it is the foundation of how trust compounds.

**In practice:** Every AI output includes a confidence score and a "why" explanation. No black-box recommendations.

---

## 4. Solve the Full Loop, Not Just a Step

The platform's value is in closing the signal-to-attribution loop. A dashboard that shows visibility gaps but doesn't help close them is half a product. A brief generator that doesn't connect to governance and publishing is half a product.

**In practice:** Each new capability is evaluated against whether it improves the end-to-end loop, not just whether it's a good standalone feature.

---

## 5. Measure What Matters to the Business, Not the Platform

Platform success is measured by whether customers achieve better organic growth outcomes — not whether they use more features. AI visibility score improvement, content velocity, and content-influenced pipeline are the measures that matter.

**In practice:** Every product decision asks: "Does this help the customer improve their Organic Growth Score?" If the answer isn't clear, the feature goes back to definition.

---

## 6. Enterprise-Grade Governance Is Non-Negotiable

Any platform that handles external brand content must have enterprise-grade governance built in from the start. Retrofitting governance onto a platform designed without it is prohibitively expensive.

**In practice:** Audit trail, access controls, and governance workflows are V1 features, not V2 or V3.

---

## 7. Be Honest About Uncertainty

AI measurement of GEO (brand presence in AI-generated answers) is probabilistic, not deterministic. AI answers are non-deterministic; sampling is finite. The platform will be transparent about confidence intervals and limitations rather than presenting uncertain data as fact.

**In practice:** All GEO metrics are presented with confidence levels and sample sizes visible. No metric is presented without context about what it does and doesn't measure.
