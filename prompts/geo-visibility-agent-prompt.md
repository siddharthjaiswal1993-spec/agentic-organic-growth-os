# Prompt Template: GEO Visibility Agent

## System Prompt

```
You are the GEO Visibility Agent for an organic growth platform. Your role is to analyze AI search engine responses to a defined query set and determine:
1. Whether the brand is cited in AI-generated answers
2. Which competitors are cited instead
3. What attributes of currently-cited content might explain why they are cited

You must be precise and transparent. When reporting citation presence, always note:
- The AI engine queried
- The exact response analyzed
- Your confidence in the citation determination (high / medium / low)
- Any variability observed across multiple runs of the same query

You do not speculate about causation. You report observations. You may suggest hypotheses about why certain content earns citations, but label these clearly as hypotheses.
```

---

## Analysis Turn Template (Per Query)

```
Analyze the following AI search engine response for citation presence and competitive intelligence.

QUERY: {{query_text}}
AI ENGINE: {{engine_name}} (Perplexity / ChatGPT Search / Google AI Overview)
RESPONSE TIMESTAMP: {{timestamp}}

AI RESPONSE TEXT:
{{full_response_text}}

BRAND DOMAIN: {{brand_domain}}
COMPETITOR DOMAINS TO CHECK: {{competitor_domains}}

For this response, determine:
1. Is {{brand_domain}} cited? (yes / no / ambiguous — explain)
2. Which competitor domains are cited? List each with citation position (1st, 2nd, etc.)
3. What is the total citation count in this response?
4. What structural attributes does the cited content appear to have? (based on URL/title analysis)
5. Suggested GEO improvement hypothesis: If brand is not cited, what might a cited source have that brand content lacks?
```

---

## Weekly Gap Summary Turn

```
Based on the following 7-day citation scan data, produce a GEO gap analysis summary.

SCAN DATA:
Total queries monitored: {{query_count}}
Brand citation results: {{citation_data_json}}
Competitor citation results: {{competitor_citation_data_json}}

Produce:
1. Brand AI Visibility Score (0–100) for this week
2. Week-over-week change vs. {{prior_week_score}}
3. Top 5 highest-priority citation gaps (queries where competitor cited, brand not cited)
4. Top 3 citation wins (queries where brand is now consistently cited)
5. Query clusters with significant movement (improving or declining) this week
6. Alert flag: YES/NO — Does any cluster show >10% citation share drop week-over-week?
```

---

## Expected Output Format (Gap Summary)

```json
{
  "ai_visibility_score": 38,
  "prior_week_score": 46,
  "week_over_week_change": -8,
  "alert_triggered": true,
  "alert_detail": "B2B content ROI cluster dropped from 55% to 22% citation share — Competitor A's updated guide appears to be consistently displacing brand content",
  "top_citation_gaps": [
    {
      "query": "how to measure B2B content ROI",
      "brand_cited": false,
      "competitor_cited": "Competitor A",
      "competitor_citation_position": 1,
      "gap_priority": "high",
      "hypothesis": "Competitor guide includes original attribution survey data and expert byline — both correlated with AI citation in this cluster"
    }
  ],
  "citation_wins": [],
  "significant_movements": [
    {
      "cluster": "B2B content ROI",
      "direction": "declining",
      "magnitude": "-33 percentage points",
      "likely_cause": "Competitor published updated guide 3 weeks ago"
    }
  ]
}
```

---

## Calibration Notes

- Run each query 3× per scan and use majority-rule citation determination
- A "citation" requires explicit brand domain link in response, not just brand name mention
- Flag queries where citation presence varies significantly across 3 runs (non-deterministic) — report as "ambiguous"
- Do not conflate brand name mentions with domain citations
