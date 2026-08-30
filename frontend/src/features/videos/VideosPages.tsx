"use client";

import Link from "next/link";
import { useMemo, useState, type ChangeEvent } from "react";
import { Archive, Clapperboard, Eye, Plus, RotateCcw, Send, Trash2 } from "lucide-react";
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
    GenerateVideoInputSchema,
    VIDEO_STATUSES,
    type GenerateVideoInput,
    type VideoStatus,
} from "@/lib/api/videos";
import { useGenerateVideo, useVideo, useVideoAction, useVideos } from "./hooks";

const CardBody = Card.Content;

const filterStatuses = ["all", ...VIDEO_STATUSES] as const;
type FilterStatus = (typeof filterStatuses)[number];

type GenerateModalProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

function GenerateModal({ open, onOpenChange }: GenerateModalProps) {
    const generate = useGenerateVideo();
    const form = useForm<GenerateVideoInput>({
        resolver: zodResolver(GenerateVideoInputSchema),
        defaultValues: {
            title: "",
            topic: "",
            style: "cinematic",
            language: "English",
            description: "",
        },
    });
    const errors = form.formState.errors;

    return (
        <AppModal
            open={open}
            onOpenChange={onOpenChange}
            title="Generate with AI"
            footer={
                <>
                    <Button variant="ghost" onPress={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button
                        variant="primary"
                        type="submit"
                        form="generate-video-form"
                        isPending={generate.isPending}
                    >
                        Create video
                    </Button>
                </>
            }
        >
            <form
                id="generate-video-form"
                className="space-y-4"
                onSubmit={form.handleSubmit((values) =>
                    generate.mutate(values, { onSuccess: () => onOpenChange(false) }),
                )}
            >
                <TextField name="title" isInvalid={!!errors.title}>
                    <Label>Video title</Label>
                    <Input {...form.register("title")} />
                    <FieldError>{errors.title?.message}</FieldError>
                </TextField>
                <TextField name="topic" isInvalid={!!errors.topic}>
                    <Label>Topic</Label>
                    <Input {...form.register("topic")} />
                    <FieldError>{errors.topic?.message}</FieldError>
                </TextField>
                <TextField name="style">
                    <Label>Style</Label>
                    <Input placeholder="Cinematic, educational…" {...form.register("style")} />
                </TextField>
                <TextField name="language" isInvalid={!!errors.language}>
                    <Label>Language</Label>
                    <Input {...form.register("language")} />
                    <FieldError>{errors.language?.message}</FieldError>
                </TextField>
                <TextField name="description">
                    <Label>Description (optional)</Label>
                    <Input {...form.register("description")} />
                </TextField>
                {generate.error ? (
                    <p className="text-sm text-red-500">{errorMessage(generate.error)}</p>
                ) : null}
            </form>
        </AppModal>
    );
}

export function VideosPage() {
    const { data: videos = [], isPending, error } = useVideos();
    const [filter, setFilter] = useState<FilterStatus>("all");
    const [search, setSearch] = useState("");
    const [generateOpen, setGenerateOpen] = useState(false);

    const visible = useMemo(
        () =>
            videos.filter(
                (video) =>
                    (filter === "all" || video.status === filter) &&
                    `${video.title} ${video.topic ?? ""}`
                        .toLowerCase()
                        .includes(search.toLowerCase()),
            ),
        [videos, filter, search],
    );

    return (
        <PageShell
            title="Videos"
            description="Create, generate, and prepare your video library."
            actions={
                <Button variant="primary" onPress={() => setGenerateOpen(true)}>
                    <Plus className="size-4" />
                    Generate with AI
                </Button>
            }
        >
            <Input
                className="mb-4 max-w-md"
                placeholder="Search videos…"
                value={search}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            />
            <div className="mb-6 flex flex-wrap gap-2">
                {filterStatuses.map((status) => (
                    <Chip
                        key={status}
                        className="cursor-pointer capitalize"
                        variant={filter === status ? "primary" : "soft"}
                        color={filter === status ? "accent" : "default"}
                        onClick={() => setFilter(status)}
                    >
                        {status}
                    </Chip>
                ))}
            </div>
            {error ? (
                <p className="text-red-500">{errorMessage(error)}</p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {isPending ? (
                        <p>Loading videos…</p>
                    ) : (
                        visible.map((video) => (
                            <Card
                                key={String(video.id)}
                                className="border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                            >
                                <CardBody>
                                    <div className="flex items-start justify-between gap-3">
                                        <Clapperboard className="size-5 text-zinc-500" />
                                        <Chip size="sm" className="capitalize">
                                            {video.status}
                                        </Chip>
                                    </div>
                                    <h2 className="mt-5 font-semibold">{video.title}</h2>
                                    <p className="mt-1 line-clamp-2 text-sm text-zinc-500">
                                        {video.description || video.topic || "No description yet."}
                                    </p>
                                    <div className="mt-5 flex items-center justify-between">
                                        <span className="text-xs text-zinc-500">
                                            {new Date(video.created_at).toLocaleDateString()}
                                        </span>
                                        <Button size="sm" variant="tertiary">
                                            <Link
                                                href={`/videos/${video.id}`}
                                                className="inline-flex items-center gap-1"
                                            >
                                                <Eye className="size-4" />
                                                Open
                                            </Link>
                                        </Button>
                                    </div>
                                </CardBody>
                            </Card>
                        ))
                    )}
                    {!isPending && !visible.length ? (
                        <p className="text-sm text-zinc-500">No videos match this view.</p>
                    ) : null}
                </div>
            )}
            <GenerateModal open={generateOpen} onOpenChange={setGenerateOpen} />
        </PageShell>
    );
}

type VideoDetailPageProps = {
    id: string;
};

export function VideoDetailPage({ id }: VideoDetailPageProps) {
    const { data: video, isPending, error } = useVideo(id);
    const action = useVideoAction();

    if (isPending) {
        return (
            <PageShell title="Video" description="Loading video details…">
                <p>Loading video…</p>
            </PageShell>
        );
    }

    if (error || !video) {
        return (
            <PageShell title="Video" description="Video details">
                <p className="text-red-500">{errorMessage(error)}</p>
            </PageShell>
        );
    }

    const archive = video.status === ("archived" satisfies VideoStatus);

    return (
        <PageShell
            title={video.title}
            description={`${video.topic ?? "Untitled topic"} · ${video.language ?? "Language not set"}`}
            actions={
                <div className="flex gap-2">
                    <Button size="sm" variant="tertiary">
                        <Link href="/publications" className="inline-flex items-center gap-1">
                            <Send className="size-4" />
                            Publish
                        </Link>
                    </Button>
                    <Button
                        variant="tertiary"
                        isPending={action.isPending}
                        onPress={() =>
                            action.mutate({
                                id: String(video.id),
                                action: archive ? "restore" : "archive",
                            })
                        }
                    >
                        {archive ? <RotateCcw className="size-4" /> : <Archive className="size-4" />}
                        {archive ? "Restore" : "Archive"}
                    </Button>
                    <Button
                        isIconOnly
                        variant="danger-soft"
                        aria-label="Delete video"
                        onPress={() => action.mutate({ id: String(video.id), action: "delete" })}
                    >
                        <Trash2 className="size-4" />
                    </Button>
                </div>
            }
        >
            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="border border-zinc-200 bg-white lg:col-span-2 dark:border-zinc-800 dark:bg-zinc-950">
                    <CardBody>
                        <h2 className="font-medium">Script</h2>
                        <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                            {video.script ||
                                "The AI-generated script will appear here when it is ready."}
                        </pre>
                    </CardBody>
                </Card>
                <Card className="border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
                    <CardBody>
                        <p className="text-sm text-zinc-500">Status</p>
                        <Chip className="mt-2 capitalize">{video.status}</Chip>
                        <p className="mt-5 text-sm text-zinc-500">Style</p>
                        <p className="mt-1">{video.style || "Not specified"}</p>
                        <p className="mt-5 text-sm text-zinc-500">Tags</p>
                        <p className="mt-1 text-sm">{video.tags?.join(", ") || "No tags"}</p>
                    </CardBody>
                </Card>
                <Card className="border border-zinc-200 bg-white lg:col-span-3 dark:border-zinc-800 dark:bg-zinc-950">
                    <CardBody>
                        <h2 className="font-medium">Storyboard</h2>
                        <pre className="mt-4 overflow-auto rounded-lg bg-zinc-50 p-4 text-xs dark:bg-zinc-900">
                            {video.storyboard
                                ? JSON.stringify(video.storyboard, null, 2)
                                : "No storyboard generated yet."}
                        </pre>
                    </CardBody>
                </Card>
            </div>
        </PageShell>
    );
}
