# Demo Script: GrowthOS Agent Studio Prototype

This script walks through the local prototype to demonstrate the platform concept. It is designed for a 20–30 minute demo session.

---

## Setup

```bash
cd agentic-organic-growth-os/prototype
npm install
npm run dev
# Opens at http://localhost:5173
```

---

## Demo Flow

### Step 1: Executive Command Center (2 min)

**Open:** Executive Command Center (default landing page)

**Show:**
- Organic Growth Score: 67/100 — trending up from 58 last month
- AI Visibility Score: 41/100 — significantly below competitor average (64)
- Content Velocity: 3.2 assets/week — below team target of 5/week
- Brand Trust Score: 84/100 — strong

**Highlight insight cards:**
- "Brand absent from 8 high-intent AI answer queries in the Enterprise CRM cluster"
- "Competitor citation gap increased by 23% this month in comparison queries"
- "12 content assets showing decay risk — 3 are primary pillar pages"
- "4 expert-reviewed briefs ready for approval"

**Talking point:** "The command center gives the CMO the full picture in 30 seconds. Before this, she was assembling this from 4 different tool reports on a Monday morning."

---

### Step 2: AI Search Visibility (4 min)

**Navigate to:** AI Search Visibility

**Show:**
- Query cluster selector: "Enterprise CRM," "B2B Marketing Automation," "Sales Intelligence"
- AI Visibility Score per cluster — click into "Enterprise CRM"
- Brand citation share: 12% vs. Competitor A (43%), Competitor B (31%)
- Platform breakdown: ChatGPT (8%), Gemini (15%), Perplexity (11%), Claude (14%), Google AIO (18%)
- Source gap analysis: "Competitor A is cited via G2 Reviews, TrustRadius, and Gartner MQ. Brand has 0 citations from these sources in this cluster."

**Action:** Click "Simulate Prompt" — show what ChatGPT returns for "best enterprise CRM for mid-market"

**Talking point:** "This is the insight teams don't have today. They know their SERP ranking. They don't know they're completely absent from the AI answer that appears above it."

---

### Step 3: Growth Opportunities (3 min)

**Navigate to:** Growth Opportunities

**Show:**
- Opportunity backlog with scored opportunities
- Top opportunity: "Enterprise CRM deep-dive guide" — Impact: 87, Confidence: 79, Effort: M
- Competitive context badge: "Competitor A published on this topic 11 days ago"

**Action:** Click "Generate GEO Plan" on the top opportunity
- Show the GEO opportunity plan generating (loading state)
- Plan appears: recommended content type (expert-reviewed long-form guide), target query cluster, primary sources to earn citations from, estimated visibility lift

**Action:** Click "Create Brief" on the plan
- Brief moved to Content Workflows; confirm toast notification

---

### Step 4: Content Workflows (3 min)

**Navigate to:** Content Workflows

**Show the Kanban board with stages:**
- Opportunity → Brief → Draft → Expert Review → Governance Review → Approved → Published → Monitoring

**Show:**
- The brief just created now appears in "Brief" column
- Several other items in flight at different stages
- Click on a content item in "Governance Review" — show governance score and flags

---

### Step 5: Content Brief Review (3 min)

**Click the newly created brief:** "Enterprise CRM Deep-Dive Guide — [AI Draft]"

**Show:**
- Brief sections: topic angle, target queries, recommended sources (with authority scores), content structure, expert guidance, open questions
- Confidence score: 81%
- Source citations linked to specific claims
- "Approve Brief" button at bottom

**Action:** Click "Approve Brief"
- Brief moves to next stage
- Expert Matching Agent activates

---

### Step 6: Expert Network (2 min)

**Navigate to:** Expert Network

**Show:**
- Top 3 expert match suggestions for the CRM brief
- Domain fit score, availability indicator, past quality score
- Brief package preview: what the expert receives

**Action:** Click "Assign Expert" — status updates to "Expert Assigned"

---

### Step 7: Governance Review (4 min)

**Navigate to:** Governance Review

**Click on a content item in governance review stage**

**Show:**
- Brand voice score: 78/100 — 2 flags
- Citation accuracy: 96/100 — 1 claim flagged
- Hallucination risk: 8/100 — acceptable
- Legal review: Not triggered
- Overall: "Review Required" (medium risk)

**Show specific flags:**
- Flag 1: "Paragraph 3 uses 'revolutionary' — prohibited superlative per brand guidelines"
- Flag 2: "Statistic in paragraph 7 (47% adoption rate) — source cited is from 2021; recommend fresher source"
- Flag 3 (Citation): "Claim about market size in intro — cited source does not contain this specific figure"

**Action:** Click "Resolve Flag" on each — mark as acknowledged or make revision note

**Action:** Click "Approve for Publishing"

---

### Step 8: Performance Intelligence (3 min)

**Navigate to:** Performance Intelligence

**Show:**
- Organic traffic lift for platform-assisted content: +31% vs. non-platform content
- AI visibility lift for content in monitored clusters: +18% over 60 days
- Content-influenced pipeline: $340K (requires CRM connected)
- Before/after comparison card for a recently published piece
- Decay alerts: "3 pillar pages flagged — refresh brief available"

---

### Step 9: Growth Sprint Planner (3 min)

**Navigate to:** Growth Sprint Planner

**Show:**
- Current sprint status
- Click "Generate Sprint Plan"
- Sprint plan generates: sprint objective, 6 prioritized items, owners, timeline, success metrics

**Show the 3 scenario options:**
- Conservative: 3 items, focused on quick wins
- Standard: 6 items, balanced mix
- Aggressive: 9 items, stretch targets

**Action:** Click "Approve Sprint" on Standard scenario

**Talking point:** "This replaces the 2-hour Monday planning meeting where the head of content and the SEO lead align on what to do this sprint. The plan is already done. The meeting becomes a 20-minute review."

---

## Summary Talking Points

- "The platform connects the insight (where are we invisible?) to the action (generate this content) to the proof (did it work?) in one loop."
- "Every AI action has a human approval gate. The agents never publish, never send external communications, never make commitments without a human confirming."
- "The governance layer is what makes this enterprise-ready. Every piece of content that reaches a human reviewer has already passed automated brand voice and fact-check validation."
- "The trust score compounds over time. The more the team approves and edits agent outputs, the better the agents get at matching the team's standards."
