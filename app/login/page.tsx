"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { User, ShieldCheck, ArrowRight, Loader2, Cpu, Lock, AtSign, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();

    const [role, setRole] = useState<"user" | "admin">("user");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            // Artificial delay for premium feel
            await new Promise(resolve => setTimeout(resolve, 800));

            const success = await login(name || "Guest", role, password);

            if (success) {
                if (role === "admin") {
                    router.push("/admin");
                } else {
                    router.push("/");
                }
            } else {
                setError(role === 'admin' ? "Invalid Admin Key" : "Incorrect password");
            }
        } catch (err) {
            setError("Authentication failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-slate-950">
            {/* Left Side: Visuals (Desktop Only) */}
            <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-slate-900 items-center justify-center">
                <div className="absolute inset-0">
                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-blue-600/20 to-violet-600/20 z-10" />
                    <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-blue-500/30 rounded-full blur-[120px] animate-pulse" />
                    <div className="absolute -bottom-1/4 -left-1/4 w-[800px] h-[800px] bg-purple-500/30 rounded-full blur-[120px] animate-pulse delay-1000" />
                </div>

                <div className="relative z-20 text-center px-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mb-8 flex justify-center"
                    >
                        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-violet-500 rounded-3xl flex items-center justify-center shadow-2xl">
                            <Cpu className="w-12 h-12 text-white" />
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-6"
                    >
                        Component Sense
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl text-blue-100 leading-relaxed max-w-lg mx-auto"
                    >
                        The intelligent way to discover, price, and organize electronic components for your next big project.
                    </motion.p>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white dark:bg-slate-950 relative overflow-hidden">
                {/* Mobile Background Elements */}
                <div className="lg:hidden absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute -top-1/4 -right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-md space-y-8 relative z-10"
                >
                    <div className="text-center lg:text-left">
                        <div className="lg:hidden w-16 h-16 bg-gradient-to-br from-blue-600 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-6">
                            <Cpu className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome back</h2>
                        <p className="mt-2 text-slate-500 dark:text-slate-400">Please enter your details to sign in.</p>
                    </div>

                    {/* Role Selector */}
                    <div className="bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl flex relative">
                        <motion.div
                            className="absolute inset-y-1.5 w-[calc(50%-6px)] bg-white dark:bg-slate-800 rounded-lg shadow-sm"
                            animate={{
                                x: role === "user" ? 0 : "100%",
                                left: role === "user" ? 6 : 6
                            }}
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                        <button
                            onClick={() => { setRole("user"); setError(""); }}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg relative z-10 text-sm font-semibold transition-colors ${role === "user" ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}
                        >
                            <User className="w-4 h-4" />
                            User
                        </button>
                        <button
                            onClick={() => { setRole("admin"); setError(""); }}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg relative z-10 text-sm font-semibold transition-colors ${role === "admin" ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}
                        >
                            <ShieldCheck className="w-4 h-4" />
                            Admin
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={role}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-4"
                            >
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">
                                        {role === 'user' ? 'Username' : 'Admin ID'}
                                    </label>
                                    <div className="relative group">
                                        <AtSign className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                        <input
                                            type="text"
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all dark:text-white font-medium"
                                            placeholder={role === 'user' ? "Enter your username" : "admin"}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">
                                        {role === 'user' ? 'Password' : 'Secret Key'}
                                    </label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full pl-12 pr-12 py-3.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all dark:text-white font-medium"
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                    {role === 'user' && (
                                        <p className="text-xs text-slate-400 ml-1">
                                            First time? We'll create an account for you automatically.
                                        </p>
                                    )}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 text-sm font-medium text-center"
                                >
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white rounded-xl font-bold shadow-lg hover:shadow-blue-500/25 transition-all outline-none focus:ring-2 focus:ring-blue-500/40 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                        >
                            {isLoading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    Sign in
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                        Protected by Component Sense Security
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
