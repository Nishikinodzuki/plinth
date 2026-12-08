import { HTTPError } from 'elysia'

type ErrorResult<Data extends Record<string, unknown>> =
    | string
    | { message: string; data?: Data }

export type ErrorConstructor<
    Code extends string,
    Status extends number,
    Args extends unknown[],
    Data extends Record<string, unknown>
> = {
    new (...args: Args): HTTPError<Code> & {
        readonly code: Code
        readonly status: Status
        readonly data: Data
        extension(): Data
    }
    readonly code: Code
    readonly status: Status
}

export type ErrorInstance<F extends abstract new (...args: any[]) => unknown> =
    InstanceType<F>

export function defineError<
    const Code extends string,
    const Status extends number,
    Args extends unknown[] = [],
    Data extends Record<string, unknown> = {}
>(
    code: Code,
    status: Status,
    build?: (...args: Args) => ErrorResult<Data>
): ErrorConstructor<Code, Status, Args, Data> {
    const Base = HTTPError.id(code, status)

    class PositionedError extends Base {
        readonly data: Data

        constructor(...args: Args) {
            const result = build?.(...args)
            const message =
                typeof result === 'string' ? result : (result?.message ?? code)
            const data = typeof result === 'object' ? result.data : undefined

            super(message)
            this.data = (data ?? {}) as Data
        }

        override extension() {
            return this.data
        }
    }

    Object.defineProperty(PositionedError, 'name', {
        value: code,
        configurable: true
    })
    Object.defineProperty(PositionedError.prototype, 'name', {
        value: code,
        configurable: true,
        writable: true
    })

    return Object.assign(PositionedError, {
        code,
        status
    }) as unknown as ErrorConstructor<Code, Status, Args, Data>
}
