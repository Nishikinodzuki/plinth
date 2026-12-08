"use client";

import Link from "next/link";
import { ExternalLink, LogOut, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth, useSignOut } from "@/hooks/use-auth";
import { webUrl } from "@/lib/site";
import {
  useCreateNote,
  useDeleteNote,
  useNotes,
  useUpdateNote,
  type AdminNote,
} from "./queries";

const textareaClassName =
  "flex min-h-28 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50";

const formatDate = (value: string | Date) =>
  new Date(value).toLocaleString("en", {
    dateStyle: "medium",
    timeStyle: "short",
  });

const StatusBadge = ({ published }: { published: boolean }) => (
  <span
    className={
      published
        ? "rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700"
        : "rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700"
    }
  >
    {published ? "Published" : "Draft"}
  </span>
);

export const NotesView = () => {
  const auth = useAuth();
  const signOut = useSignOut();
  const notes = useNotes(Boolean(auth.data));
  const createNote = useCreateNote();
  const updateNote = useUpdateNote();
  const deleteNote = useDeleteNote();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [published, setPublished] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setBody("");
    setPublished(false);
  };

  const startEdit = (note: AdminNote) => {
    setEditingId(note.id);
    setTitle(note.title);
    setBody(note.body);
    setPublished(note.published);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const input = { title, body, published };

    try {
      if (editingId) {
        await updateNote.mutateAsync({ id: editingId, input });
      } else {
        await createNote.mutateAsync(input);
      }

      resetForm();
    } catch {
      // The mutation error is rendered below.
    }
  };

  const onDelete = async (note: AdminNote) => {
    if (!window.confirm(`Delete "${note.title}"?`)) {
      return;
    }

    try {
      await deleteNote.mutateAsync(note.id);
      if (editingId === note.id) {
        resetForm();
      }
    } catch {
      // The mutation error is rendered below.
    }
  };

  if (auth.isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <p className="text-muted-foreground text-sm">Checking session...</p>
      </main>
    );
  }

  if (!auth.data) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Plinth Admin</CardTitle>
            <CardDescription>Sign in to manage notes.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/login">Go to sign in</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  const mutationError =
    createNote.error ?? updateNote.error ?? deleteNote.error;

  return (
    <main className="min-h-screen">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div>
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Plinth
            </p>
            <h1 className="font-semibold text-lg">Notes admin</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-muted-foreground hidden text-sm sm:inline">
              {auth.data.user.email}
            </span>
            <Button asChild size="sm" variant="outline">
              <a href={webUrl}>
                <ExternalLink />
                Open site
              </a>
            </Button>
            <Button
              disabled={signOut.isPending}
              onClick={() => signOut.mutate()}
              size="sm"
              variant="ghost"
            >
              <LogOut />
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[360px_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>{editingId ? "Edit note" : "New note"}</CardTitle>
            <CardDescription>
              {editingId
                ? "Update the note and save your changes."
                : "Create a note and publish it when ready."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={onSubmit}>
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="title">
                  Title
                </label>
                <Input
                  id="title"
                  maxLength={200}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Note title"
                  required
                  value={title}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="body">
                  Body
                </label>
                <textarea
                  className={textareaClassName}
                  id="body"
                  onChange={(event) => setBody(event.target.value)}
                  placeholder="Write something..."
                  required
                  value={body}
                />
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  checked={published}
                  className="size-4 accent-primary"
                  onChange={(event) => setPublished(event.target.checked)}
                  type="checkbox"
                />
                Published
              </label>

              {mutationError ? (
                <p className="text-destructive text-sm">
                  {mutationError.message}
                </p>
              ) : null}

              <div className="flex gap-2">
                <Button
                  disabled={createNote.isPending || updateNote.isPending}
                  type="submit"
                >
                  {editingId ? null : <Plus />}
                  {editingId ? "Save changes" : "Create note"}
                </Button>
                {editingId ? (
                  <Button onClick={resetForm} type="button" variant="outline">
                    <X />
                    Cancel
                  </Button>
                ) : null}
              </div>
            </form>
          </CardContent>
        </Card>

        <section className="space-y-3">
          {notes.isPending ? (
            <p className="text-muted-foreground text-sm">Loading notes...</p>
          ) : null}

          {notes.error ? (
            <p className="text-destructive text-sm">{notes.error.message}</p>
          ) : null}

          {notes.data?.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <p className="font-medium">No notes yet</p>
                <p className="text-muted-foreground text-sm">
                  Create the first note using the form.
                </p>
              </CardContent>
            </Card>
          ) : null}

          {notes.data?.map((note) => (
            <Card key={note.id}>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <CardTitle>{note.title}</CardTitle>
                    <CardDescription>
                      {note.author.name} · {formatDate(note.updatedAt)}
                    </CardDescription>
                  </div>
                  <StatusBadge published={note.published} />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="whitespace-pre-wrap text-sm">{note.body}</p>
                <div className="flex gap-2">
                  <Button
                    onClick={() => startEdit(note)}
                    size="sm"
                    variant="outline"
                  >
                    <Pencil />
                    Edit
                  </Button>
                  <Button
                    disabled={deleteNote.isPending}
                    onClick={() => onDelete(note)}
                    size="sm"
                    variant="destructive"
                  >
                    <Trash2 />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    </main>
  );
};
