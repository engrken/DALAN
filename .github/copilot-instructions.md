# RoxasGo development instructions

RoxasGo is the commuter application for Roxas City, Capiz. DALAN is the repository name and former brand.

Use RoxasGo in new user-facing content. The current planner is an early demonstration, not verified navigation. Label route, fare and time estimates explicitly. Require source verification for fares and opt-in permission for location/trip sharing. Do not imply that branding or a successful build constitutes production readiness.

## Working practice

- Read existing code and applicable AGENTS.md files before editing. Keep changes focused and preserve unrelated work.
- Use the repository's existing dependencies and package manager. Do not invent test commands.
- Never print or commit credentials, environment files, personal student/customer data or production database exports.
- Prefer focused local checks. Batch changes to conserve CI and deployment quotas. Do not start cloud builds, deployments or migrations solely to validate documentation or development configuration.
- State what was actually verified and what remains untested. Successful compilation is not proof of live service or hardware correctness.
- GitHub Education entitlements belong to the eligible account/organization; repository configuration does not redeem benefits or supply public SaaS inference credits.

## Setup and validation

Available build check: npm run build. This repository currently has no committed package lock or test script. Review and commit a generated lockfile separately; do not claim reproducible installs before then.

See GITHUB_EDUCATION.md for cloud development and activation steps.

## GitHub Actions resource policy — mandatory

This repository belongs to the user's GitHub educational account. Treat the account's GitHub Actions allowance, included minutes, and concurrency as scarce resources. Minimize usage across all development work.

- Prefer focused local validation, static analysis, and existing results. Do not use GitHub Actions as an interactive development loop or run CI for every small commit.
- Batch related implementation work. Run only the essential final validation for a cohesive milestone or approved major release.
- Before pushing or opening a pull request, inspect workflow triggers and path filters to understand which runs will start. Avoid unnecessary push/PR triggers, throwaway branches, and temporary pull requests.
- Do not manually dispatch workflows, add frequent schedules, or initiate Actions runs merely to inspect, test, or demonstrate a feature.
- Avoid duplicate builds, redundant deploy jobs, oversized matrices, and unnecessary parallel jobs. Preserve sensible concurrency cancellation so superseded runs do not waste resources.
- Diagnose failed runs from logs first. When a retry is essential, rerun only the failed job(s) or the narrowest relevant workflow; do not rerun successful jobs or entire workflows without need.
- For documentation-only or policy-only commits, avoid triggering CI/deployment; use the [skip ci] commit-message convention where supported and appropriate.
- Preserve existing workflows and required checks. Do not disable Actions, weaken required checks, alter account billing/budget settings, or change workflow triggers solely to reduce usage unless the user explicitly authorizes that change.
- Follow this project's release policy. Group related changes and reserve Actions runs for essential consolidated validation and approved production releases; do not publish partial releases just to obtain feedback from CI.
- Never assume Actions usage is free or unlimited because a repository is public or the account has educational benefits.

The resource policy applies to every coding agent and contributor working in this repository.