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

## 2026-12-21 — API abuse controls and retention hardening

### Implemented on the integration branch

- Added a shared, database-backed fixed-window rate limiter for staff sign-in (20 requests / 15 minutes), initial staff bootstrap (5 / hour), commuter reports (10 / hour), trip-share creation (20 / hour), and partner applications (5 / day).
- Rate-limit identities are HMAC-SHA-256 keyed with the existing DALAN_ADMIN_SESSION_SECRET; the rate-limit table stores keyed hashes, not raw IP addresses. Vercel's trusted client-IP header is used for the IP identity.
- Added db/migrations/006_api_rate_limits.sql to create expiring counters and a retention timestamp/index for stale failed-login attempts. It has not been applied to Neon.
- Updated the safety assistance action to reject a second request while one is already pending or acknowledged.
- Extended the daily cleanup endpoint to remove expired rate-limit buckets and stale login-attempt records as well as expired trip and staff sessions.
- Added automated unit tests for identifier hashing, limit enforcement, retry timing and bucket isolation, and included all test files in npm test and the GitHub validation workflow.
- Added a private Vercel Schedules function target at `api/daily-prune.js`, declared in `vercel.json` for 03:00 Asia/Manila every day. It is invoked by the scheduler without exposing a public URL; Hobby has a 15-minute jitter window. The idempotent cleanup consumes one scheduled function invocation on each run.
- Updated the privacy notice to disclose the temporary pseudonymous rate-limit identifier and best-effort scheduled cleanup.

### Verification still pending

- GitHub Actions run [#41](https://github.com/engrken/DALAN/actions/runs/50939730016) passed clean lockfile validation, npm ci, production dependency audit, Gitleaks, private schedule SDK/function import, all fare/GPS/rate-limit/retention tests and the Next.js production build.
- GitHub Actions run [#45](https://github.com/engrken/DALAN/actions/runs/50940173798) passed those same gates after the shared-trip branding/polling and safety-action throttle changes.
- Inspect the migration against the restored production Neon main branch before applying it. No Neon branch was restored, created or modified during this work.
- Verify the scheduled cleanup after the eventual single Production release; cron delivery can be delayed or missed, so the next run must safely reconcile expired rows.
- Perform a security review of the rate-limit thresholds and an accessibility/privacy review before public rollout.

### Deployment status

Feature branch only. No Vercel Preview or Production deployment was created. Keep the entire integration chain in draft until the dependency branches and launch gates are resolved.


### Additional Vercel Hobby eligibility gate

- Recorded the current Vercel Terms restriction: Hobby is for personal or non-commercial use only. Staying below compute/build quotas does not make commercial operation permissible. The nature of RoxasGo's eventual public operation must be checked before launch; no paid-plan upgrade or billing change was made.


- Extended the shared API rate limiter to both public fare-estimation GET endpoints (GPS fare examples and the manual fare guide), using 120 requests per 15-minute window per client IP. Live-trip polling and the health route remain excluded to avoid degrading monitoring/availability.


## 2026-12-22 — final pilot UX and Hobby efficiency pass

- Reduced traveler-side live GPS uploads from a 12-second minimum interval to 20 seconds, and trusted-contact shared-viewer refresh from 15 to 20 seconds. This lowers function calls/database writes while keeping the page's 45-second stale-location warning.
- Corrected the shared-trip page title and visible brand from DALAN to RoxasGo.
- Added the shared-trip page and live-trip component to the mandatory integration/security workflow path filters, so these routes are checked on future changes.
- Reconfirmed the rate-limit dependency lockfile resolves Vercel CLI config 0.6.1 and Zod 4.6.7. GitHub Actions run [#41](https://github.com/engrken/DALAN/actions/runs/50939730016) passed clean lockfile refresh, npm ci, production dependency audit, Gitleaks, private schedule SDK/function import, all unit tests and the Next.js production build. This run predates the final shared-trip branding/polling changes; another workflow run is triggered by the expanded path filters.
- The branch remains a draft integration branch. No Vercel Preview/Production deployment, Neon branch action, migration, seed or database mutation was performed.

- Added a 30-per-15-minute IP-based throttle to consented trip safety actions (check-ins, monitoring grants/revocations, assistance request/cancellation). Live GPS PATCH updates and trusted-contact GET polling remain unthrottled beyond their existing frequency gates so that safety updates are not delayed.

- Added the 1 km minimum accepted-movement threshold in the GPS fare UI, estimator library and API, with a unit-test assertion; no fare example is returned for shorter GPS traces.
- CI now watches both shared-trip screens and LiveTrip component changes, in addition to the API, migration, privacy and schedule files.

## 2026-12-22 — GitHub Actions efficiency and dependent-branch integration

- Consolidated dependency audit, Gitleaks, private Schedules SDK import, all unit tests and the Next.js build into the single RoxasGo validation workflow. Removed the duplicate dependency-security and secret-scan workflows; their checks remain in the consolidated job.
- Made the workflow read-only and path-filtered. Removed CI lockfile write-back, the follow-up workflow dispatch, and the duplicate one-day lockfile artifact. Validation now uses the committed lockfile with `npm ci`.
- Retained only the path-filtered `pull_request` trigger after verifying it runs for PR #5. The temporary push + pull-request duplication on the ancestry-reconciliation SHA produced two successful runs (#50947180405 and #50947174027); the redundant feature-branch push trigger has now been removed so future PR updates run one consolidated validation.
- Documented GitHub Actions compute, storage and Codespaces eligibility caveats in `GITHUB_EDUCATION.md`, and added the same safeguards to `.github/copilot-instructions.md` for development agents.
- Reviewed the 11 commits on the dependent base branch since the common ancestor. Their nine changed paths overlap with the current integration tree; the newer integration versions were retained as the resolution. A two-parent merge commit adds the base branch history without force-updating the feature ref or discarding the existing integration tree.
- The targeted validation on the resulting feature head is the required verification gate. No manual workflow dispatch, Vercel deployment, Neon branch action, database migration, seed or database mutation was performed.
