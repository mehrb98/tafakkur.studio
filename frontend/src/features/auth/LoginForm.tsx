"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button, Card, CardContent, CardHeader } from "@heroui/react";
import { SignInRequestSchema, type SignInRequest } from "@/lib/api/auth";
import { errorMessage } from "@/lib/api/errors";
import { useLogin } from "./hooks";

export function LoginForm() {
    const router = useRouter();
    const login = useLogin();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignInRequest>({
        resolver: zodResolver(SignInRequestSchema),
    });

    return (
        <Card className="w-full max-w-md border border-zinc-200 bg-white shadow-xl shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
            <CardHeader className="block px-8 pt-8">
                <p className="text-2xl font-semibold">Welcome back</p>
                <p className="mt-1 text-sm text-zinc-500">Sign in to manage your studio storage.</p>
            </CardHeader>
            <CardContent className="px-8 pb-8">
                <form
                    className="space-y-4"
                    onSubmit={handleSubmit((values) =>
                        login.mutate(values, { onSuccess: () => router.replace("/storage") }),
                    )}
                >
                    <label className="block text-sm">
                        Email
                        <input
                            className="mt-1 h-10 w-full rounded-lg border px-3 dark:bg-zinc-950"
                            type="email"
                            autoComplete="email"
                            {...register("email")}
                        />
                    </label>
                    <label className="block text-sm">
                        Password
                        <input
                            className="mt-1 h-10 w-full rounded-lg border px-3 dark:bg-zinc-950"
                            type="password"
                            autoComplete="current-password"
                            {...register("password")}
                        />
                    </label>
                    <p className="min-h-5 text-sm text-red-500">
                        {errors.email?.message ??
                            errors.password?.message ??
                            (login.error ? errorMessage(login.error) : null)}
                    </p>
                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full"
                        isPending={login.isPending}
                    >
                        Sign in
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
