"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    videosApi,
    type GenerateVideoInput,
    type UpdateVideoInput,
    type Video,
} from "@/lib/api/videos";

export const videoKeys = {
    all: ["videos"] as const,
    detail: (id: string) => ["videos", id] as const,
};

export const useVideos = () =>
    useQuery({
        queryKey: videoKeys.all,
        queryFn: videosApi.list,
    });

export const useVideo = (id: string) =>
    useQuery({
        queryKey: videoKeys.detail(id),
        queryFn: () => videosApi.get(id),
        enabled: Boolean(id),
    });

export const useGenerateVideo = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: GenerateVideoInput) => videosApi.generate(input),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: videoKeys.all });
        },
    });
};

export const useUpdateVideo = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, input }: { id: string; input: UpdateVideoInput }) =>
            videosApi.update(id, input),
        onSuccess: (video) => {
            void queryClient.invalidateQueries({ queryKey: videoKeys.all });
            queryClient.setQueryData(videoKeys.detail(String(video.id)), video);
        },
    });
};

export type VideoAction = "archive" | "restore" | "delete";

export const useVideoAction = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({
            id,
            action,
        }: {
            id: string;
            action: VideoAction;
        }): Promise<Video | void> => {
            if (action === "archive") return videosApi.archive(id);
            if (action === "restore") return videosApi.restore(id);
            await videosApi.remove(id);
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: videoKeys.all });
        },
    });
};

export type { Video, GenerateVideoInput };
