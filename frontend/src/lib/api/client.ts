import wretch from "wretch";
import type { z } from "zod";
import { tokenStore } from "@/lib/auth/token-store";
import { RefreshResponseSchema } from "./schemas/auth";
import { parseApiData } from "./schemas/parse";

const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";

export class ApiError extends Error {
    constructor(
        public status: number,
        public code?: string,
        message = "Something went wrong",
    ) {
        super(message);
        this.name = "ApiError";
    }
}

type ErrorBody = { error?: { code?: string; message?: string } };

function client() {
    const token = tokenStore.get();
    let req = wretch(baseUrl).options({ credentials: "include" });
    if (token) {
        req = req.auth(`Bearer ${token}`);
    }
    return req;
}

let refreshing: Promise<boolean> | null = null;

async function refreshToken(): Promise<boolean> {
    if (!refreshing) {
        refreshing = client()
            .url("/auth/refresh")
            .post()
            .json<{ data: unknown }>()
            .then(({ data }) => {
                const parsed = parseApiData(RefreshResponseSchema, data, "auth refresh");
                tokenStore.set(parsed.access_token);
                return true;
            })
            .catch(() => {
                tokenStore.clear();
                return false;
            })
            .finally(() => {
                refreshing = null;
            });
    }
    return refreshing;
}

function isUnauthorized(error: unknown): boolean {
    return Boolean(
        error &&
            typeof error === "object" &&
            "status" in error &&
            (error as { status: number }).status === 401,
    );
}

async function parseError(error: unknown): Promise<ApiError> {
    const status =
        error && typeof error === "object" && "status" in error
            ? Number((error as { status: number }).status)
            : 0;

    let code: string | undefined;
    let message = error instanceof Error ? error.message : "Request failed";

    try {
        const maybe = error as {
            json?: ErrorBody | (() => Promise<ErrorBody>);
            message?: string;
        };
        const body =
            typeof maybe.json === "function" ? await maybe.json() : (maybe.json as ErrorBody | undefined);
        code = body?.error?.code;
        message = body?.error?.message ?? message;
    } catch {
        // ignore parse failures
    }

    return new ApiError(status, code, message);
}

async function withAuthRetry<T>(execute: () => Promise<T>, retry = true): Promise<T> {
    try {
        return await execute();
    } catch (error) {
        if (error instanceof ApiError) throw error;
        if (isUnauthorized(error) && retry) {
            const ok = await refreshToken();
            if (ok) return withAuthRetry(execute, false);
        }
        throw await parseError(error);
    }
}

async function requestData<S extends z.ZodType>(
    execute: () => Promise<{ data: unknown }>,
    schema: S,
    label: string,
): Promise<z.output<S>> {
    const response = await withAuthRetry(execute);
    return parseApiData(schema, response.data, label);
}

export const api = {
    get: <S extends z.ZodType>(path: string, schema: S, label = path) =>
        requestData(() => client().url(path).get().json<{ data: unknown }>(), schema, label),

    post: <S extends z.ZodType>(path: string, schema: S, body?: unknown, label = path) =>
        requestData(
            () => client().url(path).post(body ?? {}).json<{ data: unknown }>(),
            schema,
            label,
        ),

    patch: <S extends z.ZodType>(path: string, schema: S, body: unknown, label = path) =>
        requestData(
            () => client().url(path).patch(body).json<{ data: unknown }>(),
            schema,
            label,
        ),

    delete: async (path: string) => {
        await withAuthRetry(() => client().url(path).delete().res());
    },

    form: <S extends z.ZodType>(path: string, schema: S, body: FormData, label = path) =>
        requestData(
            () => client().url(path).body(body).post().json<{ data: unknown }>(),
            schema,
            label,
        ),

    /** For endpoints that return `{ data: null }` or empty success payloads. */
    postVoid: async (path: string, body?: unknown) => {
        await withAuthRetry(() => client().url(path).post(body ?? {}).res());
    },
};
