# RoxasGo v0.6.1 — Provisional tricycle and traditional-jeepney fare references

## Reference data and status

- **Roxas City tricycle:** the pilot stores the supplied 2024 schedule as provisional: first 2 km ₱15 regular / ₱10 for eligible student, senior-citizen and PWD passengers; ₱5 per succeeding whole kilometer. The signed Ordinance No. 024-2024 and any later amendments must be reviewed before the schedule can be called legally verified.
- **Traditional jeepney:** the national fare adjustment effective September 28, 2026 is ₱14 for the first 4 km and ₱2 per succeeding kilometer for regular passengers. The Philippine Information Agency reported a discounted minimum of ₱11.25 for students, senior citizens and PWD passengers. The ₱1.60 succeeding-kilometer discounted example is the 20%-discount calculation on ₱2 and remains provisional until checked against the applicable posted matrix.
- These values are **reference examples only**. They are not a route-specific fare quotation, a special-trip tariff, or a direction to collect a particular amount. The fare matrix displayed inside the vehicle takes precedence.
- Student discounts are subject to Republic Act No. 11314, eligibility and proof requirements, including the applicable weekend/holiday provisions.
- Overcharging penalty summaries remain unverified until the full signed local ordinance and applicability are reviewed.

## Fractional distance

The estimator intentionally accepts whole-kilometer examples only. It does not silently round a measured distance upward, interpolate a fractional-kilometer fare, or claim to know how the applicable route's official fare matrix handles a fraction of a kilometer.

## Calculations currently represented

- Roxas City tricycle regular: ₱15 + max(0, km - 2) × ₱5.
- Roxas City tricycle eligible discount: ₱10 + max(0, km - 2) × ₱5.
- Traditional PUJ regular: ₱14 + max(0, km - 4) × ₱2.
- Traditional PUJ discounted: ₱11.25 + max(0, km - 4) × ₱1.60, using the reported discounted initial amount and a provisional 20%-discount succeeding-kilometer example.
- No modern-jeepney rate, special/contracted-trip rate, or invented local route is inferred.

## Sources

- Philippine Information Agency, *LTFRB reminds PUV operators, drivers to display updated fare matrix*, September 28, 2026: https://pia.gov.ph/news/ltfrb-reminds-puv-operators-drivers-to-display-updated-fare-matrix/
- PTV News, *LTFRB releases new matrices for PUV fare hikes effective Sept. 28*: https://ptvnews.ph/ltfrb-releases-new-matrices-for-puv-fare-hikes-effective-sept-28/
- Republic Act No. 11314 (Student Fare Discount Act): https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/2/88836
- Daily Guardian, *New tricycle fare rates in Roxas City take effect today*, August 27, 2024: https://www.dailyguardian.com.ph/blog/new-tricycle-fare-rates-in-roxas-city-take-effect-today

## Release safeguards

Keep both schedules provisional until the actual current LTFRB matrix and signed Roxas City ordinance have been archived and reviewed. Do not enable route/fare verification based only on a news report or user-entered amount. Run `npm run test:fares` before any release.
