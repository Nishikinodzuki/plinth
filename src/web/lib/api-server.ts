import { createClient, getErrorMessage } from "@plinth/treaty";

const apiUrl = "http://127.0.0.1:3001";

const api = createClient(apiUrl);

export type PublicNote = NonNullable<
  Awaited<ReturnType<typeof api.api.notes.get>>["data"]
>[number];

export const getNotes = async (): Promise<PublicNote[]> => {
  const result = await api.api.notes.get({
    fetch: { cache: "no-store" },
  });

  if (result.error) {
    throw new Error(getErrorMessage(result.error));
  }

  return result.data ?? [];
};

export const getNote = async (id: string): Promise<PublicNote | null> => {
  const result = await api.api.notes({ id }).get({
    fetch: { cache: "no-store" },
  });

  if (result.error) {
    const status = result.error.value?.status ?? result.error.status;

    if (status === 404) {
      return null;
    }

    throw new Error(getErrorMessage(result.error));
  }

  return result.data ?? null;
};
