-- RoxasGo migration 006: reconcile the provisional discounted traditional-PUJ base.
-- Migration 005 introduced the temporary rounding field; the current displayed
-- minimum is ₱11.25. The succeeding ₱1.60 whole-kilometer example remains
-- provisional. Fractional-kilometer billing is not enabled.
ALTER TABLE public.dalan_fare_schedules
  DROP COLUMN IF EXISTS rounding_increment_cents;

UPDATE public.dalan_fare_schedules
SET
  discount_base_cents = 1125,
  discount_extra_cents = 160,
  reported_alternative_discount_cents = NULL,
  discount_description = 'Reported discounted minimum ₱11.25 for the first 4 km; ₱1.60 per succeeding whole kilometer is a provisional 20%-discount example. Check the current posted matrix.',
  source_name = 'LTFRB September 28, 2026 traditional-PUJ fare matrix, as reported by PTV News and the Philippine Information Agency',
  source_url = 'https://ptvnews.ph/ltfrb-releases-new-matrices-for-puv-fare-hikes-effective-sept-28/',
  verification_notes = 'The Philippine Information Agency reported a ₱11.25 discounted minimum. Keep this schedule provisional until the current posted matrix, succeeding-kilometer amount, route applicability and fractional-kilometer billing are reviewed. Do not present these examples as a legally certified fare.',
  updated_at = now()
WHERE schedule_code = 'PUJ_TRADITIONAL_2026_09';
