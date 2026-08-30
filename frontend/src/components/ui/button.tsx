import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export function Button({ className, variant = "default", size = "default", asChild, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "outline" | "ghost" | "destructive"; size?: "default" | "sm" | "icon"; asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn("inline-flex items-center justify-center rounded-lg font-medium transition-colors disabled:pointer-events-none disabled:opacity-50", size === "default" && "h-10 px-4 text-sm", size === "sm" && "h-8 px-3 text-xs", size === "icon" && "size-9", variant === "default" && "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900", variant === "outline" && "border border-zinc-200 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800", variant === "ghost" && "hover:bg-zinc-100 dark:hover:bg-zinc-800", variant === "destructive" && "bg-red-600 text-white hover:bg-red-700", className)} {...props} />;
}
