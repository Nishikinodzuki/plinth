import Link from "next/link";
import { ArrowUpRight, Calendar, User } from "lucide-react";
import { getNotes } from "@/lib/api-server";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

const HomePage = async () => {
  const notes = await getNotes();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="font-semibold text-3xl tracking-tight">Notes</h1>
        <p className="mt-2 text-muted-foreground">
          Published notes from the Plinth API.
        </p>
      </div>

      {notes.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <p className="font-medium">No published notes yet</p>
          <p className="mt-1 text-muted-foreground text-sm">
            Create a note in the admin panel and mark it as published.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {notes.map((note) => (
            <article
              className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm"
              key={note.id}
            >
              <h2 className="font-semibold text-lg">{note.title}</h2>
              <p className="mt-2 line-clamp-3 flex-1 text-muted-foreground text-sm">
                {note.body}
              </p>
              <div className="mt-4 flex items-center justify-between gap-3 text-muted-foreground text-xs">
                <span className="inline-flex items-center gap-1">
                  <User className="size-3.5" />
                  {note.author.name}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="size-3.5" />
                  {formatDate(note.createdAt)}
                </span>
              </div>
              <Link
                className="mt-4 inline-flex items-center gap-1 font-medium text-primary text-sm hover:underline"
                href={`/notes/${note.id}`}
              >
                Read note
                <ArrowUpRight className="size-3.5" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
