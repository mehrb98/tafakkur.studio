import { z } from "zod";
import { ApiError } from "../client";

export function parseApiData<S extends z.ZodType>(
    schema: S,
    data: unknown,
    label = "API response",
): z.output<S> {
    const result = schema.safeParse(data);
    if (!result.success) {
        const detail = result.error.issues
            .slice(0, 3)
            .map((issue) => `${issue.path.join(".") || "(root)"}: ${issue.message}`)
            .join("; ");
        throw new ApiError(502, "invalid_response", `Invalid ${label}: ${detail}`);
    }
    return result.data;
}
