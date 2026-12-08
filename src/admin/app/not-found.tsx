import Link from "next/link";
import { Button } from "@/components/ui/button";

const NotFoundPage = () => (
  <main className="flex min-h-screen items-center justify-center p-6">
    <div className="max-w-md space-y-4 text-center">
      <p className="font-medium text-muted-foreground text-sm">404</p>
      <h1 className="font-semibold text-2xl">Page not found</h1>
      <p className="text-muted-foreground text-sm">
        The admin page you are looking for does not exist.
      </p>
      <Button asChild>
        <Link href="/">Back to admin</Link>
      </Button>
    </div>
  </main>
);

export default NotFoundPage;
