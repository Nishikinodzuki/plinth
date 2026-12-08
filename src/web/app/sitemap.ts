import type { MetadataRoute } from "next";
import { site } from "@plinth/site";
import { getNotes } from "@/lib/api-server";

export const dynamic = "force-dynamic";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  let notes: Awaited<ReturnType<typeof getNotes>> = [];

  try {
    notes = await getNotes();
  } catch (error) {
    console.error("Failed to load notes for sitemap:", error);
  }

  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...notes.map((note) => ({
      url: `${site.url}/notes/${note.id}`,
      lastModified: new Date(note.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
};

export default sitemap;
