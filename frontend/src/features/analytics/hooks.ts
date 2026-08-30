"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    analyticsApi,
    type AnalyticsOverview,
    type AnalyticsSnapshot,
} from "@/lib/api/analytics";

export const analyticsKeys = {
    all: ["analytics"] as const,
    overview: ["analytics", "overview"] as const,
    snapshots: ["analytics", "snapshots"] as const,
};

export const useAnalyticsOverview = () =>
    useQuery({
        queryKey: analyticsKeys.overview,
        queryFn: analyticsApi.overview,
    });

export const useAnalyticsSnapshots = () =>
    useQuery({
        queryKey: analyticsKeys.snapshots,
        queryFn: analyticsApi.snapshots,
    });

export const useSyncAnalytics = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (socialAccountId: string) => analyticsApi.sync(socialAccountId),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: analyticsKeys.all });
        },
    });
};

export type { AnalyticsOverview, AnalyticsSnapshot };
