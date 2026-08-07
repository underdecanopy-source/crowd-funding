# AGENTS.md

This document describes the architecture of the crowdfunding platform for developers and AI agents working on this codebase.

## Project Overview

A basic crowdfunding platform. Users can publish campaigns with a funding goal and back campaigns with a named pledge. Built with Next.js 15 (App Router) and deployed on Vercel, with Neon Postgres (via Drizzle ORM) for persistence.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Frontend | React 19 |
| Build | Next.js (Turbopack / Webpack) |
| Styling | Tailwind CSS 4 |
| Database | Neon Postgres via Drizzle ORM |
| Language | TypeScript 5, strict mode |
| Deployment | Vercel |

## Directory Structure

```
├── app
│   ├── layout.tsx            # Root layout: Header, Footer, ErrorBoundary, global styles
│   ├── page.tsx              # Campaign list (/)
│   ├── loading.tsx           # Loading skeleton
│   ├── error.tsx             # Client error boundary
│   ├── not-found.tsx         # 404 page
│   └── campaigns
│       ├── new/page.tsx      # Create-campaign page (/campaigns/new)
│       └── [campaignId]/page.tsx  # Campaign detail + pledge page
├── db
│   ├── schema.ts            # Drizzle table definitions: campaigns, pledges
│   ├── index.ts             # Drizzle client (Neon adapter)
│   └── migrations/          # Drizzle Kit migrations (never edit an applied migration)
├── src
│   ├── actions/campaigns.ts # Server Actions ("use server") with Zod validation
│   ├── components
│   │   ├── Header.tsx        # Site header/nav
│   │   ├── Footer.tsx        # Site footer
│   │   ├── ProgressBar.tsx   # Funding progress bar
│   │   ├── CampaignCard.tsx  # Campaign card in the list
│   │   ├── StatusBadge.tsx   # Active/completed/ended badge
│   │   ├── CampaignFilters.tsx # Search / category / sort (client)
│   │   ├── PledgeForm.tsx    # Pledge form (client)
│   │   ├── NewCampaignForm.tsx # Create-campaign form (client)
│   │   ├── ErrorBoundary.tsx # Client error boundary
│   │   └── LoadingState.tsx  # Skeleton loading UI
│   ├── lib
│   │   └── format.ts        # Dollar/date/countdown formatting helpers
│   └── server
│       └── campaigns.ts     # Server-only DB queries (imported with `server-only`)
```

## Data Model

- `campaigns` — title, category, creator name, image URL, short/long description, funding goal (stored in cents)
- `pledges` — belongs to a campaign; backer name, pledge amount (cents), optional message

Raised amounts and backer counts are never stored directly — they're always computed by summing/counting `pledges` for a campaign (see `src/server/campaigns.ts`).

## Conventions

- Money is stored and passed around the server as integer cents; conversion to/from dollars happens only at the UI boundary (`src/lib/format.ts` and the Server Action input schemas).
- Server-only DB access lives in `src/server/campaigns.ts` (imported with `server-only`); Server Actions in `src/actions/campaigns.ts` are the only files client components should call for writes.
- Pages are server components that read data directly via `async` functions from `src/server/campaigns.ts`.
- Any change to `db/schema.ts` requires a corresponding migration via `npx drizzle-kit generate --name <description>`.

## Development Commands

```bash
npm run dev      # Start the Next.js dev server on port 3000
npm run build    # Production build
npm run start    # Start the production server
npm run db:generate  # Generate a Drizzle migration
npm run db:migrate   # Apply Drizzle migrations
