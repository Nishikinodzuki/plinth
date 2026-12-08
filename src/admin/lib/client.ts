import { createClient } from "@plinth/treaty";
import { site } from "@plinth/site";
import { createAuthClient } from "better-auth/react";
import { adminClient } from "better-auth/client/plugins";

const serverBaseUrl = site.adminUrl;

const baseURL =
  typeof window === "undefined" ? serverBaseUrl : window.location.origin;

export const auth = createAuthClient({
  baseURL,
  basePath: "/api/auth",
  plugins: [adminClient()],
});

export const api = createClient(baseURL);

export const client = { auth, api };
