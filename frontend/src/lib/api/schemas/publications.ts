import { z } from "zod";
import { IdSchema, IsoDateSchema, JsonObjectSchema } from "./common";

export const PUBLICATION_STATUSES = [
    "pending",
    "publishing",
    "published",
    "failed",
    "scheduled",
] as const;
export type PublicationStatus = (typeof PUBLICATION_STATUSES)[number];

export const PublicationSchema = z.object({
    id: IdSchema,
    video_id: IdSchema,
    social_account_id: IdSchema,
    social_channel_id: IdSchema.nullable().optional(),
    platform: z.string().nullable().optional(),
    status: z.string().nullable().optional(),
    external_publication_id: z.string().nullable().optional(),
    title: z.string().nullable().optional(),
    description: z.string().nullable().optional(),
    published_at: IsoDateSchema.nullable().optional(),
    error_message: z.string().nullable().optional(),
    metadata: JsonObjectSchema.nullable().optional(),
    created_at: IsoDateSchema,
    updated_at: IsoDateSchema.nullable().optional(),
});
export type Publication = z.infer<typeof PublicationSchema>;

export const CreatePublicationInputSchema = z.object({
    video_id: z.string().min(1, "Select a video"),
    social_account_id: z.string().min(1, "Select an account"),
    social_channel_id: z.string().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
});
export type CreatePublicationInput = z.infer<typeof CreatePublicationInputSchema>;

export const PublicationListSchema = z.array(PublicationSchema);
