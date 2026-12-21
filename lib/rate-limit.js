import {createHmac} from "node:crypto";
import {getDb} from "./db";

const RATE_LIMIT_SQL = `
WITH boundary AS (
  SELECT to_timestamp(
    floor(extract(epoch FROM statement_timestamp()) / $3::double precision)
    * $3::double precision
  ) AS window_start
)
INSERT INTO public.dalan_api_rate_limits AS current_limit (
  bucket, subject_hash, window_start, request_count, expires_at
)
SELECT
  $1,
  $2,
  boundary.window_start,
  1,
  boundary.window_start + ($3::integer * 2) * interval '1 second'
FROM boundary
ON CONFLICT (bucket, subject_hash, window_start)
DO UPDATE SET request_count = LEAST(
  current_limit.request_count + 1,
  2147483647
)
RETURNING request_count, window_start
`;

function requestIp(request) {
  const raw = request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    "";
  const value = raw.trim();
  if (value && value.length <= 64) return value;
  if (process.env.NODE_ENV !== "production") return "local-development";
  throw new Error("Trusted client IP is unavailable");
}

export function createRateLimiter({query, secret, now = () => Date.now()}) {
  if (typeof query !== "function") throw new TypeError("A database query function is required");

  return async function enforce(request, {bucket, maxRequests, windowSeconds, subject} = {}) {
    if (typeof secret !== "string" || secret.length < 48) {
      throw new Error("Rate-limit signing secret is not configured");
    }
    if (typeof bucket !== "string" || !/^[a-z][a-z0-9_-]{1,47}$/.test(bucket)) {
      throw new TypeError("Invalid rate-limit bucket");
    }
    if (!Number.isSafeInteger(maxRequests) || maxRequests < 1 || maxRequests > 100000) {
      throw new TypeError("Invalid rate-limit threshold");
    }
    if (!Number.isSafeInteger(windowSeconds) || windowSeconds < 1 || windowSeconds > 86400) {
      throw new TypeError("Invalid rate-limit window");
    }

    let identity;
    if (subject !== undefined) {
      if (typeof subject !== "string" || !subject.trim() || subject.length > 256) {
        throw new TypeError("Invalid rate-limit subject");
      }
      identity = "identity:" + subject.trim().toLowerCase();
    } else {
      identity = "ip:" + requestIp(request);
    }

    const subjectHash = createHmac("sha256", secret)
      .update(bucket + "\0" + identity)
      .digest("hex");

    const result = await query(RATE_LIMIT_SQL, [bucket, subjectHash, windowSeconds]);
    const row = result?.rows?.[0];
    const count = Number(row?.request_count);
    const windowStart = new Date(row?.window_start).getTime();
    const currentTime = now();

    if (!Number.isSafeInteger(count) || count < 1 || !Number.isFinite(windowStart) || !Number.isFinite(currentTime)) {
      throw new Error("Rate-limit counter returned an invalid result");
    }

    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((windowStart + windowSeconds * 1000 - currentTime) / 1000)
    );

    return {
      allowed: count <= maxRequests,
      limit: maxRequests,
      requestCount: count,
      remaining: Math.max(0, maxRequests - count),
      retryAfterSeconds
    };
  };
}

export async function enforceApiRateLimit(request, options) {
  const limiter = createRateLimiter({
    query: (sql, values) => getDb().query(sql, values),
    secret: process.env.DALAN_ADMIN_SESSION_SECRET
  });
  return limiter(request, options);
}

export function rateLimitHeaders(result) {
  return {
    "Cache-Control": "no-store",
    "Retry-After": String(result.retryAfterSeconds),
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining)
  };
}
