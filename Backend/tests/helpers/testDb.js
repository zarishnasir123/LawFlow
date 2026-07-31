import { pool } from "../../src/config/db.js";

// Reference data provisioned by schema.sql that suites rely on. Everything
// else is wiped between tests so no test depends on another's leftovers.
const KEEP_TABLES = new Set([
  "roles",
  "case_types",
  "courtrooms",
  "platform_settings",
]);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// TRUNCATE takes an AccessExclusiveLock on every target table. A feature that
// writes in the background AFTER its HTTP response returns — e.g. the signed-PDF
// compile fired via setImmediate — can still be committing when the next test's
// resetDb runs, and the two lock in opposite orders → PostgreSQL raises a
// deadlock (SQLSTATE 40P01). It's a harmless test-cleanup race, not an app bug,
// so we simply retry the wipe a few times, giving any lingering write a moment
// to finish. 55P03 (lock_timeout) is retried the same way.
async function truncateWithRetry(sql, attempts = 5) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      await pool.query(sql);
      return;
    } catch (err) {
      const transient = err?.code === "40P01" || err?.code === "55P03";
      if (!transient || attempt === attempts) throw err;
      await sleep(50 * attempt);
    }
  }
}

export async function resetDb() {
  const { rows } = await pool.query(
    `SELECT tablename FROM pg_tables WHERE schemaname = 'public'`
  );
  const targets = rows
    .map((r) => r.tablename)
    .filter((name) => !KEEP_TABLES.has(name));
  if (targets.length > 0) {
    await truncateWithRetry(
      `TRUNCATE TABLE ${targets.map((t) => `"${t}"`).join(", ")} RESTART IDENTITY CASCADE`
    );
  }
  // The commission rate is reference data too, but tests may change it —
  // restore the schema default so payment suites always start from 10%.
  await pool.query(
    `INSERT INTO platform_settings (id, commission_rate) VALUES (1, 10.00)
     ON CONFLICT (id) DO UPDATE SET commission_rate = 10.00`
  );
}

export async function closePool() {
  await pool.end();
}
