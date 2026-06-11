# Brand Guidelines Setup Guide

## Overview

The Brand Governance Agent requires a configured brand profile to check content against. This document explains how to set up and maintain the brand profile in the Agent Studio.

---

## Step 1: Upload Brand Guidelines Document

**Supported formats:** PDF, Google Doc (link), Word document  
**Recommended length:** Any length; agent extracts relevant sections automatically  
**What to include:**
- Brand voice description (tone, personality, what "sounds like us" vs. "doesn't sound like us")
- Messaging pillars (approved claims about your product/service)
- Target audience descriptions
- Style guide (capitalization, punctuation preferences, formatting standards)
- Competitor mention policy

**Setup:**
1. Navigate to Agent Studio → Brand Governance → Brand Profile
2. Click "Upload Guidelines Document"
3. Agent processes and extracts voice profile, style rules, and policy flags
4. Review extracted summary and confirm or correct

---

## Step 2: Define Messaging Pillars

Messaging pillars are the approved core claims the brand makes about its product or service. Content that contradicts these or makes similar claims without the approved framing will be flagged.

**Format (up to 10 pillars):**
```
Pillar 1: [Core claim]
  Approved framing: [How to express this]
  Avoid framing: [How NOT to express this]
  Evidence: [What data/proof points support this claim]
```

**Example:**
```
Pillar: Platform saves content teams time
  Approved: "Platform reduces content brief production time by up to X%"
  Avoid: "Platform automates content" (overpromises AI capability)
  Evidence: Customer benchmark data from pilot cohort
```

---

## Step 3: Configure Forbidden Phrases

Phrases that should never appear in published content (brand policy, legal, or competitive reasons).

**Types:**
- Exact match phrases (checked verbatim)
- Pattern match (checked with variation tolerance, e.g., company name misspellings)
- Topic-level flags (entire topic areas that require legal review, not auto-blocked)

**Setup:** Agent Studio → Brand Governance → Forbidden Phrases → Add Rule

---

## Step 4: Competitor Mention Policy

Configure how competitor names and products should be handled:

| Policy | Behavior |
|--------|---------|
| Block all mentions | Any competitor mention blocks content |
| Flag for review | Mentions surface in governance report; human decides |
| Allow with legal review | Mentions allowed but require legal sign-off gate |
| Allow unrestricted | No governance action taken (not recommended) |

---

## Step 5: Source Authority Configuration

Define which source domains are trusted, preferred, or blocked:

**Approved sources (whitelist):** Automatically score 90/100 for authority — always safe to cite  
**Blocked sources (blacklist):** Never cite these regardless of content quality  
**Neutral sources:** Scored by platform's domain authority algorithm

**Common whitelist examples:**
- Company's own blog / research
- Tier 1 industry publications specific to your vertical
- Academic journal domains (.edu, known databases)
- Partner/integration company content

---

## Maintenance Cadence

| Task | Frequency |
|------|----------|
| Review governance violation report | Monthly |
| Update messaging pillars | When product positioning changes |
| Update forbidden phrases | Quarterly or when new legal/policy guidance issued |
| Re-upload brand guidelines | When brand refresh or reposition occurs |
| Audit override log (override rate >10% = review rules) | Monthly |
