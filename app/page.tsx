"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, Zap, IndianRupee, DollarSign, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSettings } from "@/contexts/SettingsContext";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

const CURRENCY_ICONS: Record<string, any> = {
    INR: IndianRupee,
    USD: DollarSign,
};

export default function DashboardPage() {
    const { currency, darkMode } = useSettings();
    const { isAuthenticated, isLoading, user } = useAuth();
    const router = useRouter();
    const CurrencyIcon = CURRENCY_ICONS[currency] || IndianRupee;

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push("/login"); // Redirect to login if not authenticated
        }
    }, [isLoading, isAuthenticated, router]);

    if (isLoading || !isAuthenticated) {
        return null; // Don't render dashboard bits while redirecting
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
            {/* Animated background gradients */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob dark:opacity-10 dark:bg-blue-900"></div>
                <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 dark:opacity-10 dark:bg-purple-900"></div>
                <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-violet-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 dark:opacity-10 dark:bg-violet-900"></div>
            </div>

            <div className="max-w-6xl w-full space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center space-y-6"
                >
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight">
                        <span style={{ color: darkMode ? '#ffffff' : '#000000' }}>
                            Build Smarter with
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-blue-700 via-violet-700 to-purple-700 bg-clip-text text-transparent">
                            Component Sense
                        </span>
                    </h1>

                    <p style={{ color: darkMode ? '#e2e8f0' : '#000000' }} className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
                        Get component recommendations that suit your budget and support you in creating precise and reliable electronic projects.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    <FeatureCard
                        icon={Cpu}
                        title="Smart Detection"
                        description="AI automatically identifies required components from your project description with high accuracy."
                        gradient="from-blue-500 to-cyan-500"
                        delay={0.4}
                        darkMode={darkMode}
                    />
                    <FeatureCard
                        icon={Zap}
                        title="Quality Tiers"
                        description="Choose between Budget, Standard, and Premium quality options for every component."
                        gradient="from-violet-500 to-purple-500"
                        delay={0.5}
                        darkMode={darkMode}
                    />
                    <FeatureCard
                        icon={CurrencyIcon}
                        title="Cost Estimation"
                        description={`Get accurate project cost estimates in ${currency} before purchasing any parts.`}
                        gradient="from-emerald-500 to-teal-500"
                        delay={0.6}
                        darkMode={darkMode}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="flex justify-center pt-4"
                >
                    <Link href="/project/new">
                        <button
                            className="group relative overflow-hidden h-14 px-10 rounded-xl font-semibold text-lg flex items-center gap-3 shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border-2 border-transparent"
                            style={{
                                backgroundColor: darkMode ? '#ffffff' : '#000000',
                                color: darkMode ? '#000000' : '#ffffff'
                            }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-violet-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <span className="relative z-10">Start New Project</span>
                            <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                </motion.div>
            </div>
        </div >
    );
}

function FeatureCard({ icon: Icon, title, description, gradient, delay, darkMode }: {
    icon: any,
    title: string,
    description: string,
    gradient: string,
    delay: number,
    darkMode: boolean
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group relative"
        >
            {/* Glow effect */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300`}></div>

            {/* Card content */}
            <div
                className="relative p-6 border border-gray-200 rounded-2xl hover:shadow-xl transition-all duration-300 h-full"
                style={{
                    backgroundColor: darkMode ? 'rgba(30, 41, 59, 0.6)' : '#000000',
                    borderColor: darkMode ? '#334155' : '#1f2937'
                }}
            >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} mb-4 shadow-md group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}>
                    <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                </div>

                <h3
                    className="font-bold text-lg mb-2 transition-colors group-hover:text-primary-400"
                    style={{ color: '#ffffff' }}
                >
                    {title}
                </h3>

                <p
                    className="text-sm leading-relaxed font-medium"
                    style={{ color: darkMode ? '#cbd5e1' : '#d1d5db' }}
                >
                    {description}
                </p>
            </div>
        </motion.div>
    );
}

