const DEFAULT_TRUSTED_ORIGINS = [
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3002",
];

const readOrigins = () =>
  process.env.BETTER_AUTH_TRUSTED_ORIGINS?.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

export const getAuthConfig = () => {
  const configuredOrigins = readOrigins();

  return {
    secret: process.env.BETTER_AUTH_SECRET,
    baseUrl: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
    trustedOrigins:
      configuredOrigins && configuredOrigins.length > 0
        ? configuredOrigins
        : DEFAULT_TRUSTED_ORIGINS,
  };
};
