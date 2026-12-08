import { Elysia } from "elysia";
import { useErrors } from "@plinth/elysia-errors";

const app = useErrors(
  new Elysia({ name: "api" }).get("/api/health", () => ({
    status: "ok",
  })),
).listen({
  port: 3001,
  idleTimeout: 60,
});

export type App = typeof app;

console.log(`API started on http://localhost:${app.server?.port}`);

export default app;
