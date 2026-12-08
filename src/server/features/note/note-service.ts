import { isRecordNotFoundError } from "@plinth/db";
import { NoteNotFound } from "../errors";
import { noteRepository } from "./note-repository";
import {
  adminNoteSchema,
  publicNoteSchema,
  type NoteCreateInput,
  type NoteUpdateInput,
} from "./note-schema";

export const noteService = {
  async listPublic(limit?: number) {
    const notes = await noteRepository.listPublic(limit);

    return notes.map((note) => publicNoteSchema.parse(note));
  },

  async findPublic(id: string) {
    const note = await noteRepository.findPublicById(id);

    if (!note) {
      return new NoteNotFound();
    }

    return publicNoteSchema.parse(note);
  },

  async listAdmin() {
    const notes = await noteRepository.listAdmin();

    return notes.map((note) => adminNoteSchema.parse(note));
  },

  async findAdmin(id: string) {
    const note = await noteRepository.findById(id);

    if (!note) {
      return new NoteNotFound();
    }

    return adminNoteSchema.parse(note);
  },

  async create(authorId: string, input: NoteCreateInput) {
    const note = await noteRepository.create({
      authorId,
      title: input.title,
      body: input.body,
      published: input.published ?? false,
    });

    return adminNoteSchema.parse(note);
  },

  async update(id: string, input: NoteUpdateInput) {
    try {
      const note = await noteRepository.update(id, input);

      return adminNoteSchema.parse(note);
    } catch (error) {
      if (isRecordNotFoundError(error)) {
        return new NoteNotFound();
      }

      throw error;
    }
  },

  async delete(id: string) {
    try {
      await noteRepository.delete(id);
    } catch (error) {
      if (isRecordNotFoundError(error)) {
        return new NoteNotFound();
      }

      throw error;
    }
  },
};
