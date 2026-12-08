import type { Prisma } from "@plinth/db";

export const noteInclude = {
  author: {
    select: { id: true, name: true, email: true },
  },
} satisfies Prisma.NoteInclude;

export type NoteWithAuthor = Prisma.NoteGetPayload<{
  include: typeof noteInclude;
}>;

export const toPublicNoteDto = (note: NoteWithAuthor) => ({
  id: note.id,
  title: note.title,
  body: note.body,
  author: { name: note.author.name },
  createdAt: note.createdAt,
  updatedAt: note.updatedAt,
});

export const toAdminNoteDto = (note: NoteWithAuthor) => ({
  id: note.id,
  title: note.title,
  body: note.body,
  published: note.published,
  author: note.author,
  createdAt: note.createdAt,
  updatedAt: note.updatedAt,
});
