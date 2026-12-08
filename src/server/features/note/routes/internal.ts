import { Elysia } from "elysia";
import { requireUser } from "../../../lib/auth-guard";
import { noteCreateBody, noteParams, noteUpdateBody } from "../note-schema";
import { noteService } from "../note-service";

export const internalNoteRoutes = new Elysia({ name: "notes-internal" })
  .derive(async ({ request: { headers } }) => requireUser(headers))
  .group("/notes", (notes) =>
    notes
      .get("/", () => noteService.listAdmin())
      .get(
        "/:id",
        { params: noteParams },
        ({ params }) => noteService.findAdmin(params.id),
      )
      .post(
        "/",
        { body: noteCreateBody },
        ({ body, user }) => noteService.create(user.id, body),
      )
      .patch(
        "/:id",
        { params: noteParams, body: noteUpdateBody },
        ({ params, body }) => noteService.update(params.id, body),
      )
      .delete(
        "/:id",
        { params: noteParams },
        ({ params }) => noteService.delete(params.id),
      ),
  );
