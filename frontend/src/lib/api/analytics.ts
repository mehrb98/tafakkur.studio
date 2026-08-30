import { api } from "./client";
import type { Id } from "./schemas/common";
import {
    AnalyticsOverviewSchema,
    AnalyticsSnapshotListSchema,
    type AnalyticsOverview,
    type AnalyticsSnapshot,
} from "./schemas/analytics";

export type { AnalyticsOverview, AnalyticsSnapshot } from "./schemas/analytics";
export { AnalyticsOverviewSchema, AnalyticsSnapshotSchema } from "./schemas/analytics";

export const analyticsApi = {
    overview: (): Promise<AnalyticsOverview> =>
        api.get("/analytics/overview", AnalyticsOverviewSchema, "analytics overview"),
    snapshots: (): Promise<AnalyticsSnapshot[]> =>
        api.get("/analytics/snapshots", AnalyticsSnapshotListSchema, "analytics snapshots"),
    sync: (social_account_id: Id): Promise<void> =>
        api.postVoid("/analytics/sync", { social_account_id }),
};
