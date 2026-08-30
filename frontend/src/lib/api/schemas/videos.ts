import { z } from "zod";
import { IdSchema, IsoDateSchema, JsonObjectSchema, JsonValueSchema } from "./common";

export const VIDEO_STATUSES = [
    "draft",
    "generating",
    "generated",
    "ready",
    "published",
    "failed",
    "archived",
] as const;
export type VideoStatus = (typeof VIDEO_STATUSES)[number];

export const VideoStatusSchema = z.enum(VIDEO_STATUSES);

export const VideoSchema = z.object({
    id: IdSchema,
    title: z.string(),
    description: z.string().nullable().optional(),
    status: VideoStatusSchema,
    topic: z.string().nullable().optional(),
    style: z.string().nullable().optional(),
    language: z.string().nullable().optional(),
    script: z.string().nullable().optional(),
    storyboard: z.union([JsonObjectSchema, z.array(JsonValueSchema)]).nullable().optional(),
    seo_metadata: JsonObjectSchema.nullable().optional(),
    tags: z.array(z.string()).nullable().optional(),
    category: z.string().nullable().optional(),
    storage_file_id: IdSchema.nullable().optional(),
    thumbnail_storage_file_id: IdSchema.nullable().optional(),
    error_message: z.string().nullable().optional(),
    generation_job_id: IdSchema.nullable().optional(),
    published_at: IsoDateSchema.nullable().optional(),
    created_at: IsoDateSchema,
    updated_at: IsoDateSchema.nullable().optional(),
});
export type Video = z.infer<typeof VideoSchema>;

export const VideoListSchema = z.array(VideoSchema);

export const GenerateVideoInputSchema = z.object({
    title: z.string().min(2, "Enter a title"),
    topic: z.string().min(2, "Enter a topic"),
    style: z.string().optional(),
    language: z.string().min(2, "Enter a language"),
    description: z.string().optional(),
});
export type GenerateVideoInput = z.infer<typeof GenerateVideoInputSchema>;

export const UpdateVideoInputSchema = VideoSchema.partial().omit({ id: true, created_at: true });
export type UpdateVideoInput = z.infer<typeof UpdateVideoInputSchema>;
