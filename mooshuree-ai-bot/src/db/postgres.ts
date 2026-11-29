import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "../config/env";
import * as schema from "../models";
import { createLogger } from "../utils/logger";

const log = createLogger("postgres");

export const pool = new Pool({ connectionString: env.databaseUrl });

pool.on("error", (err) => log.error({ err }, "Idle client error"));

export const db = drizzle(pool, { schema });

export async function checkPostgres(): Promise<void> {
  await pool.query("SELECT 1");
}

export async function closePostgres(): Promise<void> {
  await pool.end();
}
