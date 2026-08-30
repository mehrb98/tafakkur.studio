"use client";

import { useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    Cell,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { Archive, Eye, FileUp, RotateCcw, Trash2 } from "lucide-react";
import {
    Button,
    Card,
    Checkbox,
    Chip,
    Input,
    Label,
    Table,
    TextField,
} from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageShell } from "@/components/page-shell";
import { AppModal } from "@/components/ui/app-modal";
import { SimplePagination } from "@/components/ui/simple-pagination";
import { formatBytes } from "@/lib/utils";
import { errorMessage } from "@/lib/api/errors";
import {
    LifecycleSettingsSchema,
    type LifecycleSettings,
    type StorageFile,
} from "@/lib/api/storage";
import {
    useBuckets,
    useCleanup,
    useFileAction,
    useFiles,
    useRecommendations,
    useSettings,
    useSignedUrl,
    useStorageOverview,
    useUpdateSettings,
    useUpload,
    useUsage,
} from "./hooks";

const palette = ["#18181b", "#52525b", "#a1a1aa", "#d4d4d8", "#71717a"];
const CardBody = Card.Content;

type ChartCardProps = {
    title: string;
    children: ReactNode;
};

function ChartCard({ title, children }: ChartCardProps) {
    return (
        <Card className="border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <Card.Header className="font-medium">{title}</Card.Header>
            <CardBody className="h-72">{children}</CardBody>
        </Card>
    );
}

type UploadModalProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

function UploadModal({ open, onOpenChange }: UploadModalProps) {
    const upload = useUpload();
    const [file, setFile] = useState<File | null>(null);
    const [type, setType] = useState("video");

    return (
        <AppModal
            open={open}
            onOpenChange={onOpenChange}
            title="Upload a file"
            footer={
                <>
                    <Button variant="ghost" onPress={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button
                        variant="primary"
                        isDisabled={!file}
                        isPending={upload.isPending}
                        onPress={() => {
                            if (!file) return;
                            const body = new FormData();
                            body.append("file", file);
                            body.append("type", type);
                            upload.mutate(body, { onSuccess: () => onOpenChange(false) });
                        }}
                    >
                        Upload
                    </Button>
                </>
            }
        >
            <input
                type="file"
                accept=".mp4,.webm,.png,.jpg,.jpeg,.mp3,.wav,.srt,.vtt"
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setFile(e.target.files?.[0] ?? null)
                }
            />
            <select
                className="h-10 rounded-lg border px-3 dark:bg-zinc-950"
                value={type}
                onChange={(e: ChangeEvent<HTMLSelectElement>) => setType(e.target.value)}
            >
                <option value="video">Video</option>
                <option value="image">Image</option>
                <option value="audio">Audio</option>
                <option value="subtitle">Subtitle</option>
                <option value="thumbnail">Thumbnail</option>
                <option value="temporary">Temporary</option>
            </select>
            {upload.error ? (
                <p className="text-sm text-red-500">{errorMessage(upload.error)}</p>
            ) : null}
        </AppModal>
    );
}

export function StorageOverview() {
    const { data, isPending, error } = useStorageOverview();

    if (isPending) {
        return (
            <PageShell title="Storage overview" description="A live view of your workspace.">
                <p>Loading storage metrics…</p>
            </PageShell>
        );
    }

    if (error || !data) {
        return (
            <PageShell title="Storage overview" description="A live view of your workspace.">
                <p className="text-red-500">{errorMessage(error)}</p>
            </PageShell>
        );
    }

    const metrics: [string, number][] = [
        ["Total capacity", data.total_capacity],
        ["Used storage", data.used],
        ["Available", data.available],
        ["Total files", data.total_files],
    ];

    return (
        <PageShell title="Storage overview" description="A live view of your workspace.">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {metrics.map(([label, value]) => (
                    <Card
                        key={label}
                        className="border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                    >
                        <CardBody>
                            <p className="text-sm text-zinc-500">{label}</p>
                            <p className="mt-2 text-2xl font-semibold">
                                {label === "Total files"
                                    ? value.toLocaleString()
                                    : formatBytes(value)}
                            </p>
                        </CardBody>
                    </Card>
                ))}
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <ChartCard title="Media distribution">
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={data.distribution ?? []}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={60}
                                outerRadius={95}
                                paddingAngle={3}
                            >
                                {(data.distribution ?? []).map((_, i) => (
                                    <Cell key={i} fill={palette[i % palette.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(v) => formatBytes(Number(v))} />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>
                <ChartCard title="Storage growth">
                    {data.growth?.length ? (
                        <ResponsiveContainer>
                            <AreaChart data={data.growth}>
                                <defs>
                                    <linearGradient id="growth" x1="0" x2="0" y1="0" y2="1">
                                        <stop stopColor="#27272a" stopOpacity=".3" />
                                        <stop offset="1" stopColor="#27272a" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="date" hide />
                                <YAxis hide />
                                <Tooltip formatter={(v) => formatBytes(Number(v))} />
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#27272a"
                                    fill="url(#growth)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="grid h-full place-items-center text-sm text-zinc-500">
                            Growth data will appear here.
                        </p>
                    )}
                </ChartCard>
            </div>
        </PageShell>
    );
}

export function StorageFiles() {
    const [q, setQ] = useState("");
    const [page, setPage] = useState(1);
    const [uploadOpen, setUploadOpen] = useState(false);
    const { data, isPending } = useFiles({ q, page, per_page: 20 });
    const action = useFileAction();
    const url = useSignedUrl();

    const openUrl = (file: StorageFile) =>
        url.mutate(String(file.id), {
            onSuccess: (result) =>
                window.open(result.url, "_blank", "noopener,noreferrer"),
        });

    return (
        <PageShell
            title="Files"
            description="Search, organize, and manage stored files."
            actions={
                <Button variant="primary" onPress={() => setUploadOpen(true)}>
                    <FileUp className="size-4" />
                    Upload file
                </Button>
            }
        >
            <Input
                className="mb-4 max-w-sm"
                placeholder="Search files…"
                value={q}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    setQ(e.target.value);
                    setPage(1);
                }}
            />
            <Table>
                <Table.ScrollContainer>
                    <Table.Content aria-label="Storage files">
                        <Table.Header>
                            <Table.Column isRowHeader>NAME</Table.Column>
                            <Table.Column>TYPE</Table.Column>
                            <Table.Column>SIZE</Table.Column>
                            <Table.Column>LOCATION</Table.Column>
                            <Table.Column>STATUS</Table.Column>
                            <Table.Column>CREATED</Table.Column>
                            <Table.Column>ACTIONS</Table.Column>
                        </Table.Header>
                        <Table.Body
                            items={data?.files ?? []}
                            renderEmptyState={() =>
                                isPending ? "Loading files…" : "No files found."
                            }
                        >
                            {(file) => (
                                <Table.Row id={String(file.id)}>
                                    <Table.Cell>{file.filename}</Table.Cell>
                                    <Table.Cell>{file.file_type}</Table.Cell>
                                    <Table.Cell>
                                        {formatBytes(file.size ?? file.size_bytes)}
                                    </Table.Cell>
                                    <Table.Cell>{file.bucket}</Table.Cell>
                                    <Table.Cell>
                                        <Chip size="sm">{file.status}</Chip>
                                    </Table.Cell>
                                    <Table.Cell>
                                        {new Date(file.created_at).toLocaleDateString()}
                                    </Table.Cell>
                                    <Table.Cell>
                                        <div className="flex gap-1">
                                            <Button
                                                isIconOnly
                                                size="sm"
                                                variant="ghost"
                                                aria-label="Preview"
                                                onPress={() => openUrl(file)}
                                            >
                                                <Eye className="size-4" />
                                            </Button>
                                            <Button
                                                isIconOnly
                                                size="sm"
                                                variant="ghost"
                                                aria-label="Archive"
                                                onPress={() =>
                                                    action.mutate({
                                                        id: String(file.id),
                                                        action:
                                                            file.status === "archived"
                                                                ? "restore"
                                                                : "archive",
                                                    })
                                                }
                                            >
                                                {file.status === "archived" ? (
                                                    <RotateCcw className="size-4" />
                                                ) : (
                                                    <Archive className="size-4" />
                                                )}
                                            </Button>
                                            <Button
                                                isIconOnly
                                                size="sm"
                                                variant="danger-soft"
                                                aria-label="Delete"
                                                onPress={() =>
                                                    action.mutate({
                                                        id: String(file.id),
                                                        action: "delete",
                                                    })
                                                }
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </div>
                                    </Table.Cell>
                                </Table.Row>
                            )}
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
            {data?.meta ? (
                <SimplePagination
                    page={page}
                    totalPages={data.meta.total_pages}
                    onPageChange={setPage}
                />
            ) : null}
            <UploadModal open={uploadOpen} onOpenChange={setUploadOpen} />
        </PageShell>
    );
}

export function StorageBuckets() {
    const { data, isPending, error } = useBuckets();

    return (
        <PageShell title="Buckets" description="Storage locations and their current usage.">
            {isPending ? (
                <p>Loading buckets…</p>
            ) : error ? (
                <p className="text-red-500">{errorMessage(error)}</p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {data?.map((bucket) => (
                        <Card
                            key={String(bucket.id)}
                            className="border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                        >
                            <CardBody>
                                <p className="font-semibold">{bucket.name}</p>
                                <div className="mt-5 flex justify-between text-sm text-zinc-500">
                                    <span>{bucket.file_count.toLocaleString()} files</span>
                                    <span>{formatBytes(bucket.size)}</span>
                                </div>
                            </CardBody>
                        </Card>
                    ))}
                </div>
            )}
        </PageShell>
    );
}

export function StorageAnalytics() {
    const overview = useStorageOverview();
    const usage = useUsage();
    const growth = usage.data?.growth ?? overview.data?.growth ?? [];
    const files = usage.data?.files_per_day ?? [];
    const distribution = usage.data?.distribution ?? overview.data?.distribution ?? [];

    return (
        <PageShell
            title="Storage analytics"
            description="Track storage trends and media activity."
        >
            <div className="grid gap-6 xl:grid-cols-2">
                <ChartCard title="Storage growth">
                    <ResponsiveContainer>
                        <AreaChart data={growth}>
                            <XAxis dataKey="date" />
                            <YAxis tickFormatter={formatBytes} />
                            <Tooltip formatter={(v) => formatBytes(Number(v))} />
                            <Area type="monotone" dataKey="value" stroke="#18181b" fill="#d4d4d8" />
                        </AreaChart>
                    </ResponsiveContainer>
                </ChartCard>
                <ChartCard title="Files added per day">
                    <ResponsiveContainer>
                        <BarChart data={files}>
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="value" fill="#3f3f46" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
                <ChartCard title="Media distribution">
                    <ResponsiveContainer>
                        <BarChart data={distribution} layout="vertical">
                            <XAxis type="number" tickFormatter={formatBytes} />
                            <YAxis type="category" dataKey="name" width={90} />
                            <Tooltip formatter={(v) => formatBytes(Number(v))} />
                            <Bar dataKey="value" fill="#52525b" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>
        </PageShell>
    );
}

export function StorageCleanup() {
    const { data, isPending } = useRecommendations();
    const [selected, setSelected] = useState<string[]>([]);
    const [confirm, setConfirm] = useState(false);
    const cleanup = useCleanup();
    const files = useMemo(() => data?.flatMap((group) => group.files) ?? [], [data]);
    const total = files
        .filter((f) => selected.includes(String(f.id)))
        .reduce((sum, f) => sum + (f.size ?? f.size_bytes), 0);

    const toggle = (id: string) =>
        setSelected((s) => (s.includes(id) ? s.filter((item) => item !== id) : [...s, id]));

    return (
        <PageShell
            title="Cleanup recommendations"
            description="Free space by removing or archiving files that no longer need immediate storage."
        >
            {isPending ? (
                <p>Reviewing storage…</p>
            ) : (
                <>
                    {data?.map((group) => (
                        <Card
                            key={String(group.id ?? group.category)}
                            className="mb-4 border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                        >
                            <Card.Header className="flex justify-between">
                                <span className="capitalize">
                                    {group.category.replaceAll("_", " ")}
                                </span>
                                <span className="text-sm font-normal text-zinc-500">
                                    {formatBytes(group.reclaimable_bytes)} reclaimable
                                </span>
                            </Card.Header>
                            <CardBody className="pt-0">
                                {group.files.map((file) => (
                                    <label
                                        className="flex cursor-pointer items-center gap-3 border-t border-zinc-100 py-3 text-sm dark:border-zinc-900"
                                        key={String(file.id)}
                                    >
                                        <Checkbox
                                            isSelected={selected.includes(String(file.id))}
                                            onChange={() => toggle(String(file.id))}
                                        />
                                        <span className="flex-1 font-medium">{file.filename}</span>
                                        <span className="text-zinc-500">
                                            {formatBytes(file.size ?? file.size_bytes)}
                                        </span>
                                    </label>
                                ))}
                            </CardBody>
                        </Card>
                    ))}
                    {files.length === 0 ? (
                        <p className="text-sm text-zinc-500">
                            No cleanup recommendations right now.
                        </p>
                    ) : null}
                    <div className="sticky bottom-4 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
                        <span className="text-sm">
                            {selected.length} files selected ·{" "}
                            <strong>{formatBytes(total)}</strong> reclaimable
                        </span>
                        <Button
                            variant="danger"
                            isDisabled={!selected.length}
                            onPress={() => setConfirm(true)}
                        >
                            Review cleanup
                        </Button>
                    </div>
                    <AppModal
                        open={confirm}
                        onOpenChange={setConfirm}
                        title="Execute cleanup?"
                        footer={
                            <>
                                <Button variant="ghost" onPress={() => setConfirm(false)}>
                                    Cancel
                                </Button>
                                <Button
                                    variant="secondary"
                                    onPress={() =>
                                        cleanup.mutate(
                                            { ids: selected, action: "archive" },
                                            {
                                                onSuccess: () => {
                                                    setSelected([]);
                                                    setConfirm(false);
                                                },
                                            },
                                        )
                                    }
                                >
                                    Archive
                                </Button>
                                <Button
                                    variant="danger"
                                    isPending={cleanup.isPending}
                                    onPress={() =>
                                        cleanup.mutate(
                                            { ids: selected, action: "delete" },
                                            {
                                                onSuccess: () => {
                                                    setSelected([]);
                                                    setConfirm(false);
                                                },
                                            },
                                        )
                                    }
                                >
                                    Delete
                                </Button>
                            </>
                        }
                    >
                        This will process {selected.length} selected files. Choose whether to
                        archive or permanently delete them.
                    </AppModal>
                </>
            )}
        </PageShell>
    );
}

export function StorageSettings() {
    const { data, isPending } = useSettings();
    const update = useUpdateSettings();
    const form = useForm<LifecycleSettings>({
        resolver: zodResolver(LifecycleSettingsSchema),
        values: data,
    });

    if (isPending) {
        return (
            <PageShell
                title="Lifecycle settings"
                description="Control how long files remain in each lifecycle stage."
            >
                <p>Loading settings…</p>
            </PageShell>
        );
    }

    return (
        <PageShell
            title="Lifecycle settings"
            description="Control how long files remain in each lifecycle stage."
        >
            <Card className="max-w-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
                <CardBody>
                    <form
                        className="space-y-5"
                        onSubmit={form.handleSubmit((values) => update.mutate(values))}
                    >
                        <TextField name="temporary_retention_days" type="number">
                            <Label>Temporary file retention (days)</Label>
                            <Input
                                type="number"
                                {...form.register("temporary_retention_days")}
                            />
                        </TextField>
                        <TextField name="failed_retention_days" type="number">
                            <Label>Failed upload retention (days)</Label>
                            <Input type="number" {...form.register("failed_retention_days")} />
                        </TextField>
                        <TextField name="unused_archive_days" type="number">
                            <Label>Unused archive retention (days)</Label>
                            <Input type="number" {...form.register("unused_archive_days")} />
                        </TextField>
                        <Checkbox
                            isSelected={form.watch("auto_apply")}
                            onChange={(checked) =>
                                form.setValue("auto_apply", Boolean(checked), {
                                    shouldDirty: true,
                                })
                            }
                        >
                            Automatically apply lifecycle rules
                        </Checkbox>
                        <div className="flex items-center gap-3">
                            <Button type="submit" variant="primary" isPending={update.isPending}>
                                Save changes
                            </Button>
                            {update.isSuccess ? (
                                <span className="text-sm text-green-600">Settings saved</span>
                            ) : null}
                            {update.error ? (
                                <span className="text-sm text-red-500">
                                    {errorMessage(update.error)}
                                </span>
                            ) : null}
                        </div>
                    </form>
                </CardBody>
            </Card>
        </PageShell>
    );
}
