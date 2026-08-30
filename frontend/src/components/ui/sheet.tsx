import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export function SheetContent({ className, children, ...props }: React.ComponentProps<typeof Dialog.Content>) {
  return <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" /><Dialog.Content className={cn("fixed inset-y-0 left-0 z-50 w-[--sidebar-width] bg-white p-4 shadow-xl dark:bg-zinc-950", className)} {...props}>{children}<Dialog.Close className="absolute right-3 top-3"><X className="size-4" /></Dialog.Close></Dialog.Content></Dialog.Portal>;
}
