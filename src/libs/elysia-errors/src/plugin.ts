import { Elysia, ElysiaError, HTTPError, problem, type AnyElysia } from 'elysia'

export const errors = new Elysia({ name: 'errors' }).onError(
    'global',
    Error,
    ({ error, request }) => {
        if (error instanceof HTTPError || error instanceof ElysiaError)
            return error

        console.error(`[${request.method}] ${request.url}`, error)

        return problem(500, {
            detail: 'Internal Server Error'
        })
    }
)

// `AnyElysia` instead of `Elysia`: Elysia 2 declares its generics as
// `const in out`, so an instance with routes/error hooks is not assignable
// to `Elysia` with default generics.
export const useErrors = <T extends AnyElysia>(app: T): T => {
    return app.use(errors) as unknown as T
}
