# Prototype Overview

## Purpose

The interactive prototype demonstrates the core user experience of the Agentic Organic Growth OS. It is designed to make the product concept tangible for reviewers evaluating the product direction.

The prototype uses realistic mock data to show what the platform feels like in active use — not a slide deck, but a working simulation of the actual product.

---

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Charts | Recharts |
| Icons | lucide-react |
| Routing | react-router-dom v6 |
| State | React hooks (useState, useEffect) |

---

## Design System

**Primary color:** `#2563EB` (blue-600)  
**Background:** `#F8FAFC` (slate-50)  
**Sidebar:** `#1E293B` (slate-800)  
**Sidebar active:** `#334155` (slate-700)  
**Success:** `#22C55E` (green-500)  
**Warning:** `#F59E0B` (amber-500)  
**Error:** `#EF4444` (red-500)  
**Text primary:** `#0F172A` (slate-900)  
**Text secondary:** `#64748B` (slate-500)

---

## 10 Pages

| # | Route | Page Name | Primary Feature Demonstrated |
|---|-------|-----------|------------------------------|
| 1 | `/` | Executive Command Center | Organic Growth Score, top metrics, recent activity |
| 2 | `/visibility` | AI Search Visibility | GEO visibility dashboard, citation tracking, competitor comparison |
| 3 | `/opportunities` | Growth Opportunities | Scored opportunity queue, opportunity detail cards |
| 4 | `/agent-studio` | Agent Studio | Agent configuration cards, autonomy level selectors |
| 5 | `/workflows` | Content Workflows | Kanban board with content pipeline stages |
| 6 | `/experts` | Expert Network | Expert profiles, matching status, delivery tracking |
| 7 | `/governance` | Governance Review | Governance review queue, violation reports, score breakdowns |
| 8 | `/performance` | Performance Intelligence | Attribution charts, per-content performance table |
| 9 | `/sprint` | Growth Sprint Planner | Sprint view, backlog, velocity tracking |
| 10 | `/settings` | Settings | Integrations, brand profile config, team management |

---

## Mock Data Scenario

The prototype uses a consistent scenario throughout all 10 pages:

**Company:** A fictional B2B SaaS company ("GrowthCo") in the sales tech space  
**Team size:** 8 people (Head of Content, SEO/GEO Lead, 2 Content Strategists, 2 Writers, 1 Content Ops, 1 Expert Coordinator)  
**Organic Growth Score:** 62/100 (developing stage; clear improvement opportunity visible)  
**Key tension:** AI visibility has dropped 18% over 60 days — competitor published a comprehensive guide that is now consistently cited in "sales enablement software" and "B2B content ROI" query clusters  
**Sprint in progress:** 6 pieces in the June Sprint 1, aiming to recover AI citation share  
**Pipeline connected:** CRM integration shows $1.2M pipeline influenced by organic content YTD

---

## Navigation

Sidebar navigation (persistent left panel) with:
- Company logo + team name
- 10 navigation items with icons
- Active state indicator
- Notification badges (Governance: 3 pieces pending review, Sprint: 2 pieces at risk)

---

## Running the Prototype

```bash
cd prototype
npm install
npm run dev
```

Runs at `http://localhost:5173`
