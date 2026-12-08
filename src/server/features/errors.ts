import { defineError } from "@plinth/elysia-errors";

export const Unauthorized = defineError("UNAUTHORIZED", 401, () => ({
  message: "Authentication required",
}));

export const NoteNotFound = defineError("NOTE_NOT_FOUND", 404, () => ({
  message: "Note not found",
}));
