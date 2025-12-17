"use client";

import { motion } from "framer-motion";
import { Settings, Moon, Sun, Globe, Zap } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";

export default function SettingsPage() {
    const { darkMode, setDarkMode, autoSave, setAutoSave, currency, setCurrency } = useSettings();

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center shadow-lg">
                            <Settings className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
                    </div>

                    <div className="space-y-6">
                        {/* Appearance Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white/60 backdrop-blur-md border border-gray-100 rounded-2xl p-6 dark:bg-gray-800/60 dark:border-gray-700"
                        >
                            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2 dark:text-white">
                                <Sun className="w-5 h-5 text-amber-500" />
                                Appearance
                            </h2>

                            <div className="space-y-4">
                                <SettingToggle
                                    icon={darkMode ? Moon : Sun}
                                    label="Dark Mode"
                                    description="Switch between light and dark theme"
                                    checked={darkMode}
                                    onChange={setDarkMode}
                                    iconColor={darkMode ? "text-indigo-500" : "text-amber-500"}
                                />
                            </div>
                        </motion.div>

                        {/* Preferences Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white/60 backdrop-blur-md border border-gray-100 rounded-2xl p-6 dark:bg-gray-800/60 dark:border-gray-700"
                        >
                            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2 dark:text-white">
                                <Zap className="w-5 h-5 text-violet-500" />
                                Preferences
                            </h2>

                            <div className="space-y-4">
                                <SettingToggle
                                    icon={Zap}
                                    label="Auto-save Projects"
                                    description="Automatically save your work as you go"
                                    checked={autoSave}
                                    onChange={setAutoSave}
                                    iconColor="text-emerald-500"
                                />
                            </div>
                        </motion.div>

                        {/* Regional Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white/60 backdrop-blur-md border border-gray-100 rounded-2xl p-6 dark:bg-gray-800/60 dark:border-gray-700"
                        >
                            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2 dark:text-white">
                                <Globe className="w-5 h-5 text-cyan-500" />
                                Regional
                            </h2>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                                            <Globe className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">Currency</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Default currency for pricing</p>
                                        </div>
                                    </div>
                                    <select
                                        value={currency}
                                        onChange={(e) => setCurrency(e.target.value)}
                                        className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                                    >
                                        <option value="INR">₹ INR</option>
                                        <option value="USD">$ USD</option>
                                    </select>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

function SettingToggle({
    icon: Icon,
    label,
    description,
    checked,
    onChange,
    iconColor
}: {
    icon: any,
    label: string,
    description: string,
    checked: boolean,
    onChange: (value: boolean) => void,
    iconColor: string
}) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${iconColor === 'text-amber-500' ? 'from-amber-500 to-orange-500' : iconColor === 'text-indigo-500' ? 'from-indigo-500 to-purple-500' : iconColor === 'text-blue-500' ? 'from-blue-500 to-cyan-500' : 'from-emerald-500 to-teal-500'} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                    <p className="font-medium text-gray-900 dark:text-white">{label}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
                </div>
            </div>
            <button
                onClick={() => onChange(!checked)}
                className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${checked ? 'bg-gradient-to-r from-blue-600 to-violet-600' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
            >
                <motion.div
                    className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md"
                    animate={{ x: checked ? 24 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
            </button>
        </div>
    );
}
