"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, Image as ImageIcon, Send, Loader2, CheckCircle2 } from "lucide-react";

interface FeedbackModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function FeedbackModal({ isOpen, onClose }: FeedbackModalProps) {
    const [text, setText] = useState("");
    const [images, setImages] = useState<File[]>([]);
    const [headerImage, setHeaderImage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const newFiles = Array.from(e.target.files);
            setImages((prev) => [...prev, ...newFiles]);

            // Create preview for the first image
            const reader = new FileReader();
            reader.onload = (event) => {
                setHeaderImage(event.target?.result as string);
            };
            reader.readAsDataURL(newFiles[0]);
        }
    };

    const removeImage = (index: number) => {
        setImages((prev) => prev.filter((_, i) => i !== index));
        if (images.length === 1) setHeaderImage(null);
    };

    const handleSubmit = async () => {
        if (!text.trim() && images.length === 0) return;

        setIsSubmitting(true);

        try {
            // Helper to convert file to base64
            const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => resolve(reader.result as string);
                reader.onerror = error => reject(error);
            });

            // Convert all images
            const imagePromises = images.map(async (file) => {
                const base64 = await toBase64(file);
                return {
                    name: file.name,
                    data: base64
                };
            });

            const uploadedImages = await Promise.all(imagePromises);

            const response = await fetch('/api/feedback', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    text: text,
                    images: uploadedImages
                }),
            });

            if (!response.ok) throw new Error("Failed to submit");

            console.log("Feedback Submitted Successfully");
            setIsSuccess(true);

            setTimeout(() => {
                setIsSuccess(false);
                setText("");
                setImages([]);
                setHeaderImage(null);
                onClose();
            }, 2000);
        } catch (error) {
            console.error("Error submitting feedback:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto border border-gray-200 dark:border-gray-800"
                        >
                            {isSuccess ? (
                                <div className="p-12 flex flex-col items-center justify-center text-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4"
                                    >
                                        <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                                    </motion.div>
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Thank You!</h3>
                                    <p className="text-gray-500 dark:text-gray-400">Your feedback helps us improve.</p>
                                </div>
                            ) : (
                                <>
                                    {/* Header */}
                                    <div className="relative h-32 bg-gradient-to-r from-blue-600 to-violet-600 flex items-center justify-center overflow-hidden">
                                        <div className="absolute inset-0 bg-black/20" />
                                        <h2 className="relative z-10 text-2xl font-bold text-white flex items-center gap-2">
                                            We value your feedback
                                        </h2>
                                        <button
                                            onClick={onClose}
                                            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-20"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>

                                    {/* Body */}
                                    <div className="p-6">
                                        <div className="mb-6">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                How can we improve?
                                            </label>
                                            <textarea
                                                value={text}
                                                onChange={(e) => setText(e.target.value)}
                                                placeholder="Tell us about your experience or report an issue..."
                                                className="w-full h-32 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all placeholder:text-gray-400 dark:placeholder:text-gray-500"
                                            />
                                        </div>

                                        {/* Image Upload Area */}
                                        <div className="mb-6">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Attachments (Optional)
                                            </label>
                                            <div className="flex flex-wrap gap-3">
                                                {images.map((file, idx) => (
                                                    <div key={idx} className="relative w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 group">
                                                        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                                                            <ImageIcon className="w-6 h-6 text-gray-400" />
                                                        </div>
                                                        {/* In a real app we'd simulate a preview URL, for now just an icon */}
                                                        <button
                                                            onClick={() => removeImage(idx)}
                                                            className="absolute top-1 right-1 p-1 bg-red-500 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                                        >
                                                            <X className="w-3 h-3" />
                                                        </button>
                                                        <span className="absolute bottom-1 left-1 text-[10px] text-gray-500 truncate w-16 px-1 bg-white/80 rounded">
                                                            {file.name.slice(0, 8)}...
                                                        </span>
                                                    </div>
                                                ))}

                                                <button
                                                    onClick={() => fileInputRef.current?.click()}
                                                    className="w-20 h-20 flex flex-col items-center justify-center gap-1 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all group"
                                                >
                                                    <Upload className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
                                                    <span className="text-[10px] text-gray-500 font-medium">Add Image</span>
                                                </button>
                                            </div>
                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                accept="image/*"
                                                multiple
                                                className="hidden"
                                                onChange={handleImageUpload}
                                            />
                                        </div>

                                        {/* Actions */}
                                        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                                            <button
                                                onClick={onClose}
                                                className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={handleSubmit}
                                                disabled={isSubmitting || (!text.trim() && images.length === 0)}
                                                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg font-medium shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                        Sending...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Send className="w-4 h-4" />
                                                        Submit Feedback
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
