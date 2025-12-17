"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Calendar, Image as ImageIcon, Trash2 } from "lucide-react";


interface FeedbackItem {
    id: string;
    text: string;
    timestamp: string;
    images: (string | { name: string; data: string })[];
}

export default function AdminPage() {
    const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchFeedback();
    }, []);

    const fetchFeedback = async () => {
        try {
            const res = await fetch('/api/feedback');
            const data = await res.json();
            // Ensure images is always an array
            const cleanFeedback = data.feedback.map((f: any) => ({
                ...f,
                images: f.images || []
            }));
            setFeedbacks(cleanFeedback);
        } catch (error) {
            console.error("Failed to fetch feedback", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-dots-light dark:bg-dots-dark bg-fixed">
            <div className="fixed inset-0 bg-gradient-to-br from-white via-white to-blue-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 -z-20" />


            <main className="container mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
                        <p className="text-gray-500 dark:text-gray-400">View user feedback and reports</p>
                    </div>
                    <div className="bg-white dark:bg-slate-900 px-4 py-2 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
                        <span className="font-bold text-lg text-blue-600 dark:text-blue-400">{feedbacks.length}</span>
                        <span className="text-sm text-gray-500 ml-2">Total Feedbacks</span>
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>
                ) : feedbacks.length === 0 ? (
                    <div className="text-center py-20 bg-white/50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-800">
                        <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">No feedback yet</h3>
                        <p className="text-gray-500">Wait for users to submit some feedback.</p>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {feedbacks.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-800"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                            <span className="font-bold text-sm">#{feedbacks.length - index}</span>
                                        </div>
                                        <div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                                                <Calendar className="w-3 h-3" />
                                                {new Date(item.timestamp).toLocaleString()}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-gray-800 dark:text-gray-200 mb-4 whitespace-pre-wrap leading-relaxed">
                                    {item.text || <span className="italic text-gray-400">No text content</span>}
                                </p>

                                {item.images && item.images.length > 0 && (
                                    <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                                        {item.images.map((img, i) => {
                                            // Handle both string (legacy) and object formats
                                            if (typeof img === 'string') {
                                                return (
                                                    <div key={i} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-300">
                                                        <ImageIcon className="w-3 h-3" />
                                                        {img}
                                                    </div>
                                                );
                                            } else {
                                                return (
                                                    <div key={i} className="group relative">
                                                        <div className="w-32 h-32 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                                                            <img
                                                                src={img.data}
                                                                alt={img.name}
                                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                            />
                                                        </div>
                                                        <span className="text-[10px] text-gray-500 mt-1 block truncate w-32">{img.name}</span>
                                                    </div>
                                                );
                                            }
                                        })}
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
