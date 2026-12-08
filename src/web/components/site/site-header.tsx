import Link from "next/link";
import { site } from "@plinth/site";

export const SiteHeader = () => (
  <header className="border-b border-border bg-card">
    <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
      <Link className="font-semibold text-lg" href="/">
        {site.name}
      </Link>
      <nav className="flex items-center gap-4 text-sm">
        <Link className="text-muted-foreground hover:text-foreground" href="/">
          Notes
        </Link>
        <a
          className="text-muted-foreground hover:text-foreground"
          href={site.adminUrl}
        >
          Admin
        </a>
      </nav>
    </div>
  </header>
);
