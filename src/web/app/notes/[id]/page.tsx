import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ArrowLeft } from "lucide-react";
import { getNote } from "@/lib/api-server";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

const getCachedNote = cache(getNote);

type NotePageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({
  params,
}: NotePageProps): Promise<Metadata> => {
  const { id } = await params;
  const note = await getCachedNote(id);

  if (!note) {
    return { title: "Note not found" };
  }

  return {
    title: note.title,
    description: note.body.slice(0, 160),
  };
};

const NotePage = async ({ params }: NotePageProps) => {
  const { id } = await params;
  const note = await getCachedNote(id);

  if (!note) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link
        className="inline-flex items-center gap-1 text-muted-foreground text-sm hover:text-foreground"
        href="/"
      >
        <ArrowLeft className="size-3.5" />
        Back to notes
      </Link>

      <h1 className="mt-6 font-semibold text-3xl tracking-tight">
        {note.title}
      </h1>
      <p className="mt-2 text-muted-foreground text-sm">
        {note.author.name} · {formatDate(note.createdAt)}
      </p>

      <div className="mt-8 whitespace-pre-wrap text-base leading-7">
        {note.body}
      </div>
    </article>
  );
};

export default NotePage;
