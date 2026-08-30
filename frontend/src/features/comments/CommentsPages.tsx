"use client";

import { useState, type ChangeEvent } from "react";
import { MessageCircleReply, RefreshCw } from "lucide-react";
import { Button, Chip, Table } from "@heroui/react";
import { PageShell } from "@/components/page-shell";
import { AppModal } from "@/components/ui/app-modal";
import { usePublications } from "@/features/publications/hooks";
import { errorMessage } from "@/lib/api/errors";
import type { PlatformComment } from "@/lib/api/comments";
import { useComments, useReplyComment, useSyncComments } from "./hooks";

type ReplyModalProps = {
    comment: PlatformComment | null;
    onClose: () => void;
};

function ReplyModal({ comment, onClose }: ReplyModalProps) {
    const [body, setBody] = useState("");
    const reply = useReplyComment();

    return (
        <AppModal
            open={!!comment}
            onOpenChange={(open) => {
                if (!open) onClose();
            }}
            title={`Reply to ${comment?.author_name || "comment"}`}
            footer={
                <>
                    <Button variant="ghost" onPress={onClose}>
                        Cancel
                    </Button>
                    <Button
                        variant="primary"
                        isDisabled={!body.trim()}
                        isPending={reply.isPending}
                        onPress={() => {
                            if (!comment) return;
                            reply.mutate(
                                { id: String(comment.id), body },
                                {
                                    onSuccess: () => {
                                        setBody("");
                                        onClose();
                                    },
                                },
                            );
                        }}
                    >
                        Send reply
                    </Button>
                </>
            }
        >
            <p className="rounded-lg bg-zinc-50 p-3 text-sm dark:bg-zinc-900">{comment?.body}</p>
            <label className="text-sm font-medium">
                Your reply
                <textarea
                    className="mt-2 block min-h-28 w-full rounded-lg border border-zinc-200 bg-white p-3 text-sm outline-none focus:border-zinc-500 dark:border-zinc-800 dark:bg-zinc-950"
                    value={body}
                    onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
                        setBody(event.target.value)
                    }
                />
            </label>
            {reply.error ? (
                <p className="text-sm text-red-500">{errorMessage(reply.error)}</p>
            ) : null}
        </AppModal>
    );
}

export function CommentsPage() {
    const { data: comments = [], isPending, error } = useComments();
    const { data: publications = [] } = usePublications();
    const sync = useSyncComments();
    const [publicationId, setPublicationId] = useState("");
    const [selected, setSelected] = useState<PlatformComment | null>(null);

    return (
        <PageShell
            title="Comments"
            description="Review and respond to conversations from published content."
            actions={
                <div className="flex gap-2">
                    <select
                        aria-label="Publication to sync"
                        className="h-10 rounded-lg border border-zinc-200 bg-white px-3 text-sm dark:border-zinc-800 dark:bg-zinc-950"
                        value={publicationId}
                        onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                            setPublicationId(event.target.value)
                        }
                    >
                        <option value="">Select publication</option>
                        {publications.map((publication) => (
                            <option key={String(publication.id)} value={String(publication.id)}>
                                {publication.title || `Video #${publication.video_id}`}
                            </option>
                        ))}
                    </select>
                    <Button
                        variant="primary"
                        isDisabled={!publicationId}
                        isPending={sync.isPending}
                        onPress={() => sync.mutate(publicationId)}
                    >
                        <RefreshCw className="size-4" />
                        Sync comments
                    </Button>
                </div>
            }
        >
            {error ? (
                <p className="text-red-500">{errorMessage(error)}</p>
            ) : (
                <Table>
                    <Table.ScrollContainer>
                        <Table.Content aria-label="Comments">
                            <Table.Header>
                                <Table.Column isRowHeader>AUTHOR</Table.Column>
                                <Table.Column>COMMENT</Table.Column>
                                <Table.Column>PLATFORM</Table.Column>
                                <Table.Column>STATUS</Table.Column>
                                <Table.Column>POSTED</Table.Column>
                                <Table.Column>ACTION</Table.Column>
                            </Table.Header>
                            <Table.Body
                                items={comments}
                                renderEmptyState={() =>
                                    isPending ? "Loading comments…" : "No comments yet."
                                }
                            >
                                {(comment) => (
                                    <Table.Row id={String(comment.id)}>
                                        <Table.Cell>
                                            {comment.author_name || "Unknown"}
                                        </Table.Cell>
                                        <Table.Cell>
                                            <p className="max-w-md truncate">{comment.body}</p>
                                        </Table.Cell>
                                        <Table.Cell className="capitalize">
                                            {comment.platform || "—"}
                                        </Table.Cell>
                                        <Table.Cell>
                                            <Chip
                                                size="sm"
                                                color={comment.replied ? "success" : "default"}
                                            >
                                                {comment.replied ? "Replied" : "Needs reply"}
                                            </Chip>
                                        </Table.Cell>
                                        <Table.Cell>
                                            {comment.posted_at
                                                ? new Date(comment.posted_at).toLocaleDateString()
                                                : "—"}
                                        </Table.Cell>
                                        <Table.Cell>
                                            <Button
                                                size="sm"
                                                variant="tertiary"
                                                onPress={() => setSelected(comment)}
                                            >
                                                <MessageCircleReply className="size-4" />
                                                {comment.replied ? "Reply again" : "Reply"}
                                            </Button>
                                        </Table.Cell>
                                    </Table.Row>
                                )}
                            </Table.Body>
                        </Table.Content>
                    </Table.ScrollContainer>
                </Table>
            )}
            <ReplyModal comment={selected} onClose={() => setSelected(null)} />
        </PageShell>
    );
}
