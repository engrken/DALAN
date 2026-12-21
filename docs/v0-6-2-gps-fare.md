# RoxasGo v0.6.2 — Opt-in GPS distance examples

## Fare calculation

The GPS estimator must call the same integer-centavo fare engine as the manual fare guide. For the traditional-jeepney schedule, calculate the statutory 20% discount first (₱11.20 first-band base and ₱1.60 per succeeding whole kilometer), then round the final discounted total once to the nearest ₱0.25.

Examples under the provisional schedule:
- 4 whole km: ₱11.20 arithmetic → ₱11.25 displayed example.
- 5 whole km: ₱12.80 arithmetic → ₱12.75 displayed example.
- A GPS reading between 4 and 5 km returns these as adjacent whole-kilometer scenarios; it does not claim a lawful fare range or select a payable amount.

The actual posted matrix, route applicability and fractional-kilometer charging method must be reviewed before these values are promoted from provisional references. The Roxas City tricycle entries also remain provisional pending review of the signed local ordinance.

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
