# RoxasGo Development Log

## 2026-12-21 — v0.7.0 prelaunch integration checkpoint

**Status:** development branch only; not deployed to Vercel Production.

### Implemented

- Applied RoxasGo brand assets and name across commuter, staff, privacy and partner views; updated PWA metadata and service-worker cache identity.
- Unified manual fare and GPS scenario calculations using integer centavos and one final quarter-peso rounding step for the traditional-jeepney discounted example.
- Kept fractional-kilometer charging unsupported, and preserved opt-in foreground-only GPS behavior with raw position data remaining client-side.
- Reconciled the fare migration sequence and removed the duplicate discount correction migration.
- Updated the server-side PostgreSQL helper to prefer an explicit database URL, fall back to the Vercel Neon pooled variable, verify TLS and keep the per-instance pool low.
- Updated the release candidate dependencies to Next.js 16.5.3, React 19.3.1 and Node.js 24; generated and committed the npm lockfile.
- Added CI checks for clean lockfile installation, production dependency audit, Gitleaks secret scanning, fare/GPS unit tests and Next.js production build.
- Added Dependabot, repository development instructions, a Node 24 Dev Container and major-release gates.
- Configured Vercel Preview deployments to be disabled and Git deployment policy to allow main only.

### Verification

- GitHub Actions run [#12](https://github.com/engrken/DALAN/actions/runs/50825191121): Node 24 install, fare/GPS tests and Next.js build passed.
- GitHub Actions run [#13](https://github.com/engrken/DALAN/actions/runs/50825466750): dependency audit, Gitleaks secret scan, fare/GPS tests and Next.js build passed.
- No Vercel Preview or Production deployment was created.
- No Neon branch was created, no Neon branch was unarchived, and no database migration, seed or data mutation was run.

### Production release blockers

- Neon project dalan-db currently has only the existing main branch and Neon reports it as archived. Any restoration/activation must preserve that existing branch; do not create a preview branch.
- The Vercel Production environment does not currently have the pooled Neon connection URL/password or DALAN_STAFF_BOOTSTRAP_HASH; those variables are present only for Preview. Provision and verify the correct Production connection to the existing Neon main branch and the one-time staff bootstrap hash before enabling database-backed production features.
- Validate the archived current LTFRB traditional-PUJ fare matrix, the signed Roxas City tricycle ordinance, route applicability and fractional-distance interpretation before calling fare schedules verified.
- Complete Android/iOS device acceptance for GPS, privacy/retention and accessibility review, staff-role security checks, route-data field verification and production UAT.

### Release policy

Keep this work in the feature-branch integration chain. Do not merge/deploy it in fragments. Once all related development and acceptance work is complete, create one major release candidate, validate it, merge to main, deploy once to Production and perform a consolidated smoke test.