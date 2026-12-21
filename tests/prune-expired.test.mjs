import assert from "node:assert/strict";
import test from "node:test";
import {pruneExpiredRecords} from "../lib/prune-expired-core.mjs";

test("retention cleanup removes only expired records and returns counts", async () => {
  const statements = [];
  const counts = [3, 2, 7, 1];
  const result = await pruneExpiredRecords(async sql => {
    statements.push(sql);
    return {rowCount: counts[statements.length - 1]};
  });

  assert.equal(statements.length, 4);
  assert.match(statements[0], /dalan_trip_shares WHERE expires_at <= now\(\)/);
  assert.match(statements[1], /dalan_staff_sessions WHERE expires_at <= now\(\)/);
  assert.match(statements[2], /dalan_api_rate_limits WHERE expires_at <= now\(\)/);
  assert.match(statements[3], /dalan_staff_attempts WHERE last_attempt_at/);
  assert.deepEqual({
    expiredTripSessionsRemoved: result.expiredTripSessionsRemoved,
    expiredStaffSessionsRemoved: result.expiredStaffSessionsRemoved,
    expiredRateLimitBucketsRemoved: result.expiredRateLimitBucketsRemoved,
    staleStaffAttemptRowsRemoved: result.staleStaffAttemptRowsRemoved
  }, {
    expiredTripSessionsRemoved: 3,
    expiredStaffSessionsRemoved: 2,
    expiredRateLimitBucketsRemoved: 7,
    staleStaffAttemptRowsRemoved: 1
  });
  assert.ok(Number.isFinite(Date.parse(result.timestamp)));
});

test("retention cleanup propagates database errors", async () => {
  await assert.rejects(
    pruneExpiredRecords(async () => { throw new Error("database unavailable"); }),
    /database unavailable/
  );
});
