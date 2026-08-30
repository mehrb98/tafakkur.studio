import { AppSidebar } from "@/layout/sidebar/AppSidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardGuard } from "@/features/auth/DashboardGuard";
export default function DashboardLayout({ children }: { children: React.ReactNode }) { return <DashboardGuard><SidebarProvider><AppSidebar /><SidebarInset><header className="sticky top-0 z-20 flex h-16 items-center border-b border-zinc-200 bg-zinc-50/80 px-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80"><SidebarTrigger /></header>{children}</SidebarInset></SidebarProvider></DashboardGuard>; }
