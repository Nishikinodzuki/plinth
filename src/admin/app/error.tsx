"use client";

import { Button } from "@/components/ui/button";

const ErrorPage = ({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => (
  <main className="flex min-h-screen items-center justify-center p-6">
    <div className="max-w-md space-y-4 text-center">
      <p className="font-medium text-muted-foreground text-sm">Error</p>
      <h1 className="font-semibold text-2xl">Something went wrong</h1>
      <p className="text-muted-foreground text-sm">
        The admin page could not be loaded. Try again.
      </p>
      <Button onClick={() => reset()} type="button">
        Try again
      </Button>
    </div>
  </main>
);

export default ErrorPage;
