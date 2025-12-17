"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { X, Plus, ArrowRight, Sparkles, Zap, Loader2 } from "lucide-react";

interface Component {
    category: string;
    name: string;
    quantity: number;
    specifications: string;
    purpose: string;
}

export default function KeywordsPage() {
    const router = useRouter();
    const [components, setComponents] = useState<Component[]>([]);
    const [keywords, setKeywords] = useState<string[]>([]);
    const [summary, setSummary] = useState("");
    const [newKeyword, setNewKeyword] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const analyzeProject = async () => {
            const data = localStorage.getItem("currentProject");
            if (!data) return;

            const { name, description } = JSON.parse(data);
            setIsAnalyzing(true);
            setError(null);

            try {
                const response = await fetch('/api/analyze-project', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ projectName: name, description }),
                });

                if (!response.ok) {
                    throw new Error('Failed to analyze project');
                }

                const result = await response.json();
                setComponents(result.components || []);
                if (result.summary) {
                    setSummary(result.summary);
                }

                // Extract unique component names as keywords
                const extractedKeywords = result.components.map((c: Component) => c.name);
                setKeywords(extractedKeywords);

                // Store components for next page
                localStorage.setItem("detectedComponents", JSON.stringify(result.components));
                if (result.summary) {
                    localStorage.setItem("projectSummary", result.summary);
                }
            } catch (err) {
                console.error('Error analyzing project:', err);
                setError('Failed to analyze project. Please try again.');
            } finally {
                setIsAnalyzing(false);
            }
        };

        analyzeProject();
    }, []);

    const removeComponent = (name: string) => {
        const updatedComponents = components.filter(c => c.name !== name);
        setComponents(updatedComponents);
        setKeywords(updatedComponents.map(c => c.name));
        localStorage.setItem("detectedComponents", JSON.stringify(updatedComponents));
    };

    const addComponent = () => {
        if (newKeyword && !keywords.includes(newKeyword)) {
            const newComp: Component = {
                category: 'other',
                name: newKeyword,
                quantity: 1,
                specifications: 'User added',
                purpose: 'Custom component'
            };
            const updatedComponents = [...components, newComp];
            setComponents(updatedComponents);
            setKeywords([...keywords, newKeyword]);
            setNewKeyword("");
            localStorage.setItem("detectedComponents", JSON.stringify(updatedComponents));
        }
    };

    const handleNext = async () => {
        if (components.length === 0) return;

        setIsAnalyzing(true);
        try {
            // Search for component pricing
            const response = await fetch('/api/search-components', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ components }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to search components');
            }

            if (!data.results || !Array.isArray(data.results)) {
                console.error("Invalid API response:", data);
                throw new Error('Invalid response from server');
            }

            localStorage.setItem("componentResults", JSON.stringify(data.results));
            router.push("/project/recommendations");
        } catch (err) {
            console.error('Error searching components:', err);
            setError(err instanceof Error ? err.message : 'Failed to search for components. Please try again.');
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="min-h-screen py-12 px-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-20 left-1/4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-violet-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            </div>

            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    {/* Header */}
                    <div className="text-center space-y-4">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-violet-100 border border-blue-200"
                        >
                            {isAnalyzing ? (
                                <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
                            ) : (
                                <Zap className="w-4 h-4 text-blue-600" />
                            )}
                            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                                {isAnalyzing ? 'Analyzing with AI...' : 'Step 2 of 3'}
                            </span>
                        </motion.div>

                        <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-gray-900 via-blue-900 to-violet-900 bg-clip-text text-transparent">
                            {isAnalyzing ? 'AI Component Detection' : 'Confirm Components'}
                        </h1>
                        <p className="text-gray-600 text-lg max-w-xl mx-auto">
                            {isAnalyzing
                                ? 'Our AI is analyzing your project to find all necessary components...'
                                : 'Review the AI-detected components. Add or remove items to refine your recommendations.'
                            }
                        </p>
                    </div>

                    {/* Summary Card */}
                    {summary && !isAnalyzing && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white/80 backdrop-blur-sm border border-violet-200 rounded-2xl p-6 shadow-lg max-w-3xl mx-auto"
                        >
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-violet-100 rounded-lg">
                                    <Sparkles className="w-5 h-5 text-violet-600" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">AI Project Analysis</h3>
                                    <p className="text-gray-600 leading-relaxed">{summary}</p>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-red-50 border-2 border-red-200 rounded-xl p-4 text-red-700 text-center"
                        >
                            {error}
                        </motion.div>
                    )}

                    {/* Keywords Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="relative group"
                    >
                        {/* Glow effect */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-violet-500 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>

                        {/* Card container */}
                        <div className="relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-3xl p-8 md:p-10 shadow-xl">
                            {/* Components display */}
                            <div className="mb-8">
                                <div className="flex items-center gap-2 mb-4">
                                    <Sparkles className="w-5 h-5 text-violet-600" />
                                    <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                                        AI-Detected Components ({components.length})
                                    </h3>
                                </div>

                                {isAnalyzing ? (
                                    <div className="flex items-center justify-center py-12">
                                        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {components.length === 0 ? (
                                            <p className="text-gray-400 italic">No components detected yet. Add some below!</p>
                                        ) : (
                                            components.map((component, idx) => (
                                                <motion.div
                                                    key={component.name}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: 20 }}
                                                    transition={{ delay: idx * 0.05 }}
                                                    className="group relative bg-gradient-to-br from-blue-50 to-violet-50 border-2 border-blue-200 hover:border-violet-300 rounded-xl p-4 transition-all duration-200 hover:shadow-lg"
                                                >
                                                    <div className="flex items-start justify-between gap-3">
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <span className="px-2 py-0.5 text-xs font-bold uppercase tracking-wide bg-violet-200 text-violet-900 rounded">
                                                                    {component.category}
                                                                </span>
                                                                {component.quantity > 1 && (
                                                                    <span className="px-2 py-0.5 text-xs font-bold bg-blue-200 text-blue-900 rounded">
                                                                        Qty: {component.quantity}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <h4 className="font-bold text-gray-900 mb-1">{component.name}</h4>
                                                            <p className="text-sm text-gray-600 mb-1">{component.specifications}</p>
                                                            <p className="text-xs text-gray-500 italic">{component.purpose}</p>
                                                        </div>
                                                        <button
                                                            onClick={() => removeComponent(component.name)}
                                                            className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 text-red-600 transition-colors"
                                                        >
                                                            <X className="h-4 w-4" strokeWidth={3} />
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            ))
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Add keyword input */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 mb-3">
                                    <Plus className="w-5 h-5 text-violet-600" />
                                    <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                                        Add Component
                                    </h3>
                                </div>

                                <div className="flex gap-3">
                                    <input
                                        value={newKeyword}
                                        onChange={(e) => setNewKeyword(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && addComponent()}
                                        placeholder="e.g., LED, buzzer, servo..."
                                        disabled={isAnalyzing}
                                        className="flex h-12 flex-1 rounded-xl border-2 border-gray-300 bg-white px-4 py-2 text-base font-medium focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                                    />
                                    <button
                                        onClick={addComponent}
                                        disabled={isAnalyzing}
                                        className="inline-flex items-center justify-center rounded-xl text-sm font-bold bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-violet-600 hover:to-purple-600 h-12 w-12 transition-all duration-200 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                    >
                                        <Plus className="h-5 w-5" strokeWidth={3} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Action Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex justify-end"
                    >
                        <button
                            onClick={handleNext}
                            disabled={components.length === 0 || isAnalyzing}
                            className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 text-white h-14 px-10 rounded-xl font-bold text-lg flex items-center gap-3 shadow-2xl shadow-blue-500/50 hover:shadow-violet-500/50 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            {isAnalyzing ? (
                                <>
                                    <Loader2 className="relative z-10 w-5 h-5 animate-spin" />
                                    <span className="relative z-10">Searching Components...</span>
                                </>
                            ) : (
                                <>
                                    <span className="relative z-10">Get Recommendations</span>
                                    <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
