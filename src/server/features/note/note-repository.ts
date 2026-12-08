import { prisma, type Prisma } from "@plinth/db";
import { noteInclude } from "./note";

const DEFAULT_LIMIT = 20;

export const noteRepository = {
  listPublic(limit = DEFAULT_LIMIT) {
    return prisma.note.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: limit,
      include: noteInclude,
    });
  },

  findPublicById(id: string) {
    return prisma.note.findFirst({
      where: { id, published: true },
      include: noteInclude,
    });
  },

  listAdmin() {
    return prisma.note.findMany({
      orderBy: { createdAt: "desc" },
      include: noteInclude,
    });
  },

  findById(id: string) {
    return prisma.note.findUnique({
      where: { id },
      include: noteInclude,
    });
  },

  create(data: Prisma.NoteUncheckedCreateInput) {
    return prisma.note.create({ data, include: noteInclude });
  },

  update(id: string, data: Prisma.NoteUncheckedUpdateInput) {
    return prisma.note.update({ where: { id }, data, include: noteInclude });
  },

  delete(id: string) {
    return prisma.note.delete({ where: { id }, include: noteInclude });
  },
};
