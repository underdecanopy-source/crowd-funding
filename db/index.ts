import 'server-only'
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Connection string from Neon dashboard. On Vercel, set DATABASE_URL in the
// project's environment variables. Locally, add it to `.env`.
const connectionString = process.env.DATABASE_URL ?? "";

if (!connectionString) {
  throw new Error(
    "DATABASE_URL is not set. Copy .env.example to .env and add your Neon connection string.",
  );
}

const sql = neon(connectionString);

export const db = drizzle({ client: sql, schema });

