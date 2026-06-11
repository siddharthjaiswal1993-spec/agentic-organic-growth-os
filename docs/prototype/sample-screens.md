# Sample Screens: Design Notes

## Screen 1: Executive Command Center

**Layout:** 3-column dashboard  
**Top row:** Organic Growth Score (large number with trend arrow) + 3 component score cards  
**Middle row:** Weekly trend chart (line, Recharts) + Recent Activity feed  
**Bottom row:** Top 3 content opportunities (cards) + Sprint status widget

**Key design decision:** Organic Growth Score occupies ~30% of the screen width and is the most prominent element. The number tells the story; the components explain it.

---

## Screen 2: AI Search Visibility

**Layout:** Full-width dashboard with left panel (metrics) + right panel (citation map)

**Left panel:**
- AI Visibility Score (large, with 90-day sparkline)
- Competitor comparison bar chart (horizontal bars, Recharts)

**Right panel (citation map table):**
- Rows: Query clusters
- Columns: Brand, Competitor A, Competitor B, Competitor C
- Cells: Green checkmark (cited), Red X (not cited), Yellow dash (sometimes cited)

**Below fold:** Query-level detail (expandable rows showing individual queries within each cluster)

**Key design decision:** The citation map makes the gap visible at a glance. A row of red Xs against a competitor's green checkmarks is immediately alarming — which is the correct emotional signal.

---

## Screen 3: Growth Opportunities

**Layout:** Left list (opportunity queue, scored) + Right detail panel

**Left list:**
- Cards with: Title, composite score (badge), GEO gap indicator (red/yellow/green), content type tag
- Sort: by score (default), by GEO gap, by SEO demand
- Filter: by content type, by query cluster

**Right detail panel (on card click):**
- Full opportunity details: query cluster, competitor coverage, brand coverage
- Score breakdown (horizontal bar chart with component scores)
- "Create Content Brief" CTA (primary button)

**Empty state:** "No opportunities in queue — Market Research Agent is scanning. Check back tomorrow."

---

## Screen 4: Agent Studio

**Layout:** 2-column grid of agent cards

**Each agent card shows:**
- Agent name + description (1 sentence)
- Current autonomy level (L1–L5) with colored badge
- Key stats: "Last 30 days — 24 briefs reviewed / 84% acceptance rate"
- Status indicator: Active / Idle / Needs configuration

**Click to expand:** Full configuration panel slides in from right  
- Autonomy level slider (L1–L5)
- Trigger configuration
- Quality threshold
- "View Activity Log" link

---

## Screen 5: Content Workflows (Kanban)

**Layout:** Horizontal Kanban board (5 columns)

**Columns:**
1. In Brief Generation
2. Brief Pending Approval
3. Expert Review
4. Governance Review
5. Ready to Publish

**Each card shows:**
- Content title
- Assigned strategist avatar
- Target publish date
- Status indicator (on-track / at-risk / blocked)
- Agent check status (green checkmarks for each completed agent review)

**Color coding:**
- Green border: On track
- Yellow border: At risk (within 2 days of SLA breach)
- Red border: Blocked (governance flag or expert overdue)

---

## Screen 6: Expert Network

**Layout:** Left list (expert profiles) + Right panel (active assignment tracker)

**Expert profile card:**
- Name + credential summary
- Expertise tags
- Performance stats: avg turnaround, quality score, acceptance rate
- Assignment status: Available / Assigned (piece title) / Pending

**Right panel — Assignment tracker:**
- Active briefs by status: Delivered, In Review, Overdue
- Overdue reminders (with "Send Reminder" button)

---

## Screen 7: Governance Review

**Layout:** List of pieces pending governance review

**Each row shows:**
- Content title
- Governance score (0–100 with color: ≥80 green, 60–79 yellow, <60 red)
- Violation summary: "2 flags — 1 high, 1 medium"
- Action buttons: Review / Approve / Request Revision

**Click to expand:**
- Full governance report (component scores, violation list)
- Each violation: severity badge, location in content, specific text flagged, recommendation
- Action buttons: Override (requires justification) / Send to revision

---

## Screen 8: Performance Intelligence

**Layout:** Top metrics row + Chart area + Content performance table

**Top row:** Content-influenced pipeline $, Organic sessions (30d), AI citation share trend, Platform vs. non-platform comparison

**Chart area (Recharts):**
- Left chart: Monthly organic sessions trend (line chart, 12 months)
- Right chart: Content-influenced pipeline by quarter (bar chart)

**Content performance table:**
- Sortable columns: Title, Sessions (30d), Avg Position, AI Cited (Y/N), Platform-Assisted (Y/N), Published Date
- Row actions: View, Refresh (if in decay), Archive

---

## Screen 9: Growth Sprint Planner

**Layout:** Sprint header (name, dates, progress) + Sprint backlog (cards)

**Sprint header:**
- Sprint name + date range
- Progress bar: 3/6 pieces published
- Velocity gauge: On track / At risk

**Sprint backlog cards:**
- Content title
- Priority rank
- Status (brief ready / expert assigned / in review / published)
- Days remaining to target publish
- Risk flag if blocked

**Bottom: Velocity chart** (Recharts bar chart — planned vs. actual pieces per sprint, last 4 sprints)

---

## Screen 10: Settings

**Layout:** Left nav (sections) + Right content panel

**Sections:**
- Integrations (Google Search Console, GA4, CRM, Slack)
- Brand Profile (guidelines, messaging pillars, forbidden phrases)
- Query Set (AI visibility query management)
- Team (members, roles, permissions)
- Notifications (email/Slack preferences)
- Billing (plan, usage)

**Integration cards:** Show connected/disconnected status, last sync time, "Connect" / "Configure" buttons
