-- Historical fare-guide calculation note. Migration 006 reconciles the
-- reported ₱11.25 minimum and removes this temporary rounding field.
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
  discount_description = 'Historical calculation note: 20% discount arithmetic gives ₱11.20 on the ₱14.00 first-four-kilometer fare and ₱1.60 per succeeding whole kilometer. The current displayed minimum is reconciled by migration 006.',
  source_name = 'LTFRB traditional-PUJ fare matrix effective 2026-09-28; PIA advisory and published LTFRB explanation',
  source_url = 'https://pia.gov.ph/news/ltfrb-reminds-puv-operators-drivers-to-display-updated-fare-matrix/',
  verification_notes = 'Temporary migration field retained only so existing branch histories apply in order. Migration 006 removes this field and stores the reported ₱11.25 discounted minimum. Keep the fare schedule provisional until the applicable current posted matrix and route scope are checked.',
  updated_at = now()
WHERE schedule_code = 'PUJ_TRADITIONAL_2026_09';
