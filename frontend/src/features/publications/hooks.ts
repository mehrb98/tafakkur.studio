"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    publicationsApi,
    type CreatePublicationInput,
    type Publication,
} from "@/lib/api/publications";

export const publicationKeys = {
    all: ["publications"] as const,
    detail: (id: string) => ["publications", id] as const,
};

export const usePublications = () =>
    useQuery({
        queryKey: publicationKeys.all,
        queryFn: publicationsApi.list,
    });

export const usePublication = (id: string) =>
    useQuery({
        queryKey: publicationKeys.detail(id),
        queryFn: () => publicationsApi.get(id),
        enabled: Boolean(id),
    });

export const useCreatePublication = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: CreatePublicationInput) => publicationsApi.create(input),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: publicationKeys.all });
        },
    });
};

export type { Publication, CreatePublicationInput };
