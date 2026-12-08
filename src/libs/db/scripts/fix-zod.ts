const file = new URL("../src/generated-zod/index.ts", import.meta.url);
const source = await Bun.file(file).text();
const fixed = source
  .replaceAll("../../generated/", "../generated/")
  .replace(
    "import { JsonValue, InputJsonValue, objectEnumValues, Decimal as PrismaDecimal, DecimalJsLike } from '../generated/internal/prismaNamespace';",
    "import { Decimal as PrismaDecimal, DbNull, JsonNull } from '../generated/internal/prismaNamespace';\nimport type { JsonValue, InputJsonValue, DecimalJsLike } from '../generated/internal/prismaNamespace';",
  )
  .replace(
    "import type { Prisma } from '../generated/client';",
    "import { Prisma } from '../generated/client';",
  )
  .replaceAll("typeof objectEnumValues.instances.DbNull", "typeof DbNull")
  .replaceAll("typeof objectEnumValues.instances.JsonNull", "typeof JsonNull")
  .replaceAll("return typeof DbNull;", "return DbNull;")
  .replaceAll("return typeof JsonNull;", "return JsonNull;");

if (fixed !== source) {
  await Bun.write(file, fixed);
}
