import {getDb} from "./db";
import {createRateLimiter,rateLimitHeaders} from "./rate-limit-core.mjs";

export {createRateLimiter,rateLimitHeaders};

export async function enforceApiRateLimit(request, options) {
  const limiter = createRateLimiter({
    query: (sql, values) => getDb().query(sql, values),
    secret: process.env.DALAN_ADMIN_SESSION_SECRET
  });
  return limiter(request, options);
}
