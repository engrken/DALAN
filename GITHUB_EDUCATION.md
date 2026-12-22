# GitHub Education development setup

This repository is prepared for the owner's eligible faculty benefits. Repository configuration does not activate a subscription, guarantee a Codespaces allowance, or claim student-only partner offers.

## Use now

Open the repository's Code menu and create a Codespace only after confirming the billing owner and available quota. Use a 2-core machine where suitable. Alternatively, open the repository with VS Code Dev Containers. The container recommends the official GitHub Copilot extensions; sign in with the eligible GitHub account.

Dependencies and the application are not automatically started by opening the container:

```sh
npm ci
npm run dev
```

The supported runtime is Node.js 24. The committed package lock is used for repeatable dependency installation. The main validation commands are `npm run test:fares` and `npm run build`.

Forwarded ports must remain private. Configure development credentials only through Codespaces secrets or an ignored local environment file. Never put production credentials in a Codespace.

## Benefit activation and quotas

- Redeem or verify Copilot at https://github.com/settings/copilot using the eligible faculty account. Faculty approval does not by itself prove Copilot was redeemed.
- Teacher Team benefits are redeemed for an eligible educational organization through https://github.com/education/teachers. Personal repositories are not automatically converted to a Team. Do not transfer repositories merely to claim a benefit.
- Confirm Codespaces usage and billing in GitHub settings before creating a machine. Do not assume a student/Pro core-hour allowance applies to a faculty account. Core-hours scale with CPU count and storage is accounted separately.
- Set a short idle timeout, stop unused machines, and delete those no longer needed. Closing a browser tab alone is not a reliable stop action.
- Evaluate each partner offer for faculty eligibility, expiration and project use before redemption. Preserve a migration path for expiring credits.

## Release separation

Codespaces and Copilot are development conveniences only. They do not change the Vercel project, database environment, production branch, secrets, or deployment policy. Keep production deployments consolidated on `main`.

## GitHub Actions limits and operating policy (checked 2026-12-22)

This repository is currently public. GitHub's standard GitHub-hosted runners are free for public repositories and do not draw down the account's included compute usage. If the repository becomes private or internal, standard-runner compute is charged against the billing account's monthly included compute allowance instead: GitHub Free lists $12 and GitHub Pro lists $18. This is a monetary compute allowance, not a guaranteed fixed number of minutes. Recheck the billing account and current GitHub documentation before changing repository visibility or runner type.

Other limits still matter:

- GitHub Free currently lists 500 MB of Actions artifact storage and 10 GB of cache storage per repository; GitHub Pro lists 1 GB of artifact storage and the same 10 GB per-repository cache allowance. Keep artifacts short-lived and only when they are required for review or delivery.
- A GitHub-hosted job can run for at most 6 hours. Workflow, event-queue, concurrency, and API limits also apply and can change.
- Educational eligibility does not by itself prove which personal-account plan, Codespaces allowance, Team benefit, or billing budget is active. Check the account's own Billing and Education settings before using a paid or metered benefit.

Repository safeguards:

- Use one consolidated, path-filtered pull-request workflow for dependency audit, secret scanning, tests and production build.
- Do not also run the same full workflow on pushes to the same pull-request branch; that duplicates work.
- Use the committed lockfile with `npm ci`. CI must not commit generated lockfiles, dispatch follow-up runs, or upload duplicate lockfile artifacts.
- Keep workflow permissions read-only unless a specific reviewed task needs writes. Do not add matrix fan-out or manual reruns just to repeat successful checks.
- Batch related code changes, then run one consolidated validation. Never change billing budgets, runner type, repository visibility, or workflow availability without explicit authorization.

Official references:
- [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
- [GitHub Actions limits](https://docs.github.com/en/actions/reference/limits)
- [Product usage included with each plan](https://docs.github.com/en/billing/reference/product-usage-included)
