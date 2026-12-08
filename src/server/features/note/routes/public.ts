import { Elysia } from "elysia";
import { noteListQuery, noteParams } from "../note-schema";
import { noteService } from "../note-service";

export const publicNoteRoutes = new Elysia({ name: "notes-public" }).group(
  "/notes",
  (notes) =>
    notes
      .get(
        "/",
        { query: noteListQuery },
        ({ query }) => noteService.listPublic(query.limit),
      )
      .get(
        "/:id",
        { params: noteParams },
        ({ params }) => noteService.findPublic(params.id),
      ),
);
