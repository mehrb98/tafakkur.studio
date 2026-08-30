import { ApiError } from "./client";

export function errorMessage(error: unknown): string {
    return error instanceof ApiError
        ? error.message
        : "Unable to complete the request. Please try again.";
}
