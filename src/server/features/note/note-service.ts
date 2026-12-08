import { isRecordNotFoundError } from "@plinth/db";
import { NoteNotFound } from "../errors";
import { toAdminNoteDto, toPublicNoteDto } from "./note";
import { noteRepository } from "./note-repository";
import type { NoteCreateInput, NoteUpdateInput } from "./note-schema";

export const noteService = {
  async listPublic(limit?: number) {
    const notes = await noteRepository.listPublic(limit);

    return notes.map(toPublicNoteDto);
  },

  async findPublic(id: string) {
    const note = await noteRepository.findPublicById(id);

    if (!note) {
      return new NoteNotFound();
    }

    return toPublicNoteDto(note);
  },

  async listAdmin() {
    const notes = await noteRepository.listAdmin();

    return notes.map(toAdminNoteDto);
  },

  async findAdmin(id: string) {
    const note = await noteRepository.findById(id);

    if (!note) {
      return new NoteNotFound();
    }

    return toAdminNoteDto(note);
  },

  async create(authorId: string, input: NoteCreateInput) {
    const note = await noteRepository.create({
      authorId,
      title: input.title,
      body: input.body,
      published: input.published ?? false,
    });

    return toAdminNoteDto(note);
  },

  async update(id: string, input: NoteUpdateInput) {
    try {
      const note = await noteRepository.update(id, input);

      return toAdminNoteDto(note);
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
