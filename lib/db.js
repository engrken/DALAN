import pg from "pg";

let pool;

function databaseConnectionString() {
  // The dedicated override is useful for isolated testing. Production falls
  // back to the pooled connection supplied by the RoxasGo Vercel-Neon link.
  const value = process.env.DALAN_DATABASE_URL || process.env.DATABASE_POSTGRES_URL;
  if (!value) throw new Error("RoxasGo database is not configured");
  return value;
}

export function getDb() {
  if (!pool) {
    const url = new URL(databaseConnectionString());
    if (!["postgres:", "postgresql:"].includes(url.protocol)) {
      throw new Error("RoxasGo database URL must use PostgreSQL");
    }
    if (["require", "prefer", "verify-ca"].includes(url.searchParams.get("sslmode"))) {
      url.searchParams.set("sslmode", "verify-full");
    }
    pool = new pg.Pool({
      connectionString: url.toString(),
      max: 2,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 8000
    });
  }
  return pool;
}

export async function getReportSummary() {
  const db = getDb();
  const [stats, list] = await Promise.all([
    db.query("SELECT status, count(*)::int AS count FROM public.dalan_reports GROUP BY status"),
    db.query("SELECT id, category, area, details, approx_lat, approx_lng, status, created_at, reviewed_at FROM public.dalan_reports ORDER BY created_at DESC LIMIT 75")
  ]);
  return { counts: Object.fromEntries(stats.rows.map(r => [r.status, r.count])), reports: list.rows };
}
