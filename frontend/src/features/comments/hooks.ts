"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { commentsApi, type PlatformComment, type ReplyCommentInput } from "@/lib/api/comments";

export const commentKeys = {
    all: ["comments"] as const,
};

export const useComments = () =>
    useQuery({
        queryKey: commentKeys.all,
        queryFn: commentsApi.list,
    });

export const useSyncComments = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (publicationId: string) => commentsApi.sync(publicationId),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: commentKeys.all });
        },
    });
};

export const useReplyComment = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, body }: { id: string } & ReplyCommentInput) =>
            commentsApi.reply(id, { body }),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: commentKeys.all });
        },
    });
};

export type { PlatformComment };
