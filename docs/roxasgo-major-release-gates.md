# RoxasGo consolidated release gates

## Release approach

Ship related work as one consolidated production release from `main`. Do not deploy a series of partial feature releases. Until the release gates below are satisfied, keep work in GitHub branches and do not promote it to production.

## Vercel Hobby safeguards

**Plan eligibility is a release gate:** Vercel's Terms of Service restrict Hobby to personal or non-commercial use. Resource headroom does not grant permission for commercial use. Before a public operational launch, confirm that RoxasGo remains personal/non-commercial under Vercel's terms. If RoxasGo will be operated commercially, for a business, or with revenue/paid users, do not use Hobby for that operation; obtain approval before moving to an eligible paid plan. No plan change or paid usage is authorized by this development work.

- Keep the existing `roxasgo` Vercel project and Hobby plan for personal/non-commercial development only; do not create a replacement project or upgrade the plan without explicit approval.
- Production deployments come from `main` only. Preview deployments remain disabled to conserve deployment/build capacity.
- Use GitHub checks for source validation where possible. Do not trigger repeated Vercel builds just to test individual commits.
- Do not add paid Vercel features, extra sandboxes, storage products, external services or billing commitments without explicit approval.
- Keep build output, serverless function usage, execution time, requests and logs under review. Do not use Vercel as a substitute for a persistent background worker or guaranteed GPS service.
- A single release candidate should contain all related UI, API, schema, dependency, documentation and footer/version changes.

## Production Vercel and Neon environment

A read-only review of the current Vercel environment-variable names showed that `DATABASE_POSTGRES_URL`, the Neon password variables, and `DALAN_STAFF_BOOTSTRAP_HASH` are currently assigned to Preview rather than Production. Production has some Neon host/database/user metadata, but that is not a complete usable connection string. Do not copy a preview database URL or password into Production or assume that it points to the intended Neon branch. Before any production deployment that enables database-backed features, provision and verify a dedicated Production pooled connection to the RoxasGo Neon main branch and set the one-time staff bootstrap hash in the Production environment. Do not reveal the values during verification.

## Vercel Hobby resource envelope (checked 2026-12-21)

The Hobby plan is a constrained free tier, not an unlimited production compute service. Current Vercel documentation lists these limits relevant to RoxasGo:

- **Builds and deployments:** 100 builds per hour, 100 deployments per day, and a 45-minute maximum build time per deployment.
- **Build machine:** fixed Basic machine with 2 vCPUs, 8 GB RAM and 64 GB disk.
- **Serverless Functions:** 300-second maximum duration, 2 GB memory and 1 vCPU maximum on Hobby.
- **Monthly included usage:** 1 million function invocations, 4 active CPU-hours, 360 GB-hours of provisioned memory, 100 GB fast data transfer and 10 GB fast origin transfer.
- **Other relevant allowances:** 5,000 image transformations per month, 300,000 image-cache reads and 100,000 image-cache writes.

Usage limits can pause affected features or the project; Hobby overages are not a routine pay-as-you-go buffer. Separately, Vercel reserves the right to disable or remove Hobby projects under its Terms, and the personal/non-commercial restriction applies even when usage remains below every technical quota. Some exceeded allowances require waiting for the quota window to reset. Treat these as published limits at the date above and re-check Vercel's current plan documentation before a release.

**RoxasGo operating rule:** do not spend Vercel builds on per-commit previews or incremental feature releases. Use GitHub Actions for tests, dependency audit, secret scanning and build validation. Deploy one consolidated release from main after acceptance; monitor function invocations, active CPU, provisioned memory, data transfer and image optimization. Do not upgrade the plan, enable paid add-ons, or create billing commitments without explicit approval.

## Backend and migration gates

- Restore and verify the archived production Neon `main` branch before enabling database-backed features.
- Confirm that Vercel production has the correct Neon integration variables. The application supports `DALAN_DATABASE_URL` as an explicit override and `DATABASE_POSTGRES_URL` as the integration fallback.
- Apply the DALAN-namespaced migrations to the RoxasGo database only, in numeric order, with schema inspection before and after. Never apply them to SAGA, CLEAR or another product.
- Keep database connection pooling low and use the Neon pooled URL. Do not create preview Neon branches or seed production data for tests.
- Apply `006_api_rate_limits.sql` after `005_puj_discount_rounding.sql` only after the existing production main branch is restored and inspected. Never run this migration against an archived or preview branch.
- API abuse limits use the hosting platform's trusted client-IP header and persist only keyed HMAC hashes in expiring counters; raw client IPs are not stored in the rate-limit table. The signing secret is DALAN_ADMIN_SESSION_SECRET.
- The private cleanup function lives at `api/daily-prune.js` and is declared with Vercel Schedules `schedule/v1beta`. Keep this target private; do not add a public unauthenticated cleanup URL or a long-lived deployment-protection bypass secret.
- Ensure the staff bootstrap hash is present in the correct protected production environment before initial staff enrollment. Never move or reveal a plaintext bootstrap token in source code.

## Functional and privacy acceptance

- Test commuter PWA navigation, map attribution, reports and offline behavior on desktop and mobile.
- Test staff roles, authorization boundaries, login lockout, session expiration and audit records.
- Verify trip-sharing consent, viewer/owner privileges, pause/resume, expiry and revocation. Confirm the app makes no claim of guaranteed background location or emergency dispatch.
- Test GPS fare filtering on real Android and iOS devices, including permission refusal/revocation, stationary jitter, poor accuracy, hidden-app pause and known-distance comparison. The fare estimator must not display a fare scenario until at least 1 km of accepted movement is recorded.
- Keep all routes and fares unverified until official source records and field checks are complete. Keep fractional-kilometer calculations disabled unless the actual applicable fare matrix supports a documented rule.
- Shared API throttling is implemented for bootstrap (5/hour), staff sign-in (20/15 minutes), commuter reports (10/hour), trip creation (20/hour), partner applications (5/day), both public fare-estimation endpoints (120/15 minutes), and consented trip safety actions (30/15 minutes). Live-trip GPS polling and health checks are deliberately excluded. Validate thresholds, response headers and multi-instance behavior in CI before release.
- To reduce Hobby invocations and database writes, traveler GPS updates are sent no more often than every 20 seconds and trusted-contact viewers refresh every 20 seconds while visible. Stale-location indication remains 45 seconds. Do not shorten these intervals without rechecking the Hobby function-invocation budget.
- Expired trip records, staff sessions, rate-limit counters and stale login-attempt records are cleaned by one **private Vercel Schedule** at 03:00 Asia/Manila daily. It targets a private function (no public URL) and uses the Schedules SDK to reject non-schedule invocations. Hobby scheduling has a 15-minute jitter window; execution is best-effort and can be delayed or missed. The cleanup is idempotent, so the next successful run reconciles expired rows.
- Complete privacy/retention review, real device acceptance, accessibility review and production smoke tests.

## GitHub Actions and educational-account safeguards

The repository is currently public. GitHub's standard hosted runners are free for public repositories and do not draw down included compute usage. If the repository becomes private or internal, standard-runner use is charged against the billing account's included monthly compute amount; current published amounts are $12 for GitHub Free and $18 for GitHub Pro, expressed as monetary allowance rather than fixed minutes. GitHub Free lists 500 MB of Actions artifact storage and GitHub Pro lists 1 GB; both list 10 GB of cache storage per repository. These plan values and technical limits can change, so check the account's own Billing and Education settings before relying on an allowance. Faculty eligibility does not itself confirm a personal account's active plan or Codespaces quota.

- Keep dependency audit, Gitleaks, private Schedules SDK import, unit tests and the Next.js build in one consolidated workflow.
- Use one path-filtered `pull_request` trigger (plus deliberate manual `workflow_dispatch` when needed). Do not also run a full `push` workflow on the same PR head branch; that duplicates validation. The two events were both observed on the ancestry-reconciliation commit and both passed; the duplicate push trigger has now been removed.
- Use the committed `package-lock.json` with `npm ci`. CI does not write generated lockfiles back to Git, dispatch a second run, or upload a duplicate lockfile artifact.
- Workflow permissions are read-only. Redundant standalone dependency and secret-scan workflows have been removed because those gates already run in the consolidated validation job.
- Do not add broad triggers, job matrices, routine manual reruns, caches or artifacts without a concrete need. Prefer one validation per batched code change and rerun only failed jobs when justified.

Official references: [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [Actions limits](https://docs.github.com/en/actions/reference/limits), and [usage included with each plan](https://docs.github.com/en/billing/reference/product-usage-included). Checked 2026-12-22.

## Final production checklist

- [ ] Dependencies use current stable, security-patched versions and a committed, reproducible lockfile.
- [ ] GitHub CI passes install, fare/GPS/rate-limit tests, dependency audit, Gitleaks and a production build using Node 24.
- [ ] The daily cleanup schedule is present on the Production deployment and its authenticated execution is verified after release.
- [ ] Hobby plan eligibility is confirmed for the intended RoxasGo use; otherwise stop and obtain explicit approval for a suitable paid plan before commercial/public operations.
- [ ] Database branch, environment variables and ordered migrations are verified.
- [ ] No secrets or private data are present in the repository, client bundle, responses or logs.
- [ ] All commuter, staff, partner, privacy and device flows pass acceptance tests.
- [ ] Route/fare source limitations remain visible and accurate.
- [ ] Footer/version and release notes identify the consolidated release.
- [ ] Deploy to production once from `main`, then run smoke checks and inspect Vercel runtime errors.
- [ ] Keep a documented rollback commit and do not deploy follow-up fragments as part of the same release.

The target public-launch version is not assigned until route/fare, safety, privacy and operational requirements are accepted.
