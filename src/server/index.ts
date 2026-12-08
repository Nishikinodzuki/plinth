import { Elysia, ValidationError, problem } from "elysia";
import { useErrors } from "@plinth/elysia-errors";
import { auth } from "./auth";
import { getAppConfig } from "./config";
import { Unauthorized } from "./features/errors";
import { internalNoteRoutes, publicNoteRoutes } from "./features/note/routes";

const internalRoutes = new Elysia({ name: "internal" })
    .derive(async ({ request: { headers } }) => {
        const session = await auth.api.getSession({ headers });

        if (!session) {
            return new Unauthorized();
        }

        return {
            user: session.user,
            session: session.session,
        };
    })
    .use(internalNoteRoutes);

const app = useErrors(
    new Elysia({ name: "api" }).onError(({ error }) => {
        if (error instanceof ValidationError) {
            return problem(422, {
                title: "Validation error",
                detail: "Check the submitted data",
            });
        }
    }))
    .mount(auth.handler)
    .group("/api/internal", (app) => app.use(internalRoutes))
    .group("/api", (app) => app.use(publicNoteRoutes))
    .listen({
        port: getAppConfig().port,
        idleTimeout: 60,
    });

export type App = typeof app;

console.log(`API started on http://localhost:${app.server?.port}`);
