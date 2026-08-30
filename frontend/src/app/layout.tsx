import "@/styles/globals.css";
import type { Metadata } from "next";
import { AppProviders } from "@/providers/app-providers";

export const metadata: Metadata = {
    title: "Tafakkur Studio",
    description: "Storage workspace",
    icons: {
        icon: "/favicon.ico",
    },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" suppressHydrationWarning data-theme="dark">
            <body className="bg-background text-foreground">
                <AppProviders>{children}</AppProviders>
            </body>
        </html>
    );
}
