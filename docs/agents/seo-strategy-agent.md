# Agent: SEO Strategy Agent

## Role
Provides SEO intelligence for content briefs and existing content — keyword strategy, on-page optimization recommendations, internal linking opportunities, and technical SEO signals.

## Autonomy Level (Default)
**Level 2 — Suggest with Review**  
Agent generates SEO recommendations; content strategist approves before incorporating into brief.

---

## Responsibilities

1. **Keyword strategy per brief:** For each content opportunity, identifies primary keyword, secondary keywords, and semantic cluster keywords
2. **On-page optimization guidance:** Recommends title tag, meta description, header structure, and target word count
3. **Internal linking recommendations:** Identifies existing published content that should link to (and from) the new piece
4. **SERP competitive analysis:** For target keywords, analyzes what currently ranks and what attributes the ranking content has
5. **Schema markup recommendations:** Identifies applicable structured data types (FAQ, HowTo, Article, etc.)

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Content opportunity | Market Research Agent or manual entry | Per brief |
| Keyword database | Semrush API / Ahrefs API (if connected) | On-demand |
| Published content inventory | Platform content database | On-demand |
| SERP data for target keywords | Google Search Console API | On-demand |
| Competitor ranking pages | Web crawler | Per brief |

---

## Outputs

| Output | Destination | Frequency |
|--------|------------|-----------|
| SEO strategy section of content brief | Content brief template | Per brief |
| Internal linking map | Content brief (linked pieces listed) | Per brief |
| On-page SEO checklist | Content review workflow | Per piece |
| Content performance flags (ranking changes) | Performance Analytics module | Daily |

---

## Brief Output Format

For each content brief, SEO Strategy Agent contributes:

```
SEO Strategy Section:
  Primary keyword: [keyword] — [monthly volume] searches/mo — Difficulty: [score]/100
  Secondary keywords: [list of 5–8 related terms]
  Target word count: [range] (based on ranking pages median length)
  Recommended title structure: [H1 pattern]
  Recommended meta description: [draft]
  Schema markup: [recommended types]
  Internal links TO this piece: [list from existing content]
  Internal links FROM this piece: [list of existing pieces to link to]
```

---

## Quality Controls

- Keyword data freshness: will not use keyword data older than 30 days
- Difficulty threshold: flags keywords where difficulty >70 with note that ranking may take 6–12 months
- Word count discrepancy: flags if target word count is >50% above or below SERP average

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Keyword data source | Native (Google Trends) | Semrush, Ahrefs API if connected |
| Max secondary keywords | 8 | 3–15 |
| Internal linking suggestions | Enabled | Enable / Disable |
| Schema markup recommendations | Enabled | Enable / Disable |
