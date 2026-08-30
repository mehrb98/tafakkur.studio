"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    storageApi,
    type CleanupAction,
    type FileFilters,
    type LifecycleSettings,
    type SignedUrlResponse,
    type StorageFile,
} from "@/lib/api/storage";

export const storageKeys = {
    overview: ["storage", "overview"] as const,
    files: (filters: FileFilters) => ["storage", "files", filters] as const,
    buckets: ["storage", "buckets"] as const,
    usage: ["storage", "usage"] as const,
    cleanup: ["storage", "cleanup"] as const,
    settings: ["storage", "settings"] as const,
    root: ["storage"] as const,
};

export const useStorageOverview = () =>
    useQuery({ queryKey: storageKeys.overview, queryFn: storageApi.overview });

export const useFiles = (filters: FileFilters) =>
    useQuery({
        queryKey: storageKeys.files(filters),
        queryFn: () => storageApi.files(filters),
    });

export const useBuckets = () =>
    useQuery({ queryKey: storageKeys.buckets, queryFn: storageApi.buckets });

export const useUsage = () =>
    useQuery({ queryKey: storageKeys.usage, queryFn: storageApi.usage });

export const useRecommendations = () =>
    useQuery({ queryKey: storageKeys.cleanup, queryFn: storageApi.recommendations });

export const useSettings = () =>
    useQuery({ queryKey: storageKeys.settings, queryFn: storageApi.settings });

function invalidateStorage(queryClient: ReturnType<typeof useQueryClient>) {
    void queryClient.invalidateQueries({ queryKey: storageKeys.root });
}

export const useUpload = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (body: FormData) => storageApi.upload(body),
        onSuccess: () => invalidateStorage(queryClient),
    });
};

export type FileAction = "archive" | "restore" | "delete";

export const useFileAction = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, action }: { id: string; action: FileAction }) => {
            if (action === "archive") return storageApi.archive(id);
            if (action === "restore") return storageApi.restore(id);
            return storageApi.remove(id);
        },
        onSuccess: () => invalidateStorage(queryClient),
    });
};

export const useRename = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, filename }: { id: string; filename: string }) =>
            storageApi.rename(id, filename),
        onSuccess: () => invalidateStorage(queryClient),
    });
};

export const useSignedUrl = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string): Promise<SignedUrlResponse> => storageApi.signedUrl(id),
        onSuccess: () => invalidateStorage(queryClient),
    });
};

export const useCleanup = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ ids, action }: { ids: string[]; action: CleanupAction }) =>
            storageApi.executeCleanup(ids, action),
        onSuccess: () => invalidateStorage(queryClient),
    });
};

export const useUpdateSettings = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (values: LifecycleSettings) => storageApi.updateSettings(values),
        onSuccess: () => invalidateStorage(queryClient),
    });
};

export type { StorageFile, LifecycleSettings, FileFilters };
