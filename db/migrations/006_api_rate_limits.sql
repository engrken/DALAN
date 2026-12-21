-- RoxasGo v0.7.0: short-lived API abuse counters.
-- Stores keyed HMACs of client identifiers, never raw IP addresses.
CREATE TABLE IF NOT EXISTS public.dalan_api_rate_limits (
  bucket varchar(48) NOT NULL
    CHECK (bucket ~ '^[a-z][a-z0-9_-]{1,47}$'),
  subject_hash char(64) NOT NULL
    CHECK (subject_hash ~ '^[0-9a-f]{64}$'),
  window_start timestamptz NOT NULL,
  request_count integer NOT NULL DEFAULT 1
    CHECK (request_count >= 1),
  expires_at timestamptz NOT NULL,
  PRIMARY KEY (bucket, subject_hash, window_start),
  CHECK (expires_at > window_start)
);

CREATE INDEX IF NOT EXISTS dalan_api_rate_limits_expiry_idx
  ON public.dalan_api_rate_limits (expires_at);

-- Keep failed-login rows bounded. Existing lockout data is retained while
-- active and can be removed after its last attempt ages out.
ALTER TABLE public.dalan_staff_attempts
  ADD COLUMN IF NOT EXISTS last_attempt_at timestamptz NOT NULL DEFAULT now();

CREATE INDEX IF NOT EXISTS dalan_staff_attempts_last_attempt_idx
  ON public.dalan_staff_attempts (last_attempt_at);
