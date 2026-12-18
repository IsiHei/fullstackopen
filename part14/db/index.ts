import { drizzle } from "drizzle-orm/node-postgres"
import * as schema from "./schema"

// this driver works both with Neon and with a Postgres on my own computer
export const db = drizzle(process.env.DATABASE_URL!, { schema })
