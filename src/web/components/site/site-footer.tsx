import { site } from "@plinth/site";

export const SiteFooter = () => (
  <footer className="border-t border-border">
    <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-muted-foreground text-sm sm:px-6">
      <span>{site.name}</span>
      <span>Built with Plinth</span>
    </div>
  </footer>
);
