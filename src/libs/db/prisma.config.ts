import { defineConfig } from "prisma/config";

const databaseUrl =
  process.env.DATABASE_URL ??
  "postgresql://postgres:postgres@127.0.0.1:55433/plinth";

export default defineConfig({
  schema: "./src/schema.prisma",
  migrations: {
    path: "./migrations",
  },
  datasource: {
    url: databaseUrl,
  },
});
