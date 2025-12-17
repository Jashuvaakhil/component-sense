import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { SettingsProvider } from "@/contexts/SettingsContext";
import { AuthProvider } from "@/contexts/AuthContext";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Component Sense",
    description: "Intelligent Component Selection for Electronics Projects",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${outfit.className} min-h-screen antialiased`}>
                <SettingsProvider>
                    <AuthProvider>
                        <Header />
                        <main className="flex-1">
                            {children}
                        </main>
                    </AuthProvider>
                </SettingsProvider>
            </body>
        </html>
    );
}
