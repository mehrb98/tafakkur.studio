"use client";

import type { ComponentType, SVGProps } from "react";
import {
    BarChart3,
    Clapperboard,
    FileText,
    FolderArchive,
    HardDrive,
    LogOut,
    MessageSquare,
    Radio,
    Send,
    Settings,
    Share2,
    Sparkles,
    Trash2,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useMe, useLogout } from "@/features/auth/hooks";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuText,
} from "@/components/ui/sidebar";

type NavIcon = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;

type NavLink = {
    label: string;
    href: string;
    icon: NavIcon;
};

const storageLinks: NavLink[] = [
    { label: "Overview", href: "/storage", icon: HardDrive },
    { label: "Files", href: "/storage/files", icon: FileText },
    { label: "Buckets", href: "/storage/buckets", icon: FolderArchive },
    { label: "Analytics", href: "/storage/analytics", icon: BarChart3 },
    { label: "Cleanup", href: "/storage/cleanup", icon: Trash2 },
    { label: "Settings", href: "/storage/settings", icon: Settings },
];

const platformGroups: { label: string; links: NavLink[] }[] = [
    {
        label: "Create",
        links: [{ label: "Generate / Videos", href: "/videos", icon: Clapperboard }],
    },
    {
        label: "Distribution",
        links: [
            { label: "Social / publications", href: "/publications", icon: Send },
            { label: "Social accounts", href: "/social", icon: Share2 },
        ],
    },
    {
        label: "Insights",
        links: [
            { label: "Analytics", href: "/analytics", icon: Radio },
            { label: "Comments", href: "/comments", icon: MessageSquare },
        ],
    },
];

export function AppSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { data: user } = useMe();
    const logout = useLogout();

    const navGroup = (label: string, links: NavLink[]) => (
        <SidebarGroup key={label}>
            <SidebarGroupLabel>{label}</SidebarGroupLabel>
            <SidebarMenu>
                {links.map(({ label: linkLabel, href, icon: Icon }) => (
                    <SidebarMenuItem key={href}>
                        <SidebarMenuButton
                            href={href}
                            isActive={
                                pathname === href ||
                                (href !== "/storage" && pathname.startsWith(`${href}/`))
                            }
                        >
                            <Icon className="size-4 shrink-0" />
                            <SidebarMenuText>{linkLabel}</SidebarMenuText>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
    );

    return (
        <Sidebar>
            <div className="flex h-full flex-col">
                <SidebarHeader>
                    <div className="flex items-center gap-2 overflow-hidden">
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
                            <Sparkles className="size-4" />
                        </span>
                        <span className="whitespace-nowrap font-semibold">Tafakkur Studio</span>
                    </div>
                </SidebarHeader>
                <SidebarContent>
                    {navGroup("Create", platformGroups[0]!.links)}
                    {navGroup("Storage", storageLinks)}
                    {platformGroups.slice(1).map((group) => navGroup(group.label, group.links))}
                </SidebarContent>
                <SidebarFooter>
                    <DropdownMenu.Root>
                        <DropdownMenu.Trigger asChild>
                            <button
                                type="button"
                                className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-900"
                            >
                                <span className="grid size-8 place-items-center rounded-full bg-zinc-200 text-xs font-semibold dark:bg-zinc-800">
                                    {user?.name?.slice(0, 1).toUpperCase() ?? "U"}
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-medium">
                                        {user?.name ?? "Account"}
                                    </span>
                                    <span className="block truncate text-xs text-zinc-500">
                                        {user?.email}
                                    </span>
                                </span>
                            </button>
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Portal>
                            <DropdownMenu.Content
                                side="top"
                                className="z-50 mb-2 w-52 rounded-lg border border-zinc-200 bg-white p-1 shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
                            >
                                <DropdownMenu.Item
                                    className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-sm outline-none hover:bg-zinc-100 dark:hover:bg-zinc-900"
                                    onSelect={() =>
                                        logout.mutate(undefined, {
                                            onSuccess: () => router.replace("/login"),
                                        })
                                    }
                                >
                                    <LogOut className="size-4" />
                                    Sign out
                                </DropdownMenu.Item>
                            </DropdownMenu.Content>
                        </DropdownMenu.Portal>
                    </DropdownMenu.Root>
                </SidebarFooter>
            </div>
        </Sidebar>
    );
}
