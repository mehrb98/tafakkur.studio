"use client";

import { useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { Button, Card } from "@heroui/react";
import { PageShell } from "@/components/page-shell";
import { errorMessage } from "@/lib/api/errors";
import { useSocialAccounts } from "@/features/social/hooks";
import type { AnalyticsOverview } from "@/lib/api/analytics";
import {
    useAnalyticsOverview,
    useAnalyticsSnapshots,
    useSyncAnalytics,
} from "./hooks";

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

function metric(
    overview: AnalyticsOverview | undefined,
    key: keyof AnalyticsOverview,
): number {
    const value = overview?.[key];
    return typeof value === "number" ? value : 0;
}

export function AnalyticsPage() {
    const overview = useAnalyticsOverview();
    const snapshots = useAnalyticsSnapshots();
    const { data: accounts = [] } = useSocialAccounts();
    const sync = useSyncAnalytics();
    const [accountId, setAccountId] = useState("");

    const chartData = useMemo(
        () =>
            (snapshots.data ?? []).map((snapshot) => ({
                ...snapshot,
                date: new Date(snapshot.metric_date).toLocaleDateString(),
            })),
        [snapshots.data],
    );

    const stats: [string, string | number][] = [
        ["Views", metric(overview.data, "views")],
        ["Likes", metric(overview.data, "likes")],
        ["Engagement", `${metric(overview.data, "engagement_rate").toFixed(1)}%`],
        ["Comments", metric(overview.data, "comments_count")],
    ];

    return (
        <PageShell
            title="Analytics"
            description="Track reach and engagement across connected platforms."
            actions={
                <div className="flex gap-2">
                    <select
                        aria-label="Account to sync"
                        className="h-10 rounded-lg border border-zinc-200 bg-white px-3 text-sm dark:border-zinc-800 dark:bg-zinc-950"
                        value={accountId}
                        onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                            setAccountId(event.target.value)
                        }
                    >
                        <option value="">Select account</option>
                        {accounts.map((account) => (
                            <option key={String(account.id)} value={String(account.id)}>
                                {account.account_name} · {account.platform}
                            </option>
                        ))}
                    </select>
                    <Button
                        variant="primary"
                        isDisabled={!accountId}
                        isPending={sync.isPending}
                        onPress={() => sync.mutate(accountId)}
                    >
                        Sync analytics
                    </Button>
                </div>
            }
        >
            {overview.error ? (
                <p className="text-red-500">{errorMessage(overview.error)}</p>
            ) : (
                <>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {stats.map(([label, value]) => (
                            <Card
                                key={label}
                                className="border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                            >
                                <CardBody>
                                    <p className="text-sm text-zinc-500">{label}</p>
                                    <p className="mt-2 text-2xl font-semibold">{value}</p>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                    <div className="mt-6">
                        <ChartCard title="Views over time">
                            <ResponsiveContainer>
                                <AreaChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Area
                                        type="monotone"
                                        dataKey="views"
                                        stroke="#18181b"
                                        fill="#d4d4d8"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </ChartCard>
                    </div>
                </>
            )}
        </PageShell>
    );
}
