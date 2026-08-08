# Crowd Funding Platform — Project Tasks

## Status: Build passing, deployment successful

## Review fixes (completed)

- [x] Analyze codebase and confirm build/deploy is healthy
- [x] Create `.env.example` template for local setup
- [x] Add `db/seed.ts` seed script with sample data
- [x] Wire up `db:seed` npm script and document it in README
- [x] Remove stale `tsc-output.txt` / `build-output.txt` artifacts

## Code review fixes

- [x] Fix stale `dotenv` dependency comment in `db/seed.ts`
- [x] Create `.env` locally with the provided Neon DATABASE_URL
- [x] Create `.env.example` placeholder template
- [x] Scope `not-found.tsx` to the campaign route; make root 404 generic
- [x] Verify ErrorBoundary redundancy vs `app/error.tsx` (kept — it covers Header/Footer, which `app/error.tsx` does not)

## Historical note

Earlier, the build failed because `@/` only mapped to `./src/*` while the project uses
root-level `app/` and `db/` directories. Adding `@/app/*`, `@/db`, and `@/db/*` mappings
to `tsconfig.json` resolved all module-resolution errors.
</content>
