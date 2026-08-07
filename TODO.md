# Fix Build Failure — Path Alias Resolution

## Problem
The `@/` alias in `tsconfig.json` only mapped to `./src/*`, but the project uses root-level
`app/` and `db/` directories. The following imports failed to resolve on Vercel build:
- `@/app/globals.css` (real file at `./app/globals.css`)
- `@/db` and `@/db/schema` (real files at `./db/`)

## Steps
- [x] Analyze codebase and identify root cause
- [x] Update `tsconfig.json` `paths` to add `@/app/*` and `@/db/*` mappings
- [x] Verify path aliases resolve with `npx tsc --noEmit` (no errors — all `@/` imports resolve)

## Note
A full `next build` also requires the `DATABASE_URL` environment variable to be set
(`db/index.ts` throws at module load when it is empty). This is a deployment/runtime config
concern, separate from the path-alias fix above. On Vercel it is set via project env vars;
locally it belongs in `.env` (see `.env.example`).
