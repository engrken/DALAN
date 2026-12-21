# RoxasGo development instructions

RoxasGo is the commuter application for Roxas City, Capiz. DALAN is the repository name and former brand.

Use RoxasGo in new user-facing content. The app is a restricted prelaunch pilot, not verified navigation. Label route, fare and time estimates explicitly. Require authoritative source verification for fares and opt-in permission for location/trip sharing. Do not imply branding, a passing build, or a production deployment alone constitutes launch readiness.

## Working practice

- Read existing code and applicable AGENTS.md files before editing. Preserve unrelated work.
- Use the repository's npm scripts and committed package lock. Do not invent validation commands.
- Never print or commit credentials, environment files, personal commuter data or production database exports.
- Keep deployments main-only and batch related work into one consolidated production release. Do not create Vercel preview deployments on Hobby for routine validation.
- Avoid Neon preview branches, heavy production queries, test seeds and unapproved paid services.
- State what was actually verified and what remains untested. Compilation is not proof of live data or hardware correctness.

## Validation

- Node.js 24 is the supported runtime.
- Run `npm ci`, `npm run test:fares`, and `npm run build`.
- GitHub Actions performs dependency audit and secret scanning.
- Real-device GPS behavior, official route/fare applicability, privacy retention and production smoke checks still require explicit acceptance.
