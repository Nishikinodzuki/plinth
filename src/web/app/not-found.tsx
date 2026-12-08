import Link from "next/link";

const NotFoundPage = () => (
  <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
    <p className="font-medium text-muted-foreground text-sm">404</p>
    <h1 className="mt-2 font-semibold text-3xl">Page not found</h1>
    <p className="mt-2 text-muted-foreground">
      The page you are looking for does not exist.
    </p>
    <Link
      className="mt-6 inline-flex font-medium text-primary text-sm hover:underline"
      href="/"
    >
      Back to notes
    </Link>
  </div>
);

export default NotFoundPage;
