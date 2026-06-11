# PRD: Growth Agent Studio

**Document status:** Draft  
**Version:** 0.1  
**Scope:** Horizon 2 — Agentic Execution Layer  
**Dependency:** Requires MVP (Horizon 1) features to be live and stable

---

## Overview

The Growth Agent Studio is a configuration interface that allows Head of Content, SEO/GEO Leads, and Content Ops managers to customize and control the behavior of each AI agent in the platform — without requiring engineering involvement.

The core insight: different teams have different workflows, different governance requirements, and different tolerance for AI autonomy. The Agent Studio allows each team to configure the system to match their operating model.

---

## Problem Statement

Generic AI tools force teams to adapt their workflows to the tool. Professional content teams have established processes, brand standards, and compliance requirements that are specific to their organization. A one-size-fits-all agent behavior creates friction and reduces trust.

The Growth Agent Studio inverts this: the agents adapt to the team's workflow, not the other way around.

---

## Feature Specification

### 1. Agent Configuration Panel

Each of the 12 platform agents has a configuration panel with:

**Autonomy Level Selector** (per agent)
- Level 1 — Inform Only: Agent surfaces insights; no actions taken
- Level 2 — Suggest with Review: Agent produces outputs; human review required before proceeding
- Level 3 — Execute with Notification: Agent executes standard actions; notifies team; reversible
- Level 4 — Execute with Audit: Agent executes; logs for periodic review; escalates anomalies
- Level 5 — Autonomous: Agent executes independently (reserved for low-risk, high-frequency tasks)

**Default starting configuration:** All agents start at Level 2. Level 3+ requires explicit team opt-in per agent.

**Trigger Configuration**
- What conditions trigger this agent?
- Frequency: real-time / daily / weekly / manual only
- Scope: which content categories / which query clusters / which team members

**Output Format**
- Format preferences for agent outputs (brief length, source count, section structure)
- Tone and audience for report generation agents

**Quality Thresholds**
- Minimum confidence score before agent output is surfaced
- What score triggers escalation vs. standard review

### 2. Brand Governance Configuration

**Brand Voice Profile**
- Upload brand guidelines document (PDF, Google Doc)
- Define approved messaging pillars (up to 10)
- Define forbidden phrases / off-brand language patterns
- Define competitor mention policy (avoid / allowed / requires legal review)

**Compliance Rules**
- Industry-specific compliance flags (HIPAA, GDPR, financial services, legal)
- Required disclaimers for specific content types
- Approval chains: which content types require legal review, which require executive sign-off

**Source Authority Configuration**
- Approved source list (domains automatically scored high)
- Blocked source list (never cite)
- Citation policy: minimum source authority score required per brief

### 3. Workflow Builder

Drag-and-drop workflow configuration for the Content Brief to Published pipeline:

```
[Opportunity Identified] → [Brief Generation] → [Head of Content Review]
       → [Expert Assignment] → [Expert Review] → [Brand Governance Check]
              → [SEO/GEO Optimization] → [Final Approval] → [Publish]
```

Configurable:
- Which steps are required vs. optional
- Who is assigned to each review step (by role or individual)
- SLA for each step (hours until escalation)
- What happens when a step fails (re-route / escalate / block)

### 4. Agent Activity Feed

Real-time log of all agent actions:
- Timestamp, agent, action taken, confidence score, outcome
- Filter by agent, date range, action type
- Export to CSV for compliance reporting

**Audit trail requirements:**
- All agent actions permanently logged
- Log retention: 2 years minimum (configurable)
- GDPR-compliant log redaction available

### 5. Team Permissions

| Role | Permissions |
|------|-------------|
| Admin | Full agent configuration; can change autonomy levels; can add/remove team members |
| Head of Content | Configure Brand Governance; set approval chains; view all agent activity |
| SEO/GEO Lead | Configure GEO Visibility Agent triggers and query set |
| Content Strategist | View agent outputs; approve/reject briefs; cannot change agent config |
| Expert Contributor | Access brief delivery package; submit review; no platform config access |

---

## User Stories

| Role | Story | Priority |
|------|-------|---------|
| Head of Content | I want to configure brand governance rules once so every brief auto-checks against them | P0 |
| Head of Content | I want to set approval chains per content type so I don't have to manually route every piece | P0 |
| SEO/GEO Lead | I want to adjust which query clusters the GEO agent monitors without asking engineering | P0 |
| Content Ops | I want to see a log of every agent action so I can audit what happened to any piece | P1 |
| Head of Content | I want to graduate an agent to Level 3 autonomy for low-risk content types after 90 days of verified accuracy | P1 |

---

## Success Metrics

| Metric | Target |
|-------|--------|
| Time to configure brand governance profile | <30 minutes (first-time setup) |
| Brand governance violations reaching publish stage | <2% of pieces |
| Agent configuration changes made by non-engineers | ≥80% of all configuration changes |
| Teams that upgrade ≥1 agent to Level 3+ within 90 days | ≥40% |
