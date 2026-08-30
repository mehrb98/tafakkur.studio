"use client";

import { useState } from "react";
import { Plus, Send } from "lucide-react";
import {
    Button,
    Chip,
    FieldError,
    Input,
    Label,
    Table,
    TextField,
} from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageShell } from "@/components/page-shell";
import { AppModal } from "@/components/ui/app-modal";
import { errorMessage } from "@/lib/api/errors";
import {
    CreatePublicationInputSchema,
    type CreatePublicationInput,
} from "@/lib/api/publications";
import { useVideos } from "@/features/videos/hooks";
import { useSocialAccounts } from "@/features/social/hooks";
import { useCreatePublication, usePublications } from "./hooks";

type PublishModalProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

function PublishModal({ open, onOpenChange }: PublishModalProps) {
    const { data: videos = [] } = useVideos();
    const { data: accounts = [] } = useSocialAccounts();
    const create = useCreatePublication();
    const form = useForm<CreatePublicationInput>({
        resolver: zodResolver(CreatePublicationInputSchema),
        defaultValues: { video_id: "", social_account_id: "", title: "", description: "" },
    });

    return (
        <AppModal
            open={open}
            onOpenChange={onOpenChange}
            title="Publish video"
            footer={
                <>
                    <Button variant="ghost" onPress={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button
                        variant="primary"
                        type="submit"
                        form="publish-form"
                        isDisabled={!videos.length || !accounts.length}
                        isPending={create.isPending}
                    >
                        Publish
                    </Button>
                </>
            }
        >
            <form
                id="publish-form"
                className="space-y-4"
                onSubmit={form.handleSubmit((values) =>
                    create.mutate(values, { onSuccess: () => onOpenChange(false) }),
                )}
            >
                <label className="text-sm font-medium">
                    Video
                    <select
                        className="mt-2 block h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 dark:border-zinc-800 dark:bg-zinc-950"
                        {...form.register("video_id")}
                    >
                        <option value="">Select a video</option>
                        {videos
                            .filter((video) => video.status !== "archived")
                            .map((video) => (
                                <option key={String(video.id)} value={String(video.id)}>
                                    {video.title}
                                </option>
                            ))}
                    </select>
                </label>
                <label className="text-sm font-medium">
                    Connected account
                    <select
                        className="mt-2 block h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 dark:border-zinc-800 dark:bg-zinc-950"
                        {...form.register("social_account_id")}
                    >
                        <option value="">Select an account</option>
                        {accounts.map((account) => (
                            <option key={String(account.id)} value={String(account.id)}>
                                {account.account_name} · {account.platform}
                            </option>
                        ))}
                    </select>
                </label>
                <TextField name="title">
                    <Label>Publication title (optional)</Label>
                    <Input {...form.register("title")} />
                </TextField>
                <TextField name="description">
                    <Label>Description (optional)</Label>
                    <Input {...form.register("description")} />
                </TextField>
                {create.error ? (
                    <p className="text-sm text-red-500">{errorMessage(create.error)}</p>
                ) : null}
                {!videos.length || !accounts.length ? (
                    <p className="text-sm text-amber-600">
                        A video and connected account are both required to publish.
                    </p>
                ) : null}
                {form.formState.errors.video_id ? (
                    <FieldError>{form.formState.errors.video_id.message}</FieldError>
                ) : null}
            </form>
        </AppModal>
    );
}

export function PublicationsPage() {
    const { data: publications = [], isPending, error } = usePublications();
    const [open, setOpen] = useState(false);

    return (
        <PageShell
            title="Publications"
            description="Schedule and distribute finished videos to connected channels."
            actions={
                <Button variant="primary" onPress={() => setOpen(true)}>
                    <Plus className="size-4" />
                    Publish video
                </Button>
            }
        >
            {error ? (
                <p className="text-red-500">{errorMessage(error)}</p>
            ) : (
                <Table>
                    <Table.ScrollContainer>
                        <Table.Content aria-label="Publications">
                            <Table.Header>
                                <Table.Column isRowHeader>TITLE</Table.Column>
                                <Table.Column>PLATFORM</Table.Column>
                                <Table.Column>STATUS</Table.Column>
                                <Table.Column>PUBLISHED</Table.Column>
                            </Table.Header>
                            <Table.Body
                                items={publications}
                                renderEmptyState={() =>
                                    isPending ? "Loading publications…" : "No publications yet."
                                }
                            >
                                {(publication) => (
                                    <Table.Row id={String(publication.id)}>
                                        <Table.Cell>
                                            <div className="flex items-center gap-2">
                                                <Send className="size-4 text-zinc-500" />
                                                {publication.title ||
                                                    `Video #${publication.video_id}`}
                                            </div>
                                        </Table.Cell>
                                        <Table.Cell className="capitalize">
                                            {publication.platform || "—"}
                                        </Table.Cell>
                                        <Table.Cell>
                                            <Chip size="sm" className="capitalize">
                                                {publication.status || "pending"}
                                            </Chip>
                                        </Table.Cell>
                                        <Table.Cell>
                                            {publication.published_at
                                                ? new Date(publication.published_at).toLocaleString()
                                                : "Queued"}
                                        </Table.Cell>
                                    </Table.Row>
                                )}
                            </Table.Body>
                        </Table.Content>
                    </Table.ScrollContainer>
                </Table>
            )}
            <PublishModal open={open} onOpenChange={setOpen} />
        </PageShell>
    );
}
