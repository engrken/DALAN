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
