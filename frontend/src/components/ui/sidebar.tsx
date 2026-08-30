"use client";
import * as React from "react";
import { PanelLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

type SidebarContextValue = { open: boolean; setOpen: (open: boolean) => void };
const SidebarContext = React.createContext<SidebarContextValue | null>(null);
export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(true);
  return <SidebarContext.Provider value={{ open, setOpen }}><div style={{ "--sidebar-width": "17rem", "--sidebar-width-icon": "4rem" } as React.CSSProperties} className="min-h-screen bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">{children}</div></SidebarContext.Provider>;
}
function useSidebar() { const context = React.useContext(SidebarContext); if (!context) throw new Error("Sidebar must be inside SidebarProvider"); return context; }
export function Sidebar({ children }: { children: React.ReactNode }) { const { open } = useSidebar(); return <aside className={cn("fixed inset-y-0 left-0 z-30 hidden border-r border-zinc-200 bg-white transition-all duration-200 dark:border-zinc-800 dark:bg-zinc-950 md:block", open ? "w-[--sidebar-width]" : "w-[--sidebar-width-icon]")}>{children}</aside>; }
export function SidebarTrigger() { const { open, setOpen } = useSidebar(); return <Button variant="ghost" size="icon" aria-label="Toggle sidebar" onClick={() => setOpen(!open)}><PanelLeft className="size-5" /></Button>; }
export function SidebarInset({ children }: { children: React.ReactNode }) { const { open } = useSidebar(); return <main className={cn("min-h-screen transition-[margin] duration-200", open ? "md:ml-[--sidebar-width]" : "md:ml-[--sidebar-width-icon]")}>{children}</main>; }
export function SidebarHeader({ children }: { children: React.ReactNode }) { return <div className="flex h-16 items-center px-4">{children}</div>; }
export function SidebarContent({ children }: { children: React.ReactNode }) { return <div className="flex-1 overflow-auto px-3">{children}</div>; }
export function SidebarFooter({ children }: { children: React.ReactNode }) { return <div className="mt-auto p-3">{children}</div>; }
export function SidebarGroup({ children }: { children: React.ReactNode }) { return <section className="mb-5">{children}</section>; }
export function SidebarGroupLabel({ children }: { children: React.ReactNode }) { const { open } = useSidebar(); return <p className={cn("mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500", !open && "sr-only")}>{children}</p>; }
export function SidebarMenu({ children }: { children: React.ReactNode }) { return <ul className="space-y-1">{children}</ul>; }
export function SidebarMenuItem({ children }: { children: React.ReactNode }) { return <li>{children}</li>; }
export function SidebarMenuButton({ children, isActive, className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { isActive?: boolean }) { const { open } = useSidebar(); return <a className={cn("flex h-10 items-center gap-3 rounded-lg px-3 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900", isActive && "bg-zinc-100 font-medium text-zinc-950 dark:bg-zinc-900 dark:text-zinc-50", !open && "justify-center px-0", className)} {...props}>{children}</a>; }
export function SidebarMenuText({ children }: { children: React.ReactNode }) { const { open } = useSidebar(); return <span className={cn(!open && "sr-only")}>{children}</span>; }
