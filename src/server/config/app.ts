import { site } from "@plinth/site";

export const getAppConfig = () => ({
  port: 3001,
  siteUrl: site.url,
  adminUrl: site.adminUrl,
});
