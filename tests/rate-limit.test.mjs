import assert from "node:assert/strict";
import test from "node:test";
import {createRateLimiter,rateLimitHeaders} from "../lib/rate-limit-core.mjs";

const secret = "unit-test-secret-material-that-is-long-enough-for-hmac-signing";

test("rate-limit counters store a keyed hash, not the client IP", async () => {
  let captured;
  const limiter = createRateLimiter({
    secret,
    now: () => Date.UTC(2026, 11, 21, 3, 4, 0),
    query: async (_sql, values) => {
      captured = values;
      return {
        rows: [{
          request_count: 2,
          window_start: new Date(Date.UTC(2026, 11, 21, 3, 0, 0))
        }]
      };
    }
  });
  const request = new Request("https://roxasgo.example/api/reports", {
    headers: {"x-real-ip": "203.0.113.25"}
  });

  const result = await limiter(request, {
    bucket: "reports-create",
    maxRequests: 5,
    windowSeconds: 600
  });

  assert.equal(result.allowed, true);
  assert.equal(result.remaining, 3);
  assert.equal(captured[0], "reports-create");
  assert.match(captured[1], /^[a-f0-9]{64}$/);
  assert.equal(captured[1].includes("203.0.113.25"), false);
  assert.equal(captured[2], 600);
});

test("rate limiter blocks requests over the bucket threshold", async () => {
  const now = Date.UTC(2026, 11, 21, 3, 4, 30);
  const limiter = createRateLimiter({
    secret,
    now: () => now,
    query: async () => ({
      rows: [{
        request_count: 6,
        window_start: new Date(Date.UTC(2026, 11, 21, 3, 0, 0))
      }]
    })
  });
  const request = new Request("https://roxasgo.example/api/reports", {
    headers: {"x-real-ip": "203.0.113.25"}
  });

  const result = await limiter(request, {
    bucket: "reports-create",
    maxRequests: 5,
    windowSeconds: 300
  });

  assert.equal(result.allowed, false);
  assert.equal(result.remaining, 0);
  assert.equal(result.retryAfterSeconds, 30);
});

test("rate-limit identities are isolated by bucket", async () => {
  const hashes = [];
  const limiter = createRateLimiter({
    secret,
    query: async (_sql, values) => {
      hashes.push(values[1]);
      return {rows: [{request_count: 1, window_start: new Date()}]};
    }
  });
  const request = new Request("https://roxasgo.example/api/login", {
    headers: {"x-real-ip": "203.0.113.25"}
  });

  await limiter(request, {bucket: "staff-login", maxRequests: 20, windowSeconds: 900});
  await limiter(request, {bucket: "trip-create", maxRequests: 20, windowSeconds: 3600});

  assert.notEqual(hashes[0], hashes[1]);
});


test("production refuses spoofable forwarded IP when trusted x-real-ip is missing", async () => {
  const limiter = createRateLimiter({
    secret,
    query: async () => ({rows: [{request_count: 1, window_start: new Date()}]})
  });
  const request = new Request("https://roxasgo.example/api/reports", {
    headers: {"x-forwarded-for": "198.51.100.8"}
  });
  const previous = process.env.NODE_ENV;
  process.env.NODE_ENV = "production";
  try {
    await assert.rejects(
      limiter(request, {bucket: "reports-create", maxRequests: 5, windowSeconds: 600}),
      /Trusted client IP is unavailable/
    );
  } finally {
    if (previous === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = previous;
  }
});


test("rate-limit response headers include a retry delay and safe quota metadata", () => {
  const headers = rateLimitHeaders({
    retryAfterSeconds: 42,
    limit: 120,
    remaining: 0
  });
  assert.equal(headers["Retry-After"], "42");
  assert.equal(headers["X-RateLimit-Limit"], "120");
  assert.equal(headers["X-RateLimit-Remaining"], "0");
  assert.equal(headers["Cache-Control"], "no-store");
});
