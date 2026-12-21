# RoxasGo v0.6.2 — Opt-in GPS distance examples

## Provisional fare reference

For traditional jeepneys, the September 28, 2026 national adjustment is ₱14 for the first 4 km. The Philippine Information Agency reported a discounted first-band minimum of ₱11.25 for students, senior citizens and PWD passengers. The current pilot uses ₱1.60 as a provisional succeeding-kilometer discounted example derived from the 20% statutory discount on ₱2. The actual posted matrix and route applicability must be checked before this is treated as a verified fare schedule.

The Roxas City tricycle entries remain provisional pending review of the signed local ordinance. Neither schedule is a special-trip or contractual quotation.

## GPS meter limits

- GPS starts only after a clear opt-in checkbox and a Start action.
- Distance is accumulated from successive accepted foreground location fixes. It is not a road-route distance or a verified franchised route.
- The current filter rejects stale, inaccurate, out-of-order and implausible fixes, as well as movement below its accuracy threshold. Gaps longer than 45 seconds are not bridged.
- Measurement pauses when the page is hidden. Browser behavior cannot guarantee continuous tracking when the phone is locked or the user switches apps.
- Raw coordinates and route history remain in transient browser memory. The fare API receives only measured distance in meters, the selected mode and passenger category.
- The API returns adjacent whole-kilometer examples, **not a legal fare range, charge, fare meter, or payment requirement**. Fractional-kilometer charging remains unsupported until the applicable official matrix is reviewed.
- GPS estimates can undercount slow movement, detours or missing signal intervals. Passengers must follow the fare matrix displayed inside the vehicle.
- The meter does not calculate special/contracted trips, register payments, support fare enforcement, dispatch a driver, or send an emergency alert.

## Verification and release gates

Automated tests cover fare calculations and GPS movement filtering. Before release, manually test on Android and iOS devices: permission denied/granted/revoked, stationary jitter, known-distance movement, poor accuracy, app background/foreground behavior, stop/resume/reset, and data non-disclosure.

Do not merge the GPS fare meter until device tests pass and the official fractional-kilometer rule is confirmed. Keep the displayed outputs explicitly provisional in the meantime.
