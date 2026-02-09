# CLAUDE.md — Riven

## What Is This?

Riven is a real-time freight market intelligence platform — "Unusual Whales for freight." It gives retail traders an edge in Forward Freight Agreement (FFA) markets by combining live vessel tracking, freight rate analytics, AI-powered signals, and directional forecasts into a single map-first command center.

**Brand:** Riven (meaning "torn apart by force" — markets get riven by events, trade routes get riven by geopolitics) **Domain:** onriven.com **Audience:** Retail traders who want to trade freight derivatives (FFAs) via IBKR/CME/SGX

---

## Architecture

```
apps/
  web/          → Next.js 14 (App Router) — the command center dashboard
  api/          → Hono on Bun — data pipeline + REST/WebSocket API
packages/
  shared/       → TypeScript types, constants, utilities shared between apps
docs/
  prototype/    → Original React prototype (Riven_CommandCenter.jsx)
  research/     → FFA market research brief
  architecture/ → Backend architecture specification
```

## Design System

Riven's visual identity: **dark terminal × clean minimal**. Bloomberg's information density with Linear's design taste. Built by someone who trades.

### Colors

```
bg:       #060a12    (near-black)
bgAlt:    #0c1220    (card backgrounds)
ocean:    #0a1628    (map background)
land:     #1a2540    (landmasses)
border:   #1a2340    (subtle dividers)

text:     #e8ecf4    (primary text)
sub:      #8a98b4    (secondary text)
dim:      #5a6882    (tertiary/labels)
green:    #06d6a0    (bullish, positive, active)
red:      #ef4444    (bearish, negative, critical)
amber:    #f59e0b    (warning, neutral, panamax)
blue:     #3b82f6    (info, supramax)
purple:   #a855f7    (container segment)
cyan:     #22d3ee    (accent)
```

### Typography

- **Data/numbers:** JetBrains Mono (monospace)
- **UI/labels:** Instrument Sans (sans-serif)
- Rates, percentages, timestamps → always monospace
- Navigation, descriptions → sans-serif

### Vessel Segment Colors

- Capesize: #06d6a0 (green)
- Panamax: #f59e0b (amber)
- Supramax: #3b82f6 (blue)
- Container: #a855f7 (purple)
- Tanker (VLCC): #ef4444 (red)

### Signal Severity

- Critical: red border-left, pulsing dot
- High: amber border-left
- Medium: blue border-left
- Low: dim border-left

---

## Core Product Concept

### The Map is the Anchor

The 2D Mercator map (with 3D globe toggle) is the centerpiece — not a tab, not a feature. Everything else is a layer on top of the map. Panels slide in from the sides as overlays.

### Key Features (MVP)

1. **Live vessel map** — AIS positions, color-coded by segment, laden/ballast status
2. **Signal feed** — AI-generated alerts (rate spikes, geopolitical events, port congestion)
3. **Route monitor** — FFA contract pricing with directional signals (bull/bear)
4. **AI forecast** — 30-day directional predictions with confidence scores and factor breakdown
5. **Fleet intelligence** — Vessel counts, utilization rates, BDI trend chart

### Data Sources

- **AIS positions:** aisstream.io (free WebSocket)
- **Container rates:** Freightos FBX API (free)
- **Dry bulk indices:** Scraped from public sources (BDI, BCI, BPI, BSI)
- **Signals/forecasts:** Claude API (Sonnet) for narrative generation
- **News/events:** RSS feeds + scraping

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Monorepo | Turborepo + pnpm |
| Frontend | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Maps (2D) | HTML Canvas (custom Mercator projection) |
| Maps (3D) | Three.js |
| Charts | Recharts |
| API | Hono on Bun |
| Database | PostgreSQL + TimescaleDB |
| Cache/Queue | Redis (Upstash) |
| AI | Claude API (Sonnet) |
| Auth | Clerk |
| Payments | Stripe |
| Deploy | Vercel (web) + Railway (API) |

---

## Code Conventions

- TypeScript strict mode everywhere
- Functional components with hooks (no class components)
- Named exports for components, default exports for pages
- Constants in SCREAMING_SNAKE_CASE
- Use `const` over `let`, never `var`
- Prefer early returns over nested conditionals
- Error boundaries around every major UI section
- All API responses typed with shared package types

### File Naming

- **Components:** `PascalCase.tsx`
- **Utilities:** `camelCase.ts`
- **Constants:** `SCREAMING_SNAKE.ts`
- **Pages:** `page.tsx` (Next.js App Router convention)

---

## Important Context

- Retail traders are the target audience, not institutional shipping desks
- The product should feel like a secret weapon, not an enterprise tool
- FFA trading is accessible via IBKR with $5-15K margin on CME/SGX
- Signal quality > signal quantity — fewer, higher-confidence alerts
- AI forecasts must always include confidence scores and disclaimers
- Never present forecasts as financial advice
