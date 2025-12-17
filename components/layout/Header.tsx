"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cpu, Plus, Settings, History, Home, MessageSquarePlus, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import { FeedbackModal } from "../feedback/FeedbackModal";
import { useAuth } from "@/contexts/AuthContext";

export function Header() {
    const pathname = usePathname();
    const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
    const { user, logout, isAuthenticated } = useAuth();

    // Hide header on login page
    if (pathname?.startsWith("/login")) return null;

    const routes = [
        {
            label: "Home",
            icon: Home,
            href: "/",
        },
        {
            label: "History",
            icon: History,
            href: "/history",
        },
        {
            label: "Settings",
            icon: Settings,
            href: "/settings",
        },
    ];

    // Conditionally add Admin route
    if (user?.role === "admin") {
        routes.push({
            label: "Admin",
            icon: MessageSquarePlus,
            href: "/admin",
        });
    }

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:bg-slate-950/80 dark:border-slate-800 shadow-sm transition-all duration-300">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative w-8 h-8 grid place-items-center bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300">
                            <Cpu className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-xl bg-gradient-to-r from-slate-900 via-blue-800 to-slate-900 bg-clip-text text-transparent dark:from-white dark:via-blue-200 dark:to-white flex items-center">
                            Component Sense
                        </span>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-1">
                        {routes.map((route) => {
                            const isActive = pathname === route.href;
                            return (
                                <Link
                                    key={route.href}
                                    href={route.href}
                                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive
                                        ? "text-blue-600 dark:text-blue-400"
                                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800/50"
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="header-nav-indicator"
                                            className="absolute inset-0 bg-blue-50 rounded-full -z-10 dark:bg-blue-900/20"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <div className="flex items-center gap-2">
                                        <route.icon className="w-4 h-4" />
                                        {route.label}
                                    </div>
                                </Link>
                            );
                        })}

                        {/* Feedback Button */}
                        <button
                            onClick={() => setIsFeedbackOpen(true)}
                            className="relative px-4 py-2 rounded-full text-sm font-medium transition-colors text-gray-600 hover:text-gray-900 hover:bg-gray-100/50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800/50"
                        >
                            <div className="flex items-center gap-2">
                                <MessageSquarePlus className="w-4 h-4" />
                                Feedback
                            </div>
                        </button>
                    </nav>

                    {/* Right Actions: User Profile / New Project / Logout */}
                    <div className="flex items-center gap-4">
                        {isAuthenticated && (
                            <div className="hidden lg:flex items-center gap-3 mr-2">
                                <div className="text-right hidden xl:block">
                                    <div className="text-sm font-bold text-gray-900 dark:text-white">
                                        {user?.name || "User"}
                                    </div>
                                    <div className="text-xs text-blue-600 dark:text-blue-400 font-medium uppercase tracking-wider">
                                        {user?.role || "GUEST"}
                                    </div>
                                </div>
                                <button
                                    onClick={logout}
                                    title="Logout"
                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors bg-gray-100 dark:bg-gray-800 rounded-full"
                                >
                                    <LogOut className="w-4 h-4" />
                                </button>
                            </div>
                        )}

                        <Link href="/project/new">
                            <button className="group relative overflow-hidden bg-gray-900 text-white px-5 py-2.5 rounded-full font-medium text-sm flex items-center gap-2 shadow-lg shadow-gray-900/20 hover:shadow-gray-900/30 transition-all duration-300 hover:scale-105 active:scale-95 dark:bg-white dark:text-gray-900 dark:shadow-white/10">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <Plus className="w-4 h-4 relative z-10" />
                                <span className="relative z-10">New Project</span>
                            </button>
                        </Link>
                    </div>
                </div>
            </header>

            <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
        </>
    );
}
