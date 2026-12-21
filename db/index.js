import "server-only";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema.js";

const url = process.env.TURSO_DATABASE_URL;
if (!url) {
    throw new Error("TURSO_DATABASE_URL is not set. Add it to .env.local.");
}

const client =
    globalThis.__mindvaultLibsql ??
    createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });

if (process.env.NODE_ENV !== "production") {
    globalThis.__mindvaultLibsql = client;
}

export const db = drizzle(client, { schema });