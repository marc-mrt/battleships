import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";
import type { Database } from "./db";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SCHEMA_PATH = join(__dirname, "../../db/schema.sql");

// Fixed key so concurrent server starts serialise on the same advisory lock.
const SCHEMA_LOCK_KEY = 918273645;

export async function runMigrations(db: Database): Promise<void> {
  console.log("[Database] Running migrations...");

  const client = await db.connect();
  try {
    const schema = readFileSync(SCHEMA_PATH, "utf-8");
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock($1)", [SCHEMA_LOCK_KEY]);
    await client.query(schema);
    await client.query("COMMIT");
    console.log("[Database] Migrations completed successfully");
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch {
      // Connection already broken; keep the original error.
    }
    console.error("[Database] Migration failed:", error);
    throw error;
  } finally {
    client.release();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const pool = new pg.Pool({
    connectionString: process.env.DATABASE_CONNECTION_STRING,
  });
  try {
    await runMigrations(pool);
    await pool.end();
  } catch {
    process.exit(1);
  }
}
