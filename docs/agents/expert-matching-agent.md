# Agent: Expert Matching Agent

## Role
Identifies the most qualified expert contributor for each content brief, assembles the delivery package, manages communication and reminders, and tracks review completion status.

## Autonomy Level (Default)
**Level 2 — Suggest with Review**  
Agent suggests top 2–3 expert matches; content ops or head of content approves expert selection before brief is sent.

---

## Responsibilities

1. **Expert matching:** For each approved brief, identifies and ranks the 2–3 best-fit experts from the expert profile database
2. **Brief delivery package assembly:** Auto-compiles the expert review package (brief PDF, instructions, context, deadline)
3. **Expert communication:** Sends brief to selected expert via configured channel (email / platform notification)
4. **Review progress tracking:** Tracks each brief from sent → in-review → complete; updates status in platform
5. **Automated reminders:** Sends reminder sequences based on configured schedule (48h / 24h overdue thresholds)
6. **Expert performance tracking:** Records turnaround time, review quality score, and acceptance rate per expert

---

## Inputs

| Input | Source | Frequency |
|-------|--------|-----------|
| Approved content brief | Content Brief Agent (post-approval) | Per brief |
| Expert profile database | Platform expert database | Updated on new expert added |
| Expert performance history | Platform analytics | Updated on review completion |
| Expert availability signals | Expert profiles (if self-reported) | Updated manually |

---

## Matching Algorithm

**V1 (MVP):** Keyword-based matching
```
expert_score = Σ(topic_keyword ∩ expert_keyword_profile) × expertise_level_weight
```

**V2 (Horizon 2):** Semantic embedding matching
```
brief_embedding = embed(brief_topic + key_questions)
expert_embedding = embed(expert_bio + past_contributions + expertise_domains)
semantic_score = cosine_similarity(brief_embedding, expert_embedding)

expert_score = (semantic_score × 0.6) + (performance_score × 0.25) + (availability_score × 0.15)
```

---

## Expert Profile Schema

```json
{
  "expert_id": "exp-001",
  "name": "string (display name)",
  "expertise_domains": ["topic1", "topic2"],
  "credentials": "string (bio/credentials)",
  "audience_alignment": ["persona1", "persona2"],
  "contribution_history": [
    {
      "brief_id": "brief-001",
      "topic": "string",
      "turnaround_days": 4,
      "quality_score": 87,
      "published": true
    }
  ],
  "avg_turnaround_days": 4.2,
  "avg_quality_score": 85,
  "acceptance_rate": 0.82,
  "contact_channel": "email",
  "contact_info": "[encrypted]",
  "availability": "available | unavailable | no_data",
  "type": "internal | external_approved | pending_approval"
}
```

---

## Brief Delivery Package

Auto-assembled package sent to expert:
1. **Cover note** (personalized: topic relevance to expert's expertise)
2. **Content brief PDF** (approved version from Content Brief Agent)
3. **Review instructions** (what the expert is being asked to provide: fact-check, add perspective, review draft, provide quotes)
4. **Context document** (brand overview, audience overview, content guidelines)
5. **Deadline and submission instructions**
6. **FAQ** (answers to common expert contributor questions)

---

## Reminder Sequence

```
T=0: Brief sent to expert → status: SENT
T+48h: If no acknowledgment → Reminder 1: "Just checking in — brief delivered, let us know if questions"
T+[deadline]: Deadline passes → status: OVERDUE
T+[deadline]+24h: Reminder 2 (firmer tone): "We're counting on your expertise — can you confirm completion timeline?"
T+[deadline]+48h: Alert to content ops + Head of Content: "Expert review overdue 48h — manual follow-up required"
```

---

## Outputs

| Output | Destination | Frequency |
|--------|------------|-----------|
| Expert match suggestions (top 3) | Brief detail view | Per approved brief |
| Expert delivery package | Expert (email / platform) | On expert selection |
| Brief status updates | Content ops dashboard | Real-time |
| Overdue alerts | In-app + email + Slack | On threshold crossed |
| Expert performance report | Analytics dashboard | Monthly |

---

## Configuration Options

| Parameter | Default | Range |
|-----------|---------|-------|
| Matching algorithm | V1 (keyword) | V1 / V2 (Horizon 2) |
| Suggestions per brief | 3 | 2–5 |
| Reminder schedule (overdue) | 24h, 48h | Configurable |
| Delivery channel | Email | Email / Platform portal |
| Auto-send on expert selection | Disabled | Enable / Disable |
