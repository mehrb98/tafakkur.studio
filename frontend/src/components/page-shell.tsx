import type { ReactNode } from "react";

export type PageShellProps = {
    title: string;
    description: string;
    actions?: ReactNode;
    children: ReactNode;
};

export function PageShell({ title, description, actions, children }: PageShellProps) {
    return (
        <section className="mx-auto max-w-7xl p-5 md:p-8">
            <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold">{title}</h1>
                    <p className="mt-1 text-sm text-zinc-500">{description}</p>
                </div>
                {actions}
            </div>
            {children}
        </section>
    );
}
