import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getErrorMessage } from "@plinth/treaty";
import { client } from "@/lib/client";

export type AdminNote = NonNullable<
  Awaited<ReturnType<typeof client.api.api.internal.notes.get>>["data"]
>[number];

export type NoteInput = {
  title: string;
  body: string;
  published: boolean;
};

const noteKeys = {
  all: ["notes"] as const,
  list: () => [...noteKeys.all, "list"] as const,
};

export const useNotes = (enabled = true) =>
  useQuery({
    queryKey: noteKeys.list(),
    queryFn: async () => {
      const result = await client.api.api.internal.notes.get();

      if (result.error) {
        throw new Error(getErrorMessage(result.error));
      }

      return result.data ?? [];
    },
    enabled,
  });

export const useCreateNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: NoteInput) => {
      const result = await client.api.api.internal.notes.post(input);

      if (result.error) {
        throw new Error(getErrorMessage(result.error));
      }

      return result.data;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: noteKeys.all }),
  });
};

export const useUpdateNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: string;
      input: Partial<NoteInput>;
    }) => {
      const result = await client.api.api.internal.notes({ id }).patch(input);

      if (result.error) {
        throw new Error(getErrorMessage(result.error));
      }

      return result.data;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: noteKeys.all }),
  });
};

export const useDeleteNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const result = await client.api.api.internal.notes({ id }).delete();

      if (result.error) {
        throw new Error(getErrorMessage(result.error));
      }

      return result.data;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: noteKeys.all }),
  });
};
