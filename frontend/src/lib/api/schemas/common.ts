import { z } from "zod";

/** Rails IDs arrive as numbers; forms often use string ids. */
export const IdSchema = z.union([z.string(), z.number()]);
export type Id = z.infer<typeof IdSchema>;

export const IsoDateSchema = z.string();

export const JsonValueSchema: z.ZodType<JsonValue> = z.lazy(() =>
    z.union([
        z.string(),
        z.number(),
        z.boolean(),
        z.null(),
        z.array(JsonValueSchema),
        z.record(JsonValueSchema),
    ]),
);

export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export const JsonObjectSchema = z.record(JsonValueSchema);
export type JsonObject = z.infer<typeof JsonObjectSchema>;

export function asIdString(id: Id): string {
    return String(id);
}
