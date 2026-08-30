import { z } from "zod";
import { IdSchema, IsoDateSchema, JsonObjectSchema } from "./common";

export const AnalyticsOverviewSchema = z
    .object({
        views: z.number().optional(),
        watch_time_seconds: z.number().optional(),
        likes: z.number().optional(),
        engagement_rate: z.number().optional(),
        comments_count: z.number().optional(),
        shares: z.number().optional(),
        followers: z.number().optional(),
    })
    .passthrough();
export type AnalyticsOverview = z.infer<typeof AnalyticsOverviewSchema>;

export const AnalyticsSnapshotSchema = z.object({
    id: IdSchema,
    social_account_id: IdSchema.nullable().optional(),
    publication_id: IdSchema.nullable().optional(),
    platform: z.string().nullable().optional(),
    metric_date: IsoDateSchema,
    views: z.number().nullable().optional(),
    watch_time_seconds: z.number().nullable().optional(),
    likes: z.number().nullable().optional(),
    comments_count: z.number().nullable().optional(),
    shares: z.number().nullable().optional(),
    followers: z.number().nullable().optional(),
    engagement_rate: z.number().nullable().optional(),
    raw: JsonObjectSchema.nullable().optional(),
});
export type AnalyticsSnapshot = z.infer<typeof AnalyticsSnapshotSchema>;

export const AnalyticsSnapshotListSchema = z.array(AnalyticsSnapshotSchema);
