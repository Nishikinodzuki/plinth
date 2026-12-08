import { NoteSchema, UserSchema } from "@plinth/db/zod";
import { z } from "zod";

const noteAuthorSchema = UserSchema.pick({
  id: true,
  name: true,
  email: true,
});

export const noteCreateBody = NoteSchema.pick({
  title: true,
  body: true,
}).extend({
  title: NoteSchema.shape.title
    .trim()
    .min(1, "Title is required")
    .max(200, "Title is too long"),
  body: NoteSchema.shape.body.trim().min(1, "Body is required"),
  published: NoteSchema.shape.published.optional(),
});

export const noteUpdateBody = noteCreateBody.partial();

export const noteParams = z.object({
  id: NoteSchema.shape.id,
});

export const noteListQuery = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional(),
});

export const publicNoteSchema = NoteSchema.pick({
  id: true,
  title: true,
  body: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  author: noteAuthorSchema.pick({ name: true }),
});

export const adminNoteSchema = NoteSchema.pick({
  id: true,
  title: true,
  body: true,
  published: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  author: noteAuthorSchema,
});

export type NoteCreateInput = z.infer<typeof noteCreateBody>;
export type NoteUpdateInput = z.infer<typeof noteUpdateBody>;
export type PublicNote = z.infer<typeof publicNoteSchema>;
export type AdminNote = z.infer<typeof adminNoteSchema>;
