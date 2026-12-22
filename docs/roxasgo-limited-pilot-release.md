# RoxasGo v0.8.0 — Limited Client-Side Pilot

Release scope: 22 December 2026  
Base: latest main commit at release-branch creation  
Deployment posture: Vercel Production, SSO protection retained for all deployments

## Included
- Responsive RoxasGo trip-planning interface.
- External Google Maps directions opened only after the user chooses the action.
- Interactive OpenStreetMap city-map embed for Roxas City.
- Optional one-time browser geolocation request; no watch/continuous tracking and no RoxasGo API upload.
- Optional device marker on OpenStreetMap, requiring a separate action. Coordinates are then sent to OpenStreetMap in the embed URL.
- Optional rear-camera preview with no audio, capture, recording, upload, or storage by RoxasGo.
- PWA manifest and minimal offline fallback. The service worker caches only the generic offline page.
- Privacy and device-permission disclosure; noindex metadata and security headers.
- One pull-request validation workflow for dependency audit, unit tests, and Next.js production build. The secret scan remains a separate read-only PR check.

## Explicitly excluded
- Fare matrix, manual fare examples, and GPS fare estimates.
- Community reports and public alerts.
- Trip creation, trip sharing, tracking, trusted contacts, and staff location access.
- Partner applications and administration/control panels.
- Database-backed rate limits, cleanup jobs, and all Neon migrations.
- Claims that any route, stop, operator, fare, ETA, or vehicle status is verified.

## Data handling
- No database connection is included and no database-backed feature is presented.
- Location is requested only by a user action and held in memory in the active page.
- Location is sent to OpenStreetMap only when the user chooses to show the marker. It is sent to Google Maps only when the user chooses directions with device location as the origin.
- Camera preview uses the device browser stream only. Camera and microphone permissions are not requested on page load; microphone use is disabled.
- The service worker caches only the generic offline page and does not cache map tiles, coordinates, or route inputs.
- Vercel SSO protection is required for the entire deployment. This is a QA pilot, not a public commuter launch.

## Validation and release gates
- npm ci
- npm audit --omit=dev --audit-level=high
- npm test
- npm run build
- Gitleaks pull-request scan
- Verify Production retains Vercel SSO protection for all deployments.
- Test Android and iOS browsers: location denied/allowed/cleared, marker hidden/shown, directions handoff, camera permission, stop on background/navigation, PWA install, and offline fallback.
- Verify no route, fare, tracking, reports, partner or staff features are exposed.

Neon is intentionally unchanged: no branch unarchive, connection strings, credentials, schema changes, migrations, or data operations were performed.
