"use client";

import { useState } from "react";
import { Link2, Plus, RefreshCw, Trash2 } from "lucide-react";
import {
    Button,
    Card,
    Chip,
    FieldError,
    Input,
    Label,
    TextField,
} from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageShell } from "@/components/page-shell";
import { AppModal } from "@/components/ui/app-modal";
import { errorMessage } from "@/lib/api/errors";
import {
    ConnectSocialAccountSchema,
    SOCIAL_PLATFORMS,
    type ConnectSocialAccountInput,
} from "@/lib/api/social";
import {
    useConnectAccount,
    useDisconnectAccount,
    useRefreshAccount,
    useSocialAccounts,
} from "./hooks";

const CardBody = Card.Content;

type ConnectModalProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

function ConnectModal({ open, onOpenChange }: ConnectModalProps) {
    const connect = useConnectAccount();
    const form = useForm<ConnectSocialAccountInput>({
        resolver: zodResolver(ConnectSocialAccountSchema),
        defaultValues: { platform: "youtube", account_name: "" },
    });
    const errors = form.formState.errors;

    return (
        <AppModal
            open={open}
            onOpenChange={onOpenChange}
            title="Connect account"
            footer={
                <>
                    <Button variant="ghost" onPress={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button
                        variant="primary"
                        type="submit"
                        form="connect-account-form"
                        isPending={connect.isPending}
                    >
                        Connect mock account
                    </Button>
                </>
            }
        >
            <form
                id="connect-account-form"
                className="space-y-4"
                onSubmit={form.handleSubmit((values) =>
                    connect.mutate(values, { onSuccess: () => onOpenChange(false) }),
                )}
            >
                <label className="text-sm font-medium">
                    Platform
                    <select
                        className="mt-2 block h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 dark:border-zinc-800 dark:bg-zinc-950"
                        {...form.register("platform")}
                    >
                        {SOCIAL_PLATFORMS.map((platform) => (
                            <option key={platform} value={platform}>
                                {platform[0]!.toUpperCase() + platform.slice(1)}
                            </option>
                        ))}
                    </select>
                </label>
                <TextField name="account_name" isInvalid={!!errors.account_name}>
                    <Label>Account name</Label>
                    <Input placeholder="@yourchannel" {...form.register("account_name")} />
                    <FieldError>{errors.account_name?.message}</FieldError>
                </TextField>
                {connect.error ? (
                    <p className="text-sm text-red-500">{errorMessage(connect.error)}</p>
                ) : null}
            </form>
        </AppModal>
    );
}

export function SocialPage() {
    const { data: accounts = [], isPending, error } = useSocialAccounts();
    const [open, setOpen] = useState(false);
    const disconnect = useDisconnectAccount();
    const refresh = useRefreshAccount();

    return (
        <PageShell
            title="Social accounts"
            description="Connect the channels where your videos will be published."
            actions={
                <Button variant="primary" onPress={() => setOpen(true)}>
                    <Plus className="size-4" />
                    Connect account
                </Button>
            }
        >
            {error ? (
                <p className="text-red-500">{errorMessage(error)}</p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {isPending ? (
                        <p>Loading accounts…</p>
                    ) : (
                        accounts.map((account) => (
                            <Card
                                key={String(account.id)}
                                className="border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                            >
                                <CardBody>
                                    <div className="flex items-start justify-between">
                                        <span className="grid size-10 place-items-center rounded-lg bg-zinc-100 dark:bg-zinc-900">
                                            <Link2 className="size-5" />
                                        </span>
                                        <Chip size="sm" className="capitalize">
                                            {account.status || "connected"}
                                        </Chip>
                                    </div>
                                    <h2 className="mt-5 font-semibold">{account.account_name}</h2>
                                    <p className="mt-1 capitalize text-sm text-zinc-500">
                                        {account.platform}
                                    </p>
                                    <div className="mt-5 flex gap-2">
                                        <Button
                                            size="sm"
                                            variant="tertiary"
                                            isPending={refresh.isPending}
                                            onPress={() => refresh.mutate(String(account.id))}
                                        >
                                            <RefreshCw className="size-4" />
                                            Refresh
                                        </Button>
                                        <Button
                                            isIconOnly
                                            size="sm"
                                            variant="danger-soft"
                                            aria-label="Disconnect account"
                                            onPress={() => disconnect.mutate(String(account.id))}
                                        >
                                            <Trash2 className="size-4" />
                                        </Button>
                                    </div>
                                </CardBody>
                            </Card>
                        ))
                    )}
                    {!isPending && !accounts.length ? (
                        <p className="text-sm text-zinc-500">No accounts connected yet.</p>
                    ) : null}
                </div>
            )}
            <ConnectModal open={open} onOpenChange={setOpen} />
        </PageShell>
    );
}
