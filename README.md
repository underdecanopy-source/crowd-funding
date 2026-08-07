# Seedling — Crowdfunding Platform

A full-stack crowdfunding platform where anyone can publish a fundraising campaign, set a funding
goal and deadline, and back campaigns created by others. Built with Next.js (App Router), React,
and Neon Postgres.

## Features

- **Browse & discover** — campaign grid with live funding progress, status badges, and featured campaigns
- **Search & filter** — search by title, creator, or description; filter by category; sort by newest, most raised, or most backed
- **Pagination** — virtualized page-by-page navigation over the campaign catalog
- **Platform stats** — total raised, total campaigns, active campaigns, and total backers
- **Create a campaign** — title, category, funding goal, deadline, cover image with live preview, short & full description
- **Campaign deadlines** — campaigns can have an optional end date; ended/expired campaigns show a countdown and stop accepting pledges
- **Campaign status** — each campaign is derived as `active`, `completed` (goal reached), or `expired` (deadline passed)
- **Back a campaign** — pledge with a name, amount, and optional message; pledges validate against active/completed/ended status
- **Live updates** — funding progress and backer counts are computed live from pledges after every donation
- **Professional UI** — sticky header, footer, skeleton loading states, error boundary, empty states, and responsive cards

## Tech stack

- **Next.js 15** (App Router + React 19) for routing, SSR, and Server Actions
- **Tailwind CSS 4** for styling
- **Neon Postgres** with **Drizzle ORM** for persistence
- **Zod** for end-to-end input validation
- **TypeScript 5** in strict mode
- Deployed on **Vercel**

## Project structure

```
├── app                            # Next.js App Router pages
│   ├── layout.tsx                 # Root layout (Header, Footer, error boundary)
│   ├── page.tsx                   # Campaign list (/)
│   └── campaigns
│       ├── new/page.tsx           # Create-campaign page
│       └── [campaignId]/page.tsx  # Campaign detail + pledge page
├── db
│   ├── schema.ts                  # Drizzle schema: campaigns, pledges
│   ├── index.ts                   # Drizzle client (Neon adapter)
│   └── seed.ts                    # Sample data seeder (npm run db:seed)
├── src
│   ├── actions/campaigns.ts       # Server Actions with Zod validation
│   ├── components                 # Header, Footer, forms, cards, states
│   ├── lib/format.ts              # Currency, date, and countdown helpers
│   └── server/campaigns.ts        # Server-only DB queries
└── public/                        # Static assets (favicon, placeholder image)
```

## Data model

- **campaigns** — title, category, creator name, image URL, short/long description, funding goal
  (cents), optional deadline (`ends_at`), and a `featured` flag
- **pledges** — belongs to a campaign; backer name, pledge amount (cents), optional message

Raised amounts and backer counts are never stored directly — they are always computed by
summing/counting `pledges` for a campaign.

## Running locally

1. Install dependencies:

```bash
npm install
```

2. Create a free Neon database at <https://neon.tech>, then copy the pooled connection string.

3. Configure the connection string. A template is provided in `.env.example`:

```bash
cp .env.example .env
# edit .env and set DATABASE_URL to your Neon connection string
```

4. Apply the database migrations:

```bash
npm run db:migrate
```

5. (Optional) Seed the database with sample campaigns and pledges:

```bash
npm run db:seed
```

6. Run the dev server:

```bash
npm run dev
```

## Migrating existing data from Netlify Database

If you already have data in a Netlify-managed Postgres database, export it and import it into Neon
before deploying. The schema is identical, so the Drizzle migrations in `db/migrations` apply
cleanly.

```bash
# 1. Dump the existing Netlify Postgres database
pg_dump "OLD_DATABASE_URL" --schema=public --no-owner --no-privileges > dump.sql

# 2. Restore into your Neon database
psql "NEW_NEON_DATABASE_URL" -f dump.sql

# 3. (Optional) verify the data
psql "NEW_NEON_DATABASE_URL" -c "select count(*) from campaigns;"
```

## Deploying on Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import the project in the Vercel dashboard.
3. Add the `DATABASE_URL` environment variable (your Neon connection string) under
   **Project Settings → Environment Variables**.
4. Deploy. The Next.js build is detected automatically.

## Making schema changes

Edit `db/schema.ts`, then generate a migration:

```bash
npx drizzle-kit generate --name <description>
```

Apply it locally with:

```bash
npm run db:migrate
```

## Conventions

- Money is stored and passed around the server as integer cents; conversion to/from dollars happens
  only at the UI boundary (`src/lib/format.ts` and server input schemas).
- Server-only DB access lives in `src/server/campaigns.ts` (imported with `server-only`); Server
  Actions in `src/actions/campaigns.ts` are the only way routes/components write data.
- Pages read data directly via server components / `async` functions in `src/server/campaigns.ts`.
