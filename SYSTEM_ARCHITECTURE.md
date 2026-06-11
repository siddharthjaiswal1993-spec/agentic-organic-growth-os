# System Architecture: Agentic Organic Growth OS

This document describes the conceptual platform architecture, component layers, and interaction patterns.

> **Note:** This is a conceptual architecture for a portfolio project. It describes a possible platform design, not an implemented production system.

---

## Architecture Overview

The platform is organized into 8 architectural layers, each with a defined responsibility:

| Layer | Responsibility |
|-------|--------------|
| Frontend | User interface, dashboards, workflow management, approval actions |
| Application | Business logic, API routing, authentication, session management |
| Agent Orchestration | Multi-agent coordination, task routing, HITL gate management |
| Retrieval & Knowledge | RAG pipeline, source index, brand knowledge base, query routing |
| Data Ingestion | External integrations, signal collection, normalization |
| Governance & Audit | Trust scoring, fact-checking, audit log, compliance checks |
| Analytics & Reporting | Performance aggregation, attribution modeling, executive reporting |
| Integration | Third-party connectors (GSC, CRM, CMS, analytics, expert platforms) |

---

## High-Level System Architecture

```mermaid
graph TB
    subgraph Frontend["Frontend Layer"]
        UI[React Dashboard]
        CMD[GrowthOS Command Bar]
        WF[Workflow Manager]
    end

    subgraph App["Application Layer"]
        API[REST/WebSocket API]
        AUTH[Auth & RBAC]
        QUEUE[Task Queue]
    end

    subgraph Orchestration["Agent Orchestration Layer"]
        ORCH[Orchestrator]
        MRA[Market Research Agent]
        SEOA[SEO Strategy Agent]
        GEOA[GEO Visibility Agent]
        COA[Content Opportunity Agent]
        CBA[Content Brief Agent]
        EMA[Expert Matching Agent]
        BGA[Brand Governance Agent]
        CFA[Citation Fact-Check Agent]
        CRA[Content Refresh Agent]
        PAA[Performance Analyst Agent]
        ERA[Executive Reporting Agent]
        SPA[Growth Sprint Planner Agent]
    end

    subgraph Retrieval["Retrieval & Knowledge Layer"]
        VDB[Vector Database]
        SRC[Source Index]
        KG[Knowledge Base]
        RAG[RAG Pipeline]
    end

    subgraph Ingestion["Data Ingestion Layer"]
        GSC[GSC Connector]
        CRM[CRM Connector]
        CMS[CMS Connector]
        AI_MON[AI Platform Monitor]
        CRAWL[Competitor Crawler]
    end

    subgraph Governance["Governance & Audit Layer"]
        TRUST[Trust Scoring]
        AUDIT[Audit Log]
        COMPLY[Compliance Engine]
    end

    UI --> API
    API --> ORCH
    ORCH --> MRA & SEOA & GEOA & COA & CBA & EMA & BGA & CFA & CRA & PAA & ERA & SPA
    CBA & BGA & CFA --> RAG
    RAG --> VDB & SRC & KG
    ORCH --> Governance
    Ingestion --> Retrieval
```

---

## Agent Orchestration Flow

```mermaid
sequenceDiagram
    participant PM as PM / Strategist
    participant ORCH as Orchestrator
    participant COA as Opportunity Agent
    participant CBA as Brief Agent
    participant BGA as Brand Gov Agent
    participant CFA as Fact Check Agent
    participant ERA as Exec Report Agent

    PM->>ORCH: Approve opportunity from backlog
    ORCH->>CBA: Generate brief for approved opportunity
    CBA->>ORCH: Brief ready (confidence: 82%)
    ORCH->>PM: HITL Gate 1 — Review brief
    PM->>ORCH: Approve brief with minor edits
    Note over ORCH: Content enters Draft stage
    Note over PM: Expert submits draft
    ORCH->>BGA: Run brand governance check
    ORCH->>CFA: Run citation fact-check (parallel)
    BGA->>ORCH: Score: 79/100 — 2 flags
    CFA->>ORCH: Score: 94/100 — 1 claim flagged
    ORCH->>PM: HITL Gate 2 — Review governance flags
    PM->>ORCH: Resolve flags, approve for publish
    ORCH->>ERA: Update performance baseline
```

---

## Data Flow: Market Signals to Recommendations

```mermaid
flowchart LR
    A[External Signals\nSERP, AI answers,\ncompetitor content,\ncrawl data] --> B[Data Ingestion\nNormalization +\ndeduplication]
    B --> C[Signal Store\nStructured signal\nrecords with metadata]
    C --> D[Market Research Agent\nClustering +\ntrend detection]
    D --> E[SEO Strategy Agent\nKeyword gap +\nSERP feature analysis]
    D --> F[GEO Visibility Agent\nAI citation tracking +\ngap analysis]
    E --> G[Content Opportunity Agent\nScoring + prioritization]
    F --> G
    G --> H[Opportunity Backlog\nHuman-reviewed +\napproved priorities]
    H --> I[Content Brief Agent\nEvidence-backed brief\ngeneration]
    I --> J[HITL Gate\nBrief review + approval]
    J --> K[Content Workflow\nDraft → Review →\nGovernance → Publish]
```

---

## Human-in-the-Loop Approval Flow

```mermaid
flowchart TD
    A[Agent Output Ready] --> B{Confidence Score}
    B -- Above threshold --> C[Deliver to HITL Queue]
    B -- Below threshold --> D[Escalate: Flag for Human\nwith low confidence warning]
    C --> E{Risk Level}
    E -- Low: Inform --> F[Notification only\nHuman can act if desired]
    E -- Medium: Recommend --> G[Recommendation delivered\nHuman approves or overrides]
    E -- High: Draft --> H[Draft delivered\nHuman edits + approves]
    G --> I{Human Decision}
    H --> I
    I -- Approve --> J[Action executed\nAudit record created]
    I -- Edit + Approve --> K[Edited version executed\nDiff logged in audit]
    I -- Reject --> L[Rejection reason logged\nAgent receives feedback signal]
    D --> M[Human assigned\nManual resolution required]
```

---

## Content Lifecycle Flow

```mermaid
stateDiagram-v2
    [*] --> Opportunity: Signal detected + scored
    Opportunity --> Brief: Human approves opportunity
    Brief --> ExpertReview: Human approves brief\nExpert assigned
    ExpertReview --> Draft: Expert submits draft
    Draft --> GovernanceReview: Draft submitted\nBrand Gov + Fact-Check agents run
    GovernanceReview --> ApprovalQueue: Governance pass\n(score ≥ threshold)
    GovernanceReview --> Revision: Governance flags\n(human resolves)
    Revision --> GovernanceReview: Revised draft resubmitted
    ApprovalQueue --> Published: Human approves
    ApprovalQueue --> Revision: Human requests revision
    Published --> Monitoring: Performance tracking active
    Monitoring --> RefreshTriggered: Decay detected\n(score drops below threshold)
    RefreshTriggered --> Brief: Refresh brief generated
```

---

## Technology Stack (Conceptual)

| Layer | Technology Candidates | Notes |
|-------|---------------------|-------|
| Frontend | React, TypeScript, Tailwind CSS | SPA with route-based navigation |
| Application | FastAPI / Node.js | REST + WebSocket for real-time agent status |
| Agent Framework | LangGraph / CrewAI | Multi-agent orchestration with state management |
| LLM | Claude 3.5 Sonnet / GPT-4o | Primary reasoning; task-specific selection |
| Embedding | text-embedding-3-large | Source index and brief retrieval |
| Vector DB | Pinecone / Weaviate | Source index and knowledge base |
| Relational DB | PostgreSQL | Structured records, workflow state, audit log |
| Queue | AWS SQS / Redis Queue | Async agent task execution |
| Storage | AWS S3 | Content drafts, audit exports, report archives |
| Analytics | dbt + BigQuery / Redshift | Performance aggregation, attribution modeling |
| Monitoring | DataDog / Grafana | Agent health, latency, error rates |

---

## Multi-Tenancy and Data Isolation

- Each customer workspace has isolated data at the database level
- Vector index namespaced per workspace (no cross-tenant retrieval)
- Audit logs are workspace-scoped and cannot be accessed by other workspaces
- LLM calls do not use cross-tenant context (no shared prompt caches with customer data)

---

## Scalability Considerations

- Agent tasks are async and queue-based; short-running tasks (monitoring, scoring) and long-running tasks (brief generation, fact-check) are handled on separate queues
- AI visibility monitoring (GEO Agent) runs on a scheduled daily/weekly cadence, not on-demand, to manage API costs
- Content brief generation is triggered on-demand; expected p95 latency <60 seconds
- Performance analytics runs as a nightly batch job with results available by 6am team local time
