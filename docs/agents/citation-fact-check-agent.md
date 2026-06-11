# Agent: Citation & Fact-Check Agent

## Role
Verifies that all factual claims in content briefs and final content drafts are traceable to cited sources, that cited sources are accessible and authoritative, and that statistics and data points are accurately represented.

## Autonomy Level (Default)
**Level 2 — Suggest with Review**  
Agent produces a citation report with confidence scores; human editor reviews and resolves flagged items before advancing.

---

## Responsibilities

1. **Claim identification:** Parses content for factual claims (statistics, percentages, dates, named entities, attributed quotes)
2. **Source verification:** Checks that each identified claim has a cited source; fetches the source and verifies the claim is accurately represented
3. **Source authority scoring:** Scores each cited source on domain authority, publication date freshness, and source type
4. **Broken link detection:** Checks that all cited URLs are live and return valid content
5. **Attribution accuracy:** For quotes and attributed statements, verifies the quote accurately represents the original source
6. **Citation gap flagging:** Identifies uncited factual claims that should be cited

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Content to review (brief or draft) | Content workflow | Per piece |
| Source URLs from brief | Content Brief Agent | Per brief |
| Source authority database | Platform source index | Updated weekly |
| Web access | Live URL fetching | Per review |

---

## Fact-Check Report Format

```
CITATION & FACT-CHECK REPORT
Content: [Title]
Reviewed at: [Timestamp]
Overall Citation Score: [0–100]

Claim-by-Claim Results:
  CLAIM 1: "SEO tools market is valued at $X billion"
    Status: VERIFIED
    Source: [Source name, URL]
    Source authority: 82/100
    Source freshness: Published 2024-03 (9 months ago — OK)
    Accuracy: Claim accurately represents source

  CLAIM 2: "Companies using content marketing generate 3x more leads"
    Status: FLAGGED — Source not found
    Action required: Provide primary source or rephrase as "industry reports suggest..."

  CLAIM 3: "AI Overviews appear on 15-20% of queries"
    Status: VERIFIED with note
    Source: Semrush research blog, 2025
    Note: This is a Semrush study — consider citing methodology limitations

Summary:
  Total claims found: 12
  Verified: 9
  Flagged (missing source): 2
  Flagged (accuracy concern): 1
  Broken links: 0
```

---

## Source Authority Scoring

Each cited source scored 0–100:
- **Domain Authority** (Moz DA equivalent): 40%
- **Source Type** (academic paper: 100, industry research: 80, news: 70, blog: 50, user-generated: 30): 30%
- **Publication Date** (published within 1 year: 100, 1–2 years: 80, 2–3 years: 60, >3 years: 40): 20%
- **Citation Frequency** (how often this source is cited by other authoritative sources): 10%

---

## Claim Verification Logic

```
FOR EACH claim IN content:
  1. Identify claim type: statistic / quote / attribution / date / named entity
  2. Find associated citation (inline or footnote)
  3. IF citation found:
     a. Fetch URL → check live
     b. Parse source content
     c. Semantic similarity check: claim vs. source statement
     d. If similarity score < 0.75: flag as "accuracy concern"
     e. Score source authority
  4. IF no citation found:
     a. Check knowledge base for known fact match
     b. If match found: suggest source
     c. If no match: flag as "uncited claim — source required"
```

---

## Outputs

| Output | Destination | Frequency |
|--------|------------|-----------|
| Citation & Fact-Check report | Content review workflow | Per piece reviewed |
| Overall citation score | Content brief quality score | Per piece |
| Flagged claims list | Editor review queue | Per piece with flags |
| Broken link alerts | Immediate notification | On detection |
| Source authority update | Source index | On review |

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Minimum source authority score | 50 | 30–80 |
| Minimum citation score to advance | 75 | 60–90 |
| Maximum source age | 3 years | 1–5 years |
| Block on broken links | Yes | Yes / No |
| Attribution accuracy threshold | 0.75 similarity | 0.60–0.90 |
