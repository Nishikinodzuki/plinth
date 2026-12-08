import { treaty } from "@elysia/eden";
import type { App } from "@plinth/api";

type ApiErrorValue = {
  status?: number;
  code?: string;
  detail?: string;
  message?: string;
  title?: string;
};

export type ApiErrorLike =
  | {
      status?: number;
      value?: ApiErrorValue;
    }
  | null
  | undefined;

export const getErrorMessage = (error: ApiErrorLike) =>
  error?.value?.detail ??
  error?.value?.message ??
  error?.value?.title ??
  "Не удалось выполнить запрос";

export const getErrorStatus = (error: ApiErrorLike) =>
  error?.value?.status ?? error?.status ?? null;

export const toRawRequestError = (error: ApiErrorLike) => {
  const result = new Error(getErrorMessage(error)) as Error & {
    status?: number;
  };
  result.status = getErrorStatus(error) ?? undefined;

  return result;
};

export const createClient = (url: string) => treaty<App>(url);
