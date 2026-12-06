# DALAN v0.6.1 — Provided tricycle and jeepney fare matrices

## Reference data

- **Roxas City tricycle:** The pilot retains the user-supplied 2024 schedule as provisional: first 2 km ₱15 regular and ₱10 for eligible student/PWD/senior passengers, plus ₱5 per succeeding whole kilometer. The signed ordinance and any amendments have not yet been independently reviewed, so DALAN does not label this schedule legally verified.
- **Traditional jeepney, effective 2026-09-28:** The announced national rate is ₱14 for the first 4 km and ₱2 per succeeding kilometer. Students, senior citizens and PWD passengers receive the statutory 20% discount. The exact 20% calculation for the first band is ₱11.20 (80% of ₱14); the exact additional-kilometer calculation is ₱1.60 (80% of ₱2).
- **Why the published discounted minimum is ₱11.25:** LTFRB's fare matrices round the calculated amount to the nearest ₱0.25. Thus ₱11.20 is the unrounded arithmetic and ₱11.25 is the displayed/collected matrix amount for the first band. It is not a competing fare rate. The final trip total is rounded once to the nearest quarter-peso after adding the unrounded discounted base and discounted additional-kilometer amounts.
- The government confirmed that the revised fare matrix was to be displayed inside PUVs and made available through the LTFRB website. PIA reported the LTFRB advisory on 2026-09-28. Daily Tribune reported the LTFRB chair's explanation that the full 20% discount is retained and that ₱11.25 is the discounted minimum for the first four kilometers.
- **Legal/source state:** the rates are retained as provisional until an archived copy of the actual signed/current LTFRB traditional-PUJ matrix is added to DALAN's source record and checked against the route's applicable board. Do not claim DALAN itself is the legal source of fare collection.
- Student discount applies on weekends and holidays while enrolled, subject to Republic Act No. 11314 and proof-of-eligibility requirements.
- Ordinance overcharging penalty tiers remain user-supplied. The full signed ordinance and applicability have not been checked; legal-enforcement display remains qualified.

## Why whole-kilometer only?

The pilot does not infer fareable fractions of a kilometer. It refuses a 2.3 km input instead of rounding the distance upward and potentially overstating a fare. This is a hypothetical whole-kilometer sample, not a GPS-derived journey quotation. Passengers should check the fare matrix displayed in the vehicle.

## Calculations

- Tricycle regular: ₱15 + max(0, km - 2) × ₱5.
- Tricycle eligible discounted: ₱10 + max(0, km - 2) × ₱5 (distinct city-supplied amount; not an extra automatic 20% discount).
- Traditional PUJ regular: ₱14 + max(0, km - 4) × ₱2.
- Traditional PUJ discounted: [₱11.20 + max(0, km - 4) × ₱1.60], then round the calculated fare to the nearest ₱0.25.
- Special/contracted trips: no supplied rates; no computational value is returned.
- No other fares or modern jeepney fares are automatically assumed.

## Source references

- Philippine Information Agency, **LTFRB reminds PUV operators, drivers to display updated fare matrix**, 2026-09-28: https://pia.gov.ph/news/ltfrb-reminds-puv-operators-drivers-to-display-updated-fare-matrix/
- Daily Tribune, **LTFRB: Drivers may collect fare hike without physical matrix**, 2026-09-27: https://tribune.net.ph/2026/09/27/ltfrb-drivers-may-collect-fare-hike-without-physical-matrix
- Republic Act No. 11314 (Student Fare Discount Act): https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/2/88836

## Security and operations

- Rates live in independent DALAN Neon DB table `dalan_fare_schedules`; status remains provisional.
- API `/api/fare-guide?mode=tricycle&distanceKm=3&passenger=student`; only validated enumerated inputs and whole-km bounds.
- No GPS or other commuter PII is sent to estimate a fare.
- System tests: `npm run test:fares`.
- A signed ordinance copy, archived LTFRB matrix, official fractional-kilometer rule and route-specific applicability must be verified before upgrading the schedules from provisional to verified.
