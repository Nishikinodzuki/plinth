# @plinth/elysia-errors

Internal package of the plinth template. Typed RFC 9457 Problem Details errors
and an error-handling plugin for Elysia 2.

Not published and not meant to be reused outside the template.

## Why `AnyElysia`

The local `useErrors` signature is:

```ts
export function useErrors<T extends AnyElysia>(app: T): T
```

Elysia 2 declares its generics as `const in out` (invariant). Because of that,
an instance after `.onError()` / `.group()` is not assignable to the bare
`Elysia` type with default generics. `AnyElysia` keeps the original route types
while accepting any Elysia instance.

## Usage

```ts
import { defineError } from "@plinth/elysia-errors"

export const NoteNotFound = defineError("NOTE_NOT_FOUND", 404, () => ({
  message: "Заметка не найдена",
}))
```

```ts
import { useErrors } from "@plinth/elysia-errors"

const app = useErrors(new Elysia()).get("/", () => "ok")
```
