import { z } from "zod";
import { IdSchema, IsoDateSchema } from "./common";

export const ChartPointSchema = z.object({
    name: z.string().optional(),
    date: z.string().optional(),
    value: z.number(),
}).passthrough();

export const StorageFileSchema = z.object({
    id: IdSchema,
    filename: z.string(),
    file_type: z.string(),
    mime_type: z.string().nullable().optional(),
    size_bytes: z.number().optional(),
    size: z.number().optional(),
    bucket: z.string(),
    object_key: z.string().nullable().optional(),
    status: z.string(),
    source: z.string().nullable().optional(),
    checksum: z.string().nullable().optional(),
    created_at: IsoDateSchema,
    updated_at: IsoDateSchema.nullable().optional(),
}).transform((file) => ({
    ...file,
    size_bytes: file.size_bytes ?? file.size ?? 0,
    size: file.size ?? file.size_bytes ?? 0,
}));
export type StorageFile = z.infer<typeof StorageFileSchema>;

export const PaginationMetaSchema = z.object({
    page: z.number(),
    per_page: z.number(),
    total: z.number(),
    total_pages: z.number(),
});
export type PaginationMeta = z.infer<typeof PaginationMetaSchema>;

export const StorageFilesResponseSchema = z.object({
    files: z.array(StorageFileSchema),
    meta: PaginationMetaSchema.optional(),
});
export type StorageFilesResponse = z.infer<typeof StorageFilesResponseSchema>;

export const StorageOverviewSchema = z.object({
    total_capacity: z.number(),
    used: z.number(),
    available: z.number(),
    total_files: z.number(),
    distribution: z.array(z.object({ name: z.string(), value: z.number() })),
    growth: z.array(z.object({ date: z.string(), value: z.number() })).optional(),
    files_per_day: z.array(z.object({ date: z.string(), value: z.number() })).optional(),
}).passthrough();
export type StorageOverview = z.infer<typeof StorageOverviewSchema>;

export const BucketSchema = z.object({
    id: z.union([z.string(), z.number()]),
    name: z.string(),
    file_count: z.number(),
    size: z.number(),
    total_bytes: z.number().optional(),
});
export type Bucket = z.infer<typeof BucketSchema>;

export const StorageUsageSchema = z.object({
    growth: z.array(z.object({ date: z.string(), value: z.number() })).optional(),
    files_per_day: z.array(z.object({ date: z.string(), value: z.number() })).optional(),
    distribution: z.array(z.object({ name: z.string(), value: z.number() })).optional(),
}).passthrough();
export type StorageUsage = z.infer<typeof StorageUsageSchema>;

export const CleanupRecommendationSchema = z.object({
    id: IdSchema.optional(),
    category: z.string(),
    reclaimable_bytes: z.number(),
    recommendation: z.string().nullable().optional(),
    files: z.array(StorageFileSchema),
});
export type CleanupRecommendation = z.infer<typeof CleanupRecommendationSchema>;

export const LifecycleSettingsSchema = z.object({
    temporary_retention_days: z.coerce.number().int().min(1),
    failed_retention_days: z.coerce.number().int().min(1),
    unused_archive_days: z.coerce.number().int().min(1),
    auto_apply: z.boolean(),
});
export type LifecycleSettings = z.infer<typeof LifecycleSettingsSchema>;

export const SignedUrlResponseSchema = z.object({
    url: z.string().url().or(z.string().min(1)),
    file: StorageFileSchema,
});
export type SignedUrlResponse = z.infer<typeof SignedUrlResponseSchema>;

export const FileFiltersSchema = z.object({
    q: z.string().optional(),
    page: z.number().int().positive().optional(),
    per_page: z.number().int().positive().optional(),
    status: z.string().optional(),
    file_type: z.string().optional(),
});
export type FileFilters = z.infer<typeof FileFiltersSchema>;

export const CleanupActionSchema = z.enum(["delete", "archive"]);
export type CleanupAction = z.infer<typeof CleanupActionSchema>;
