"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    socialApi,
    type ConnectSocialAccountInput,
    type SocialAccount,
} from "@/lib/api/social";

export const socialKeys = {
    all: ["social", "accounts"] as const,
};

export const useSocialAccounts = () =>
    useQuery({
        queryKey: socialKeys.all,
        queryFn: socialApi.list,
    });

export const useConnectAccount = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: ConnectSocialAccountInput) => socialApi.connect(input),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: socialKeys.all });
        },
    });
};

export const useDisconnectAccount = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => socialApi.disconnect(id),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: socialKeys.all });
        },
    });
};

export const useRefreshAccount = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => socialApi.refresh(id),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: socialKeys.all });
        },
    });
};

export type { SocialAccount, ConnectSocialAccountInput };
