"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMe, signIn, signOut, type SignInRequest, type User } from "@/lib/api/auth";

export const authKeys = {
    me: ["auth", "me"] as const,
};

export const useMe = () =>
    useQuery<User>({
        queryKey: authKeys.me,
        queryFn: getMe,
        retry: false,
    });

export function useLogin() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (credentials: SignInRequest) => signIn(credentials),
        onSuccess: (user) => {
            queryClient.setQueryData(authKeys.me, user);
        },
    });
}

export function useLogout() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: signOut,
        onSettled: () => {
            queryClient.removeQueries({ queryKey: authKeys.me });
        },
    });
}
