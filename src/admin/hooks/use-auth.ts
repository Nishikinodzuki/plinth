"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { client } from "@/lib/client";

export const authKeys = {
  auth: ["auth"] as const,
};

export const useAuth = () =>
  useQuery({
    queryKey: authKeys.auth,
    queryFn: async () => {
      const result = await client.auth.getSession();

      if (result.error || !result.data) {
        return null;
      }

      return {
        user: result.data.user,
        session: result.data.session,
        admin: result.data.user.role === "admin",
      };
    },
    retry: false,
    staleTime: 60_000,
  });

export const useSignIn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      const result = await client.auth.signIn.email({ email, password });

      if (result.error) {
        throw new Error(result.error.message);
      }

      return result.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: authKeys.auth });
    },
  });
};

export const useSignOut = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const result = await client.auth.signOut();

      if (result.error) {
        throw new Error(result.error.message);
      }

      return result.data;
    },
    onSuccess: async () => {
      queryClient.removeQueries({ queryKey: authKeys.auth });
      await queryClient.invalidateQueries({ queryKey: authKeys.auth });
    },
  });
};
