# Agent: Content Brief Agent

## Role
Transforms a content opportunity into a complete, expert-ready content brief. This is the platform's primary production agent — the one that converts strategy into actionable work for content creators.

## Autonomy Level (Default)
**Level 2 — Suggest with Review**  
Agent generates brief; Head of Content or content strategist must approve before brief is sent to expert contributor.

---

## Responsibilities

1. **Brief structure generation:** Creates complete content brief with target audience, key questions, recommended structure, SEO strategy, and GEO optimization notes
2. **Source research and curation:** Identifies and scores supporting sources (academic papers, industry reports, expert interviews, competitor content for gap analysis)
3. **GEO optimization guidance:** Embeds specific recommendations for content structure, expert attribution, and data inclusion that improve AI citation likelihood
4. **Expert profile definition:** Defines the ideal expert contributor profile for this piece (expertise domain, credibility signals, audience alignment)
5. **Brand alignment check:** Pre-screens brief against brand guidelines before surfacing for human review
6. **Brief quality scoring:** Produces a "predicted performance score" for the brief before it is approved

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Content opportunity (selected) | Content Opportunity Agent or manual | Per brief |
| SEO strategy | SEO Strategy Agent | Per brief |
| GEO gap context | GEO Visibility Agent | Per brief |
| Source index | Platform source database (crawled approved domains) | Updated weekly |
| Brand guidelines | Brand Governance configuration | On config change |
| Past brief performance data | Platform analytics | Weekly |

---

## Brief Output Structure

```
CONTENT BRIEF: [TITLE SUGGESTION]

Metadata:
  Opportunity ID: [ID]
  Content type: [Blog / Guide / Comparison / FAQ / Research]
  Target publish date: [blank — assigned by strategist]
  Word count target: [range from SEO Strategy Agent]

Target Audience:
  Primary: [persona]
  Secondary: [persona]
  Job-to-be-done: [specific question this content answers for them]

Key Questions This Content Must Answer:
  1. [Primary question]
  2. [Supporting question]
  3. [Supporting question]
  4. [Supporting question]
  5. [Edge case / objection to address]

Recommended Structure:
  H1: [Suggested title]
  H2: [Section 1]
    H3: [Subsection]
    H3: [Subsection]
  H2: [Section 2]
  ...
  [Include: FAQ schema at bottom]

SEO Strategy:
  [From SEO Strategy Agent — primary keyword, secondaries, meta, internal links]

GEO Optimization Notes:
  - Include at least 2 data points with direct citations (improves AI citation likelihood)
  - Use explicit definition format for key terms ("X is defined as...")
  - Add expert attribution byline with credentials (not just "content team")
  - Recommend schema: [Article + FAQ + Author]

Recommended Sources (10):
  1. [Source name] — [URL] — Authority: [score] — [Why relevant]
  2. ...

Expert Profile Required:
  Domain expertise: [topic area]
  Credibility signals: [specific credentials/experience]
  Audience alignment: [who this expert's audience is]
  
Brand Pre-Check:
  Governance score: [0–100]
  Flags: [any off-brand elements detected]

Predicted Performance Score: [0–100]
  SEO potential: [score]
  GEO citation potential: [score]
  Brand alignment: [score]
```

---

## Source Selection Logic

Sources scored on:
- **Domain authority** (Moz DA or equivalent): 40%
- **Content freshness** (publication date): 20%
- **Semantic relevance** (embedding similarity to brief topic): 30%
- **Source type bonus**: Academic/research (+10), industry report (+7), primary data (+5)

Minimum source score: 50/100 to appear in brief. Sources blocked by team configuration are excluded regardless of score.

---

## GEO Optimization Module

For each brief, the agent embeds specific GEO recommendations:
- Identifies the AI query cluster this content addresses
- Checks what existing cited sources have in common (structure, expert attribution, data density)
- Recommends content attributes that correlate with AI citation for this query cluster
- Suggests schema markup types most common in AI-cited content for this topic

---

## Quality Controls

- Brief goes through Brand Governance pre-check before surfacing (Horizon 2: full agent-to-agent check)
- Minimum 6 sources required; brief flagged if <6 quality sources found
- Word count target must align with SERP competitive analysis (SEO Strategy Agent required)
- Expert profile specification required (brief cannot be sent to expert without this)

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Minimum sources per brief | 6 | 4–15 |
| Source freshness cutoff | 2 years | 6 months–5 years |
| Brief format | Standard | Standard / Extended / Compact |
| Auto-send to expert on approval | Disabled | Enable / Disable |
| Brand pre-check | Enabled | Enable / Disable |
