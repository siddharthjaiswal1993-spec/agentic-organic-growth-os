# Open Questions: Agentic Organic Growth OS

These are unresolved product questions that require customer research, technical investigation, or strategic decision before they can be answered.

---

## Customer and Market Questions

**Q1. What is the current level of GEO awareness among target buyers?**
Are VPs Marketing actively worried about AI search visibility, or is this still an emerging concern? The answer changes the positioning from "solve a known problem" to "educate the market."

**Q2. Who is the real economic buyer for this product?**
Hypothesis: the VP Marketing or CMO controls the budget. But if organic growth teams have their own tool budgets, the path to conversion is different. Need to validate in discovery.

**Q3. What does "organic growth team" actually look like at our ICP companies?**
Some have a Head of Organic Growth; others have an SEO Manager reporting to VP Content. The buyer persona and workflow vary significantly. Need to map this more precisely.

**Q4. What are the top 3 reasons a team would NOT buy this product?**
Common objections to anticipate: "We'd just use Semrush + ChatGPT manually," "Our engineering team can build GEO monitoring," "We're not ready for AI in our content process." Need to hear these in their own words.

---

## Product Questions

**Q5. What is the right minimum query cluster size to generate statistically useful GEO data?**
Too few queries per cluster = noisy, unreliable data. Too many = expensive and slow to configure. Need technical validation with real sampling before setting defaults.

**Q6. How do we handle non-deterministic AI answers in GEO tracking?**
The same prompt can return different answers in ChatGPT on different days. How do we present this uncertainty in the UI without making the data feel unreliable?

**Q7. Should the brand governance scoring be configurable per content type?**
A blog post and a landing page have different voice and structure requirements. Does one brand voice score apply to both, or should teams configure separate rubrics?

**Q8. What is the right scope for the expert matching agent in V1?**
Option A: Match from an internal expert database configured by the team. Option B: Match from a curated marketplace of external contributors. Option C: Start with internal-only and add external as V2. This has significant product and business model implications.

**Q9. How does the platform handle brand governance for content produced by external contributors (who may not use the platform)?**
External contributors may deliver via Google Docs. Does the governance agent need to accept external document uploads, or should the platform require all drafts to be submitted in-platform?

---

## Technical Questions

**Q10. Which AI platforms allow systematic query sampling via API, and on what terms?**
ChatGPT: API available. Perplexity: API available. Gemini: API available. Claude: API available. Google AI Overviews: no official API; requires SERP-based monitoring. ToS restrictions may limit commercial use for visibility tracking — legal review needed.

**Q11. What is the expected hallucination rate for different content types (brief vs. draft vs. summary)?**
Need empirical data from early testing. The answer determines the default confidence threshold for auto-delivery vs. manual review.

**Q12. How do we handle content refresh for content produced before the platform existed?**
Historical content needs to be imported and indexed before the Content Refresh Agent can monitor it. What's the onboarding flow for this? Manual upload? CMS integration? Sitemap crawl?

---

## Strategic Questions

**Q13. Should the platform be opinionated about content strategy (recommend what to write) or neutral (execute on what teams decide)?**
Being opinionated creates more value but more controversy. Being neutral is safer but reduces differentiation. Early hypothesis: start opinionated in recommendations, neutral in execution.

**Q14. What is the right relationship with existing SEO tools (Semrush, Ahrefs)?**
Option A: Compete (build comparable keyword data) — expensive and slow.
Option B: Integrate (connect to their data via API) — faster but dependent.
Option C: Complement (position as "what Semrush doesn't do") — fastest to market but limits completeness.
V1 hypothesis: Option C with B as a V2 priority.

**Q15. How do we position against "just using ChatGPT" for brief generation?**
The argument is not that this is better at generating text — it's that the platform provides source grounding, citation validation, governance, and workflow integration that raw ChatGPT doesn't. This distinction needs to be sharper in messaging and demonstrated concretely in the product.
