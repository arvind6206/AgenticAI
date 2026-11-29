import { defineConfig } from "drizzle-kit";
import "dotenv/config"

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error("DATABASE_URL not found");
}

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url
  },
});
