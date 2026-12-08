import { Prisma } from "./generated/client";

export const isPrismaError = (
  error: unknown,
  code: string,
): error is Prisma.PrismaClientKnownRequestError =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === code;

export const isUniqueConstraintError = (error: unknown) =>
  isPrismaError(error, "P2002");

export const isRecordNotFoundError = (error: unknown) =>
  isPrismaError(error, "P2025");

export const isForeignKeyConstraintError = (error: unknown) =>
  isPrismaError(error, "P2003");
