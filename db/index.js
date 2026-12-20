import "server-only";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema.js";
import fs from "node:fs";
import path from "node:path";

const dbpath = path.join(process.cwd(), "data", "mindvault.db")

fs.mkdirSync(path.dirname(dbpath), { recursive: true })

const sqlite = globalThis.__mindvaultSqlite ?? new Database(dbpath);

if (process.env.NODE_ENV !== "production") {
    globalThis.__mindvaultSqlite = sqlite
}
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");

export const db = drizzle(sqlite, { schema })