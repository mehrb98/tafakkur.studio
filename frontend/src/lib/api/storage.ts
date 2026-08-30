import { z } from "zod";
import { api } from "./client";
import type { Id } from "./schemas/common";
import {
    BucketSchema,
    CleanupActionSchema,
    CleanupRecommendationSchema,
    FileFiltersSchema,
    LifecycleSettingsSchema,
    SignedUrlResponseSchema,
    StorageFileSchema,
    StorageFilesResponseSchema,
    StorageOverviewSchema,
    StorageUsageSchema,
    type CleanupAction,
    type FileFilters,
    type LifecycleSettings,
    type SignedUrlResponse,
    type StorageFile,
    type StorageFilesResponse,
    type StorageOverview,
    type StorageUsage,
    type Bucket,
    type CleanupRecommendation,
} from "./schemas/storage";

export type {
    StorageFile,
    StorageOverview,
    Bucket,
    StorageUsage,
    CleanupRecommendation,
    LifecycleSettings,
    SignedUrlResponse,
    FileFilters,
    CleanupAction,
    PaginationMeta,
} from "./schemas/storage";

/** @deprecated Use StorageOverview */
export type Overview = StorageOverview;
/** @deprecated Use StorageUsage */
export type Usage = StorageUsage;

export {
    LifecycleSettingsSchema,
    StorageFileSchema,
    FileFiltersSchema,
} from "./schemas/storage";

const params = (input: FileFilters) => {
    const query = new URLSearchParams();
    Object.entries(FileFiltersSchema.parse(input)).forEach(([key, value]) => {
        if (value !== undefined && value !== "") query.set(key, String(value));
    });
    return query.toString();
};

export const storageApi = {
    overview: (): Promise<StorageOverview> =>
        api.get("/storage/overview", StorageOverviewSchema, "storage overview"),
    files: (filters: FileFilters): Promise<StorageFilesResponse> =>
        api.get(
            `/storage/files?${params(filters)}`,
            StorageFilesResponseSchema,
            "storage files",
        ),
    upload: (body: FormData): Promise<StorageFile> =>
        api.form("/storage/files", StorageFileSchema, body, "storage upload"),
    signedUrl: (id: Id): Promise<SignedUrlResponse> =>
        api.post(`/storage/files/${id}/signed_url`, SignedUrlResponseSchema, {}, "signed url"),
    rename: (id: Id, filename: string): Promise<StorageFile> =>
        api.patch(`/storage/files/${id}`, StorageFileSchema, { filename }, "storage rename"),
    archive: (id: Id): Promise<StorageFile> =>
        api.post(`/storage/files/${id}/archive`, StorageFileSchema, {}, "storage archive"),
    restore: (id: Id): Promise<StorageFile> =>
        api.post(`/storage/files/${id}/restore`, StorageFileSchema, {}, "storage restore"),
    remove: (id: Id): Promise<void> => api.delete(`/storage/files/${id}`),
    buckets: (): Promise<Bucket[]> =>
        api.get("/storage/buckets", z.array(BucketSchema), "storage buckets"),
    usage: (): Promise<StorageUsage> =>
        api.get("/storage/usage", StorageUsageSchema, "storage usage"),
    recommendations: (): Promise<CleanupRecommendation[]> =>
        api.get(
            "/storage/cleanup/recommendations",
            z.array(CleanupRecommendationSchema),
            "cleanup recommendations",
        ),
    executeCleanup: (file_ids: Id[], action: CleanupAction): Promise<StorageFile[]> =>
        api.post(
            "/storage/cleanup/execute",
            z.array(StorageFileSchema),
            { file_ids, action: CleanupActionSchema.parse(action) },
            "cleanup execute",
        ),
    settings: (): Promise<LifecycleSettings> =>
        api.get("/storage/settings/lifecycle", LifecycleSettingsSchema, "lifecycle settings"),
    updateSettings: (values: LifecycleSettings): Promise<LifecycleSettings> =>
        api.patch(
            "/storage/settings/lifecycle",
            LifecycleSettingsSchema,
            LifecycleSettingsSchema.parse(values),
            "lifecycle update",
        ),
};
