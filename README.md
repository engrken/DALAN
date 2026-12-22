# RoxasGo

**Your City. Your Route. Your Ride.**

RoxasGo is a commuter-first web application for Roxas City, Capiz. It is intended to help residents, students and visitors understand local tricycle and traditional-jeepney services through carefully sourced information.

> **Current status: restricted prelaunch pilot.** The current application is not verified navigation and must not be used as the sole basis for an actual journey, fare dispute or emergency response.

## Current capabilities under development

- Mobile-first commuter PWA and local trip-planning interface.
- Map display and opt-in, foreground-only trip sharing.
- Revocable temporary viewer links and optional check-ins.
- Moderated commuter issue reports.
- Role-based staff administration and operator-interest intake.
- Provisional fare references and an opt-in GPS distance estimator.

These capabilities are not all approved for public use. Verified route coverage, reliable trip times, official route applicability, and a complete safety-response operation are not yet available.

## Product and data boundaries

- Routes are not published as verified without an authoritative source and field review.
- Fare references remain provisional until the current LTFRB matrix and signed local ordinance are checked.
- Fractional-kilometer billing and special-trip tariffs are not inferred.
- GPS sharing is explicit and revocable. The browser does not promise background tracking.
- Internal assistance requests are not connected to police, fire, medical dispatch or guaranteed emergency response.
- Do not submit names, contact information, plates, student IDs, health data or other unnecessary personal information in community reports.

## Hosting and release policy

- Existing Vercel project: `roxasgo`, linked to `engrken/DALAN`.
- Production branch: `main`; production deployment only for a consolidated, verified release.
- Avoid routine preview deployments, extra build jobs and unnecessary redeployments while on Vercel Hobby.
- Do not add paid services, upgrade plans, or create additional Neon branches without explicit approval.
- Keep Vercel SSO protection enabled until public-release security and privacy gates are satisfied.

## Database and operations

The database schema still carries the legacy `dalan_*` namespace. It is isolated to the RoxasGo Neon project and must never be applied to CLEAR, SAGA or another application. The production Neon `main` branch must be restored and checked before API-backed features are enabled. Apply migrations in numeric order, review each schema change, and never seed or test against production data.

The server-only database helper accepts `DALAN_DATABASE_URL` as an explicit override and `DATABASE_POSTGRES_URL` as its pooled Neon fallback. A review of the current Vercel variable targets found the connection URL and password assigned to Preview, not Production. Configure and verify a Production connection to the RoxasGo Neon main branch before enabling production database-backed features. Never reuse a Preview connection URL without confirming its branch, and never print or expose credentials.

## Development

```bash
npm install
npm run dev
```

The app uses Next.js, React, PostgreSQL via `pg`, and MapLibre GL. Run the fare/GPS unit tests with `npm run test:fares` before a consolidated release.

## Release acceptance

A production release requires a successful production build, dependency/security checks, database migration review, route/fare source verification, staff-role and consent tests, Android/iOS GPS testing, privacy/retention review, accessibility checks, and production smoke tests. Deploy once after all related changes pass; do not deploy each feature separately.
