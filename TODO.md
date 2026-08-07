# Crowdfund Platform Migration Plan — Progress Tracker

> Migration from TanStack Start on Netlify → Next.js 15 App Router on Vercel with Neon Postgres.

## 1. Framework & Config
- [x] Replace TanStack Start / Vite with Next.js 15 App Router
- [x] Add `next.config.ts`, `postcss.config.mjs`, updated `tsconfig.json`
- [x] Remove `netlify.toml`, `vite.config.ts`, `pnpm-lock.yaml`
- [x] Remove `@netlify/*` dependencies from `package.json`

## 2. Database — Neon Postgres
- [x] Swap Drizzle adapter from `drizzle-orm/netlify-db` → `drizzle-orm/neon-http` + `@neondatabase/serverless`
- [x] Update `db/index.ts` to use Neon connection string from `DATABASE_URL`
- [x] Update `drizzle.config.ts` to output to `db/migrations`
- [x] Move migrations from `netlify/database/migrations` → `db/migrations`
- [x] Keep `db/schema.ts` unchanged (schema is identical)
- [x] Update `.env.example` with Neon `DATABASE_URL`

## 3. Server Layer
- [x] Create `src/server/campaigns.ts` (server-only DB queries)
- [x] Create `src/actions/campaigns.ts` ("use server" Server Actions with Zod)
- [x] Delete old `campaigns.server.ts` and `campaigns.functions.ts`

## 4. Routing & Pages
- [x] `src/routes/__root.tsx` → `app/layout.tsx`
- [x] `src/routes/index.tsx` → `app/page.tsx`
- [x] `src/routes/campaigns/new.tsx` → `app/campaigns/new/page.tsx`
- [x] `src/routes/campaigns/$campaignId.tsx` → `app/campaigns/[campaignId]/page.tsx`
- [x] Add `loading.tsx`, `error.tsx`, `not-found.tsx`
- [x] Delete old `src/routes/`, `src/router.tsx`, `src/routeTree.gen.ts`

## 5. Components
- [x] Update Header, Footer, StatusBadge, CampaignCard to use `next/link`
- [x] Add client components: CampaignFilters, PledgeForm, NewCampaignForm
- [x] Fix `@/src/...` import paths → `@/...`

## 6. Docs & Cleanup
- [x] Rewrite `README.md` (Next.js/Vercel/Neon, data migration instructions)
- [x] Rewrite `AGENTS.md` (new architecture)
- [x] Rewrite `TODO.md`
- [x] Delete `netlify/` folder and remove all Netlify references

## 7. Verification
- [ ] Run `npm install`
- [ ] Run `npm run build` to verify no TypeScript / build errors
- [ ] Set `DATABASE_URL` in Vercel dashboard and deploy

## 8. Cleanup
- [x] Remove leftover `.netlify/` directory
- [x] Remove leftover `.tanstack/` directory
