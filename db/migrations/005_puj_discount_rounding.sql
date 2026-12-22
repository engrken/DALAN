-- DALAN/RoxasGo v0.6.1: retain the exact 20% PUJ calculation and apply the
-- published nearest-quarter-peso matrix rounding to the final discounted total.
-- This migration is additive and safe to re-run.
ALTER TABLE public.dalan_fare_schedules
  ADD COLUMN IF NOT EXISTS rounding_increment_cents integer NOT NULL DEFAULT 0;

ALTER TABLE public.dalan_fare_schedules
  DROP CONSTRAINT IF EXISTS dalan_fare_schedules_rounding_increment_nonnegative;

ALTER TABLE public.dalan_fare_schedules
  ADD CONSTRAINT dalan_fare_schedules_rounding_increment_nonnegative
  CHECK (rounding_increment_cents >= 0);

UPDATE public.dalan_fare_schedules
SET
  rounding_increment_cents = 25,
  reported_alternative_discount_cents = NULL,
  discount_description = 'Statutory 20% discount: exact base ₱11.20 and ₱1.60 per succeeding whole kilometer; round the final calculated fare to the nearest ₱0.25 as shown by the LTFRB matrix.',
  source_name = 'LTFRB traditional-PUJ fare matrix effective 2026-09-28; PIA advisory and LTFRB Chair fare-rounding explanation',
  source_url = 'https://tribune.net.ph/2026/09/27/ltfrb-drivers-may-collect-fare-hike-without-physical-matrix',
  verification_notes = 'The exact 20% calculation is ₱11.20 on the ₱14.00 first-four-kilometer fare and ₱1.60 per succeeding kilometer. LTFRB matrix rounding to the nearest ₱0.25 produces a displayed discounted minimum of ₱11.25; round the final trip total after applying the exact discount formula. PIA reported the LTFRB direction to display the updated matrix on 2026-09-28: https://pia.gov.ph/news/ltfrb-reminds-puv-operators-drivers-to-display-updated-fare-matrix/. Retain status as provisional until the archived official matrix and route applicability are checked.',
  updated_at = now()
WHERE schedule_code = 'PUJ_TRADITIONAL_2026_09';

-- Other schedules deliberately retain exact-centavo behavior until their
-- own authority-published rounding policy is documented.
