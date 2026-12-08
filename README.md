# plinth

A typed full-stack base for Bun, Elysia 2 and Next.js.

[![Bun](docs/badges/bun.svg)](https://bun.sh)
[![Elysia](docs/badges/elysia.svg)](https://elysiajs.com)
[![Prisma](docs/badges/prisma.svg)](https://www.prisma.io)
[![Zod](docs/badges/zod.svg)](https://zod.dev)
[![Next.js](docs/badges/next.svg)](https://nextjs.org)
[![License](docs/badges/license.svg)](LICENSE)

## Why plinth

- **Types from database to UI.** One Prisma schema drives the client, Zod schemas, Elysia routes and the Eden/treaty client. Most schema changes surface at the API boundary when you run `bun check`.
- **API errors are typed end to end.** RFC 9457 problem details from Elysia stay typed through treaty, so the frontend can handle `result.error` directly without a separate error layer. [See the example](#error-handling).
- **One monorepo, one command.** Bun workspaces for `api`, `web`, `admin` and shared libs. `bun run dev` starts everything.
- **Auth already wired.** better-auth with the Prisma adapter, admin plugin, seeded admin, protected internal routes and sign-up disabled by default.
- **Two real Next apps.** A public site and an admin panel share the same typed API client. No duplicated request types.
- **Note CRUD as a blueprint.** One feature is wired end to end: model, migration, Zod validation, repository/service, public and internal routes, admin UI and public page. Copy the pattern.
- **Template-ready.** Rename the `@plinth/*` scope, site constants, database name and ports, remove the Note demo, and start building.
- **Modern stack.** Bun 1.4.5, Elysia 2 rc.7, Prisma 7, Zod 4, Next 16, React 19, Tailwind 4.

## Status

Elysia 2 is still RC, and plinth follows it. The template is a strong starting
point for prototypes and internal tools; review it before production.

Pinned RC versions:

- `elysia@2.0.0-rc.7`
- `@elysia/eden@2.0.0-rc.2`

RC releases can change APIs, types and runtime behavior. Treat upgrades as
deliberate changes: read the Elysia release notes, update the pins, then run
`bun run check`, `bun run lint` and `bun run build`.

The template will be updated as Elysia 2 evolves, but no compatibility
guarantees are provided. Use it at your own risk. The MIT license applies.

## Stack

| Layer | Package | Version |
| --- | --- | --- |
| Runtime | Bun | 1.4.5 |
| API | Elysia | 2.0.0-rc.7 |
| API client | @elysia/eden | 2.0.0-rc.2 |
| ORM | Prisma | 7.10.1 |
| Validation | Zod | 4.6.7 |
| Zod from Prisma | prisma-zod-generator | 3.3.1 |
| UI | Next.js | 16.4.6 |
| UI | React | 19.3.0 |
| UI | Tailwind CSS | 4.3.3 |
| Auth | better-auth | 1.7.20 |
| Database | PostgreSQL | 17 |

## Architecture

```mermaid
flowchart LR
  Web["web :3000"] --> Treaty["@plinth/treaty"]
  Admin["admin :3002"] --> Treaty
  Treaty --> API["api :3001 (Elysia)"]
  API --> DB["@plinth/db (Prisma)"]
  DB --> PG[("PostgreSQL")]
```

## Requirements

- Bun 1.4.5
- Docker (for the local Postgres)

## Quick start

```bash
cp .env.example .env

# Replace BETTER_AUTH_SECRET with a real value, for example:
# openssl rand -base64 32

bun install
bun run db:generate
bun run db:up
bun run db:migrate

ADMIN_EMAIL=admin@example.com \
ADMIN_PASSWORD=change-me-123 \
bun run admin:seed

bun run dev
```

Then open:

- Web: http://localhost:3000
- Admin: http://localhost:3002/login
- API: http://localhost:3001

Sign in with the seeded admin credentials. Change them before using the
template anywhere real.

`bun run db:generate` is explicit because Bun may skip lifecycle scripts.
If the generated Prisma client is missing, run it again.

## Environment

The template intentionally keeps the environment small: database and auth only.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `POSTGRES_USER` | Local Postgres user for Docker Compose |
| `POSTGRES_PASSWORD` | Local Postgres password |
| `POSTGRES_DB` | Local Postgres database name |
| `BETTER_AUTH_SECRET` | better-auth signing secret |
| `BETTER_AUTH_URL` | Auth base URL, default `http://localhost:3000` |
| `BETTER_AUTH_TRUSTED_ORIGINS` | Comma-separated allowed origins |

`ADMIN_EMAIL`, `ADMIN_PASSWORD` and `ADMIN_NAME` are read only by
`bun run admin:seed`.

Ports and URLs are hardcoded on purpose. When renaming the project, update:

- `docker-compose.yml` - Postgres host port `55433`
- `src/server/config/app.ts` - API port `3001`
- `src/web/package.json` and `src/admin/package.json` - Next dev ports
- `src/web/next.config.ts`, `src/admin/next.config.ts` - API URL
- `src/web/lib/api-server.ts` - API URL
- `src/libs/site/src/index.ts` - site name, description and URLs

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start API, web and admin |
| `bun run build` | Build web, admin and API binaries |
| `bun run build:api` | Compile API and seed binaries |
| `bun run start` | Start API, web and admin after a build |
| `bun run check` | Type-check server, web and admin |
| `bun run test` | Run unit tests |
| `bun run lint` | Lint web and admin |
| `bun run db:up` | Start local Postgres |
| `bun run db:down` | Stop local Postgres |
| `bun run db:reset` | Recreate the local database volume |
| `bun run db:generate` | Generate Prisma client and Zod schemas |
| `bun run db:migrate` | Create or apply development migrations |
| `bun run db:deploy` | Apply existing migrations |
| `bun run db:studio` | Open Prisma Studio |
| `bun run admin:seed` | Create or promote an admin user |

`bun run start` requires `bun run build` first.

## Tests

`bun run test` runs the schema and treaty unit tests. They do not need a
database. CI runs the same tests together with `check`, `lint` and `build`.

## CI/CD

CI runs on push to `main` and on pull requests:

- installs dependencies with a frozen lockfile;
- generates Prisma and Zod;
- runs `check`, `lint` and `test`;
- builds web and admin;
- compiles `dist/server` and `dist/seed-admin`;
- runs `db:deploy` against a Postgres service;
- starts the compiled API binary and checks `/api/health` and `/api/health/db`;
- uploads `api-binaries.tar.gz`.

This is **not a full CI/CD pipeline**. It does not:

- deploy anywhere;
- build or push Docker images;
- run migrations against your production database;
- manage secrets, domains or TLS;
- configure monitoring, logs or backups.

Before production:

- set a real `BETTER_AUTH_SECRET`;
- use a managed Postgres and run `bun run db:deploy`;
- start `dist/server` and `dist/seed-admin`;
- build and run web and admin standalone;
- add a reverse proxy, TLS, rate limiting, security headers, logging and backups.

## Project structure

```text
plinth/
├── src/
│   ├── libs/
│   │   ├── db/                 # Prisma schema, client, migrations and generated Zod
│   │   ├── elysia-errors/      # Typed RFC 9457 errors and the useErrors plugin
│   │   ├── site/               # Site name, description and URLs
│   │   └── treaty/             # Typed Eden client and error helpers
│   ├── server/                 # Elysia API, auth, Note feature and seed
│   ├── web/                    # Public Next app
│   └── admin/                  # Admin Next app
├── docker-compose.yml          # Local Postgres
├── package.json                # Bun workspaces and root scripts
└── .env.example
```

## Conventions

These rules keep the template predictable as it grows.

### Layers

```text
route -> service -> repository -> Prisma
  |         |
  |         +-- response schemas
  +------------ request schemas
```

- **Routes** validate input, call a service and return the result. No Prisma in routes.
- **Services** own business logic and turn Prisma records into public/admin DTOs.
- **Repositories** own Prisma queries. They do not know about HTTP errors.
- **Schemas** live in `<feature>-schema.ts` and describe both input and output.

### Feature layout

```text
src/server/features/note/
├── note.ts              # Prisma include and record type
├── note-schema.ts       # request and response Zod schemas
├── note-repository.ts   # Prisma queries
├── note-service.ts      # business logic, returns DTOs
└── routes/
    ├── public.ts
    └── internal.ts
```

### Schema rules

- Derive request and response schemas from the generated model schemas.
- Do not write hand-made DTO mappers when a Zod schema can parse the record.
- Keep public and admin response schemas separate.
- Public schemas omit internal fields. Zod strips unknown keys by default.
- Types come from `z.infer`, not from duplicated interfaces.

```ts
const noteAuthorSchema = UserSchema.pick({
  id: true,
  name: true,
  email: true,
});

export const publicNoteSchema = NoteSchema.pick({
  id: true,
  title: true,
  body: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  author: noteAuthorSchema.pick({ name: true }),
});

export const adminNoteSchema = NoteSchema.pick({
  id: true,
  title: true,
  body: true,
  published: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  author: noteAuthorSchema,
});
```

### Generated code

- `src/libs/db/src/generated` and `src/libs/db/src/generated-zod` are generated.
- Never edit them. Change `schema.prisma` and run `bun run db:generate`.

### API rules

- Public routes return public DTOs.
- Internal routes use `requireUser` and return admin DTOs.
- Domain errors use `defineError`.
- Validation errors become a `422` problem response.
- New routes must be reachable through `App` so treaty sees them.

### Error handling

API errors are RFC 9457 problem details and stay typed through treaty. There
is no separate error layer on the frontend.

The web client handles a note lookup like this:

```ts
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
```

The `status === 404` check is possible because the server returns a typed
problem. The note feature defines the error once:

```ts
export const NoteNotFound = defineError("NOTE_NOT_FOUND", 404, () => ({
  message: "Note not found",
}));
```

and the service returns it when a published note is missing:

```ts
async findPublic(id: string) {
  const note = await noteRepository.findPublicById(id);

  if (!note) {
    return new NoteNotFound();
  }

  return publicNoteSchema.parse(note);
}
```

The route returns the service result, so Elysia serializes it to
`application/problem+json` with `status: 404` and `code: "NOTE_NOT_FOUND"`.
Treaty exposes that as `result.error`, and the frontend can map it to
`null`/`notFound()` without parsing messages or maintaining a separate error
type layer.

This pattern is used in `src/web/lib/api-server.ts` and the admin queries.

### Frontend rules

- Web server components call `src/web/lib/api-server.ts`.
- Admin uses `client` from `src/admin/lib/client.ts` and React Query.
- Do not duplicate API types in the frontend. Derive them from treaty where possible.

### Config rules

- Env is only database and better-auth.
- Ports and URLs are hardcoded and listed in the Environment section.
- Site constants live in `src/libs/site/src/index.ts`.
- Remove unused infrastructure instead of carrying it.

### Adding a feature

1. Add the model to `schema.prisma`.
2. Run `bun run db:migrate` and give the migration a name.
3. Run `bun run db:generate`.
4. Add `<feature>-schema.ts` with request and response schemas.
5. Add repository, service, public and internal routes.
6. Register the routes in `src/server/index.ts`.
7. Build the admin UI and public pages.
8. Run `bun run check`, `bun run lint`, `bun run build`.

## Database and Zod

The database layer lives in `src/libs/db`.

- `prisma-client` generates the client into `src/libs/db/src/generated`.
- `prisma-zod-generator` generates `src/libs/db/src/generated-zod/schemas.ts`.
- Both generated directories are gitignored and recreated by `bun run db:generate`.
- `@plinth/db/zod` re-exports the generated schemas.

Generator config: `src/libs/db/src/zod-generator.config.json`

```json
{
  "mode": "minimal",
  "pureModels": true
}
```

`pureModels` is read from this JSON file. The generator does not read it from
the Prisma generator block.

Request schemas are derived from the generated model schema, for example in
`src/server/features/note/note-schema.ts`:

```ts
export const noteCreateBody = NoteSchema.pick({
  title: true,
  body: true,
}).extend({
  title: NoteSchema.shape.title.trim().min(1).max(200),
  body: NoteSchema.shape.body.trim().min(1),
  published: NoteSchema.shape.published.optional(),
});
```

Response schemas live in the same file and follow the same pattern. See
[Schema rules](#schema-rules).

See [Adding a feature](#adding-a-feature) for the full checklist.

## API

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | No | Liveness check |
| `GET` | `/api/health/db` | No | Database readiness check |
| `GET` | `/api/notes` | No | Published notes |
| `GET` | `/api/notes/:id` | No | Published note by id |
| `GET` | `/api/internal/notes` | Yes | All notes |
| `GET` | `/api/internal/notes/:id` | Yes | Note by id |
| `POST` | `/api/internal/notes` | Yes | Create a note |
| `PATCH` | `/api/internal/notes/:id` | Yes | Update a note |
| `DELETE` | `/api/internal/notes/:id` | Yes | Delete a note |
| `*` | `/api/auth/*` | - | better-auth routes |

Errors use RFC 9457 problem details (`application/problem+json`) with `type`,
`code`, `detail`, `status` and `title`. The demo includes `UNAUTHORIZED` and
`NOTE_NOT_FOUND`; validation errors return a `422` problem response.

## Auth

- better-auth with the Prisma adapter.
- Admin plugin enabled.
- Email and password sign-up is disabled by default.
- Internal routes require a session; the check lives in
  `src/server/lib/auth-guard.ts`.
- The admin app uses the better-auth client with the admin plugin.

The seed script creates a user and sets the `admin` role. It is the only way to
get the first admin account.

## Note demo

`Note` is the reference feature:

- `Note` model with `authorId` relation to `User`
- public list and detail routes
- protected CRUD routes
- admin list, create, edit, publish and delete
- public list and detail pages

To remove it, delete the Note files, remove the Note model and its migration,
then remove the routes from `src/server/index.ts`, the admin `features/notes`
folder and the web `notes` pages. Run `bun run db:generate` and `bun run check`.

## Using this template

1. Create a repository from the GitHub template or copy the folder.
2. Rename the `@plinth/*` package scope and imports.
3. Update `src/libs/site/src/index.ts`.
4. Rename the database in `docker-compose.yml` and `.env`.
5. Change the hardcoded ports and URLs listed in the Environment section.
6. Set a real `BETTER_AUTH_SECRET`.
7. Seed your own admin.
8. Remove the Note demo if you do not need it.

## Troubleshooting

**Generated Zod or Prisma client is missing**

Run `bun run db:generate`.

**`prisma-zod-generator` prints a minimal mode warning**

It is informational. The generator emits all models with minimal constraints.

**`bun check` fails in `note-schema.ts` after a schema change**

That is expected: the API contract is intentionally close to the generated
model schema. Update the feature schema and the DTO.

## Acknowledgements

Built on [Elysia](https://elysiajs.com) by [SaltyAom](https://github.com/SaltyAom).
Thanks for the framework, the docs and the Elysia 2 RC work.

- [Elysia](https://elysiajs.com)
- [SaltyAom on GitHub](https://github.com/SaltyAom)
- [SaltyAom on X](https://x.com/saltyaom)
- [GitHub Sponsors](https://github.com/sponsors/SaltyAom)

## License

MIT
