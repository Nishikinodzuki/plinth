import { describe, expect, test } from "bun:test";
import {
  adminNoteSchema,
  noteCreateBody,
  noteUpdateBody,
  publicNoteSchema,
} from "./note-schema";

describe("noteCreateBody", () => {
  test("trims title and body", () => {
    expect(
      noteCreateBody.parse({ title: "  Hello  ", body: "  World  " }),
    ).toEqual({
      title: "Hello",
      body: "World",
    });
  });

  test("rejects empty title and body", () => {
    const result = noteCreateBody.safeParse({ title: "", body: "" });

    expect(result.success).toBe(false);
  });

  test("accepts published", () => {
    expect(
      noteCreateBody.parse({
        title: "Hello",
        body: "World",
        published: true,
      }),
    ).toEqual({
      title: "Hello",
      body: "World",
      published: true,
    });
  });
});

describe("noteUpdateBody", () => {
  test("accepts a partial update", () => {
    expect(noteUpdateBody.parse({ title: "Hello" })).toEqual({
      title: "Hello",
    });
  });

  test("can update published explicitly", () => {
    expect(noteUpdateBody.parse({ published: false })).toEqual({
      published: false,
    });
  });
});

const baseNote = {
  id: "note_1",
  title: "Hello",
  body: "World",
  published: true,
  authorId: "user_1",
  createdAt: new Date("2026-01-01T00:00:00.000Z"),
  updatedAt: new Date("2026-01-02T00:00:00.000Z"),
  author: {
    id: "user_1",
    name: "Admin",
    email: "admin@example.com",
  },
};

describe("publicNoteSchema", () => {
  test("keeps public fields and strips internal ones", () => {
    expect(publicNoteSchema.parse(baseNote)).toEqual({
      id: "note_1",
      title: "Hello",
      body: "World",
      createdAt: new Date("2026-01-01T00:00:00.000Z"),
      updatedAt: new Date("2026-01-02T00:00:00.000Z"),
      author: { name: "Admin" },
    });
  });
});

describe("adminNoteSchema", () => {
  test("keeps admin fields and strips authorId", () => {
    expect(adminNoteSchema.parse(baseNote)).toEqual({
      id: "note_1",
      title: "Hello",
      body: "World",
      published: true,
      createdAt: new Date("2026-01-01T00:00:00.000Z"),
      updatedAt: new Date("2026-01-02T00:00:00.000Z"),
      author: {
        id: "user_1",
        name: "Admin",
        email: "admin@example.com",
      },
    });
  });
});
