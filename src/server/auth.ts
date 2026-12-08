import { prismaAdapter } from "@better-auth/prisma-adapter";
import { prisma } from "@plinth/db";
import { betterAuth } from "better-auth";
import { admin } from "better-auth/plugins";
import { getAuthConfig } from "./config/auth";

interface CreateAuthOptions {
  disableSignUp?: boolean;
}

export const createAuth = (options: CreateAuthOptions = {}) => {
  const config = getAuthConfig();

  return betterAuth({
    database: prismaAdapter(prisma, {
      provider: "postgresql",
    }),
    secret: config.secret,
    baseURL: config.baseUrl,
    basePath: "/api/auth",
    trustedOrigins: config.trustedOrigins,
    emailAndPassword: {
      enabled: true,
      disableSignUp: options.disableSignUp ?? true,
    },
    plugins: [admin()],
  });
};

export const auth = createAuth();
