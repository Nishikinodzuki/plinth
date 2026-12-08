import { Elysia, type AnyElysia } from "elysia";
import { noteCreateBody, noteParams, noteUpdateBody } from "../note-schema";
import { noteService } from "../note-service";

export const internalNoteRoutes = <App extends AnyElysia>(app: App) =>
  app.group("/notes", (notes) =>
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
