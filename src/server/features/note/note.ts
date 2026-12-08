import type { Prisma } from "@plinth/db";

export const noteInclude = {
  author: {
    select: { id: true, name: true, email: true },
  },
} satisfies Prisma.NoteInclude;

export type NoteWithAuthor = Prisma.NoteGetPayload<{
  include: typeof noteInclude;
}>;
