export async function pruneExpiredRecords(query) {
  if (typeof query !== "function") {
    throw new TypeError("A database query function is required");
  }

  const [trips, sessions, rateLimits, attempts] = await Promise.all([
    query("DELETE FROM public.dalan_trip_shares WHERE expires_at <= now()"),
    query("DELETE FROM public.dalan_staff_sessions WHERE expires_at <= now()"),
    query("DELETE FROM public.dalan_api_rate_limits WHERE expires_at <= now()"),
    query("DELETE FROM public.dalan_staff_attempts WHERE last_attempt_at <= now() - interval '30 days' AND (locked_until IS NULL OR locked_until <= now())")
  ]);

  const count = result => Number.isSafeInteger(result?.rowCount) && result.rowCount >= 0
    ? result.rowCount
    : 0;

  return {
    expiredTripSessionsRemoved: count(trips),
    expiredStaffSessionsRemoved: count(sessions),
    expiredRateLimitBucketsRemoved: count(rateLimits),
    staleStaffAttemptRowsRemoved: count(attempts),
    timestamp: new Date().toISOString()
  };
}
