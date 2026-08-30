"use client";

import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";

export type AppModalProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    children: ReactNode;
    footer?: ReactNode;
};

export function AppModal({ open, onOpenChange, title, children, footer }: AppModalProps) {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(100%-2rem,32rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-zinc-200 bg-white p-5 shadow-xl outline-none dark:border-zinc-800 dark:bg-zinc-950">
                    <Dialog.Title className="text-lg font-semibold">{title}</Dialog.Title>
                    <div className="mt-4 space-y-4">{children}</div>
                    {footer ? <div className="mt-6 flex justify-end gap-2">{footer}</div> : null}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
