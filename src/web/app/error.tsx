"use client";

const ErrorPage = ({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => (
  <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
    <p className="font-medium text-muted-foreground text-sm">Error</p>
    <h1 className="mt-2 font-semibold text-3xl">Something went wrong</h1>
    <p className="mt-2 text-muted-foreground">
      The page could not be loaded. Try again.
    </p>
    <button
      className="mt-6 inline-flex h-9 items-center rounded-md bg-primary px-4 font-medium text-primary-foreground text-sm hover:opacity-90"
      onClick={() => reset()}
      type="button"
    >
      Try again
    </button>
  </div>
);

export default ErrorPage;
