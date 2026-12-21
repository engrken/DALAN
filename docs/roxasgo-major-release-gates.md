# RoxasGo consolidated release gates

## Release approach

Ship related work as one consolidated production release from `main`. Do not deploy a series of partial feature releases. Until the release gates below are satisfied, keep work in GitHub branches and do not promote it to production.

## Vercel Hobby safeguards

- Keep the existing `roxasgo` Vercel project and Hobby plan; do not create a replacement project or upgrade the plan.
- Production deployments come from `main` only. Preview deployments remain disabled to conserve deployment/build capacity.
- Use GitHub checks for source validation where possible. Do not trigger repeated Vercel builds just to test individual commits.
- Do not add paid Vercel features, extra sandboxes, storage products, external services or billing commitments without explicit approval.
- Keep build output, serverless function usage, execution time, requests and logs under review. Do not use Vercel as a substitute for a persistent background worker or guaranteed GPS service.
- A single release candidate should contain all related UI, API, schema, dependency, documentation and footer/version changes.

## Backend and migration gates

- Restore and verify the archived production Neon `main` branch before enabling database-backed features.
- Confirm that Vercel production has the correct Neon integration variables. The application supports `DALAN_DATABASE_URL` as an explicit override and `DATABASE_POSTGRES_URL` as the integration fallback.
- Apply the DALAN-namespaced migrations to the RoxasGo database only, in numeric order, with schema inspection before and after. Never apply them to SAGA, CLEAR or another product.
- Keep database connection pooling low and use the Neon pooled URL. Do not create preview Neon branches or seed production data for tests.
- Ensure the staff bootstrap hash is present in the correct protected production environment before initial staff enrollment. Never move or reveal a plaintext bootstrap token in source code.

## Functional and privacy acceptance

- Test commuter PWA navigation, map attribution, reports and offline behavior on desktop and mobile.
- Test staff roles, authorization boundaries, login lockout, session expiration and audit records.
- Verify trip-sharing consent, viewer/owner privileges, pause/resume, expiry and revocation. Confirm the app makes no claim of guaranteed background location or emergency dispatch.
- Test GPS fare filtering on real Android and iOS devices, including permission refusal/revocation, stationary jitter, poor accuracy, hidden-app pause and known-distance comparison.
- Keep all routes and fares unverified until official source records and field checks are complete. Keep fractional-kilometer calculations disabled unless the actual applicable fare matrix supports a documented rule.
- Complete privacy/retention review, rate limiting, accessibility review and production smoke tests.

## CI lockfile handling

The feature validation workflow resolves dependencies on Node 24 and stores its generated `package-lock.json` as a one-day GitHub Actions artifact. Review that artifact and commit the lockfile into the consolidated release branch before running the main-branch CI workflow, which uses `npm ci`. A temporary CI lockfile is not a substitute for a committed release lockfile.

## Final production checklist

- [ ] Dependencies use current stable, security-patched versions and a committed, reproducible lockfile.
- [ ] GitHub CI passes install, unit tests, security checks and a production build using Node 24.
- [ ] Database branch, environment variables and ordered migrations are verified.
- [ ] No secrets or private data are present in the repository, client bundle, responses or logs.
- [ ] All commuter, staff, partner, privacy and device flows pass acceptance tests.
- [ ] Route/fare source limitations remain visible and accurate.
- [ ] Footer/version and release notes identify the consolidated release.
- [ ] Deploy to production once from `main`, then run smoke checks and inspect Vercel runtime errors.
- [ ] Keep a documented rollback commit and do not deploy follow-up fragments as part of the same release.

The target public-launch version is not assigned until route/fare, safety, privacy and operational requirements are accepted.
