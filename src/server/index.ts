import { prisma } from "@plinth/db";
import { useErrors } from "@plinth/elysia-errors";
import { Elysia, ValidationError, problem } from "elysia";
import { auth } from "./auth";
import { getAppConfig } from "./config";
import { internalNoteRoutes, publicNoteRoutes } from "./features/note/routes";

const internalRoutes = new Elysia({ name: "internal" }).use(
  internalNoteRoutes,
);

const app = useErrors(
  new Elysia({ name: "api" }).onError(({ error }) => {
    if (error instanceof ValidationError) {
      return problem(422, {
        title: "Validation error",
        detail: "Check the submitted data",
      });
    }
  }),
)
  .mount(auth.handler)
  .group("/api/internal", (app) => app.use(internalRoutes))
  .group("/api", (app) =>
    app
      .get("/health", () => ({ status: "ok" }))
      .get("/health/db", async () => {
        await prisma.$queryRaw`SELECT 1`;

        return { status: "ok" };
      })
      .use(publicNoteRoutes),
  )
  .listen({
    port: getAppConfig().port,
    idleTimeout: 60,
  });

export type App = typeof app;

console.log(`API started on http://localhost:${app.server?.port}`);

let shuttingDown = false;

const shutdown = async () => {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;

  try {
    await app.stop();
  } finally {
    await prisma.$disconnect();
    process.exit(0);
  }
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
