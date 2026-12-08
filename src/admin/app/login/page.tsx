"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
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
import { useAuth, useSignIn, useSignOut } from "@/hooks/use-auth";
import { webUrl } from "@/lib/site";

const LoginPage = () => {
  const router = useRouter();
  const auth = useAuth();
  const signIn = useSignIn();
  const signOut = useSignOut();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    signIn.reset();

    try {
      await signIn.mutateAsync({ email, password });
      router.push("/");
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

  if (auth.data) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Plinth
            </p>
            <CardTitle>Already signed in</CardTitle>
            <CardDescription>{auth.data.user.email}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground text-sm">
              Role: {auth.data.admin ? "administrator" : "user"}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button asChild>
                <Link href="/">Open admin</Link>
              </Button>
              <Button asChild variant="outline">
                <a href={webUrl}>Open site</a>
              </Button>
              <Button
                disabled={signOut.isPending}
                onClick={() => signOut.mutate()}
                variant="ghost"
              >
                Sign out
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  const error = signIn.error instanceof Error ? signIn.error.message : null;

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            Plinth
          </p>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Use your admin account to continue.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="email">
                Email
              </label>
              <Input
                autoComplete="email"
                id="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@example.com"
                required
                type="email"
                value={email}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="password">
                Password
              </label>
              <Input
                autoComplete="current-password"
                id="password"
                onChange={(event) => setPassword(event.target.value)}
                required
                type="password"
                value={password}
              />
            </div>

            {error ? <p className="text-destructive text-sm">{error}</p> : null}

            <Button
              className="w-full"
              disabled={signIn.isPending}
              type="submit"
            >
              {signIn.isPending ? "Signing in..." : "Sign in"}
            </Button>

            <Button asChild className="w-full" variant="ghost">
              <a href={webUrl}>Back to site</a>
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
};

export default LoginPage;
