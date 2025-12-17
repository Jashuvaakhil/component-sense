"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShoppingCart, Download, Sparkles, TrendingUp, Award, ExternalLink, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSettings } from "@/contexts/SettingsContext";

interface Component {
  category: string;
  name: string;
  quantity: number;
  specifications: string;
  purpose: string;
}

interface ComponentOption {
  name: string;
  price: number;
  currency: string;
  supplier: string;
  url: string;
  specifications: string;
  availability: string;
  image?: string;
}

interface ComponentResult {
  component: Component;
  options: {
    budget: ComponentOption;
    standard: ComponentOption;
    premium: ComponentOption;
  };
}

type Selection = "budget" | "standard" | "premium";



// Exchange rates (approximate)
// Exchange rates (approximate)
const EXCHANGE_RATES: Record<string, number> = {
  INR: 1,
  USD: 0.012,
};

const CURRENCY_SYMBOLS: Record<string, string> = {
  INR: "₹",
  USD: "$",
};

export default function RecommendationsPage() {
  const { currency, darkMode } = useSettings();
  const [results, setResults] = useState<ComponentResult[]>([]);
  const [selections, setSelections] = useState<Record<string, Selection>>({});
  const [totalCost, setTotalCost] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [projectInfo, setProjectInfo] = useState({ name: "", description: "" });
  const [aiSummary, setAiSummary] = useState("");

  const formatPrice = (priceInINR: number) => {
    const rate = EXCHANGE_RATES[currency] || 1;
    const convertedPrice = priceInINR * rate;
    const symbol = CURRENCY_SYMBOLS[currency] || "₹";

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: currency === 'INR' ? 0 : 2,
      maximumFractionDigits: currency === 'INR' ? 0 : 2,
    }).format(convertedPrice);
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        // Load project info
        const projectData = localStorage.getItem("currentProject");
        let parsedProject = null;
        if (projectData) {
          parsedProject = JSON.parse(projectData);
          setProjectInfo(parsedProject);
        }

        const summaryData = localStorage.getItem("projectSummary");
        if (summaryData) {
          setAiSummary(summaryData);
        }

        // LOAD COMPONENTS AND FETCH FRESH PRICES
        // Even if we have saved results, we want to re-price them to ensure links/prices are up to date
        // We look for 'components' in the currentProject OR structure standard results

        let componentsToSearch = [];

        // Check if currentProject has components (from new project flow or history)
        if (parsedProject && parsedProject.components) {
          componentsToSearch = parsedProject.components;
        }
        // Fallback: Check if componentResults exists and extract components from there
        else {
          const resultsData = localStorage.getItem("componentResults");
          if (resultsData && resultsData !== "undefined") {
            const loadedResults = JSON.parse(resultsData);
            if (Array.isArray(loadedResults)) {
              componentsToSearch = loadedResults.map((r: any) => r.component);
            }
          }
        }

        if (componentsToSearch.length > 0) {
          const searchRes = await fetch('/api/search-components', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ components: componentsToSearch }),
          });

          if (searchRes.ok) {
            const { results: searchResults } = await searchRes.json();
            setResults(searchResults);

            // Default to standard tier
            const initialSelections: Record<string, Selection> = {};
            searchResults.forEach((result: any) => {
              initialSelections[result.component.name] = "standard";
            });
            setSelections(initialSelections);
          }
        }

      } catch (error) {
        console.error("Error loading recommendations:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [currency]); // Depend on currency to reload if needed, though strictly we might not need to.

  useEffect(() => {
    let total = 0;
    results.forEach((result) => {
      const tier = selections[result.component.name] || "standard";
      total += result.options[tier].price;
    });
    setTotalCost(total);
  }, [selections, results]);

  const handleSelect = (componentName: string, tier: Selection) => {
    setSelections(prev => ({ ...prev, [componentName]: tier }));
  };

  const handleExportPDF = () => {
    // TODO: Implement PDF export
    alert("PDF export feature coming soon!");
  };

  const router = useRouter();

  const handleSaveProject = () => {
    const projectData = {
      id: crypto.randomUUID(),
      ...projectInfo,
      components: results.map(result => ({
        ...result.component,
        selectedTier: selections[result.component.name],
        selectedOption: result.options[selections[result.component.name] || "standard"]
      })),
      totalCost,
      currency,
      createdAt: new Date().toISOString()
    };

    // Save to localStorage (in production, save to database)
    const savedProjects = JSON.parse(localStorage.getItem("savedProjects") || "[]");
    savedProjects.push(projectData);
    localStorage.setItem("savedProjects", JSON.stringify(savedProjects));

    router.push("/history");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading recommendations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-12">
      {/* Premium Header with Gradient */}
      <div className="sticky top-0 z-30 transition-all duration-300 border-b border-white/10 bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:bg-slate-950/80 dark:border-slate-800 mb-8">
        <div className="max-w-6xl mx-auto py-6 px-4">
          <div className="flex justify-between items-center">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <span className="text-sm font-semibold text-primary-600 dark:text-primary-300">
                  AI-Powered Recommendations
                </span>
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 via-primary-700 to-indigo-700 bg-clip-text text-transparent dark:from-white dark:via-primary-300 dark:to-indigo-300">
                Component Recommendations
              </h1>
              <p className="text-slate-600 mt-1 text-sm dark:text-slate-400">
                {results.length} components detected • Compare quality tiers below
              </p>
            </div>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl blur-xl transition-opacity duration-300 opacity-50 group-hover:opacity-100"></div>
              <div className="relative overflow-hidden bg-white/50 backdrop-blur-md border border-emerald-100 p-6 rounded-2xl shadow-xl dark:bg-slate-900/40 dark:border-emerald-500/30 dark:shadow-emerald-900/10">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 pointer-events-none"></div>
                <p className="text-xs font-bold tracking-wider text-emerald-600 mb-1 flex items-center gap-2 uppercase dark:text-emerald-400">
                  <Sparkles className="w-3 h-3" />
                  Estimated Total
                </p>
                <p className="text-4xl font-black text-slate-800 dark:text-white tracking-tight drop-shadow-sm">
                  {formatPrice(totalCost)}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        {/* Project Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className={`border-2 rounded-2xl p-6 transition-all duration-300 ${darkMode
            ? "bg-gradient-to-br from-blue-900/20 via-violet-900/20 to-purple-900/20 border-violet-800"
            : "bg-gradient-to-br from-blue-50 via-violet-50 to-purple-50 border-violet-200"
            }`}>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h2
                  className="text-xl font-bold mb-2"
                  style={{ color: darkMode ? '#ffffff' : '#000000' }}
                >
                  {projectInfo.name}
                </h2>
                {aiSummary ? (
                  <div className="space-y-2">
                    <p
                      className="font-medium leading-relaxed"
                      style={{ color: darkMode ? '#e2e8f0' : '#1f2937' }}
                    >
                      {aiSummary}
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: darkMode ? '#94a3b8' : '#4b5563' }}
                    >
                      Original request: {projectInfo.description}
                    </p>
                  </div>
                ) : (
                  <p
                    className="leading-relaxed"
                    style={{ color: darkMode ? '#e2e8f0' : '#374151' }}
                  >
                    {projectInfo.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Components List */}
        <div className="space-y-10">
          {results.map((result, idx) => {
            const currentSelection = selections[result.component.name] || "standard";

            return (
              <motion.div
                key={result.component.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="space-y-5"
              >
                {/* Component Header */}
                <div className="flex items-start gap-4">
                  <div className="w-1.5 h-16 bg-gradient-to-b from-blue-500 to-violet-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 text-xs font-bold uppercase tracking-wide bg-violet-200 text-violet-900 rounded-full dark:bg-violet-900/50 dark:text-violet-200">
                        {result.component.category}
                      </span>
                      {result.component.quantity > 1 && (
                        <span className="px-3 py-1 text-xs font-bold bg-blue-200 text-blue-900 rounded-full dark:bg-blue-900/50 dark:text-blue-200">
                          Quantity: {result.component.quantity}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {result.component.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1 dark:text-gray-400">{result.component.purpose}</p>
                  </div>
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* Budget Option */}
                  <OptionCard
                    type="Budget"
                    data={result.options.budget}
                    isSelected={currentSelection === "budget"}
                    onSelect={() => handleSelect(result.component.name, "budget")}
                    gradient="from-blue-500 to-cyan-500"
                    bgGradient="from-blue-50 to-cyan-50"
                    darkBgGradient="from-blue-900/40 to-cyan-900/40"
                    icon={TrendingUp}
                    formatPrice={formatPrice}
                  />
                  {/* Standard Option */}
                  <OptionCard
                    type="Standard"
                    data={result.options.standard}
                    isSelected={currentSelection === "standard"}
                    onSelect={() => handleSelect(result.component.name, "standard")}
                    gradient="from-violet-500 to-purple-500"
                    bgGradient="from-violet-50 to-purple-50"
                    darkBgGradient="from-violet-900/40 to-purple-900/40"
                    isRecommended
                    icon={Check}
                    formatPrice={formatPrice}
                  />
                  {/* Premium Option */}
                  <OptionCard
                    type="Premium"
                    data={result.options.premium}
                    isSelected={currentSelection === "premium"}
                    onSelect={() => handleSelect(result.component.name, "premium")}
                    gradient="from-amber-500 to-orange-500"
                    bgGradient="from-amber-50 to-orange-50"
                    darkBgGradient="from-amber-900/40 to-orange-900/40"
                    icon={Award}
                    formatPrice={formatPrice}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 flex justify-end gap-4"
        >
          <button
            onClick={handleSaveProject}
            className="group relative overflow-hidden inline-flex items-center justify-center rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white h-12 px-8 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <ShoppingCart className="mr-2 h-4 w-4 relative z-10 group-hover:scale-110 transition-transform" />
            <span className="relative z-10">Save Project</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
}

function OptionCard({ type, data, isSelected, onSelect, gradient, bgGradient, darkBgGradient, isRecommended, icon: Icon, formatPrice }: any) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className={`relative group cursor-pointer transition-all duration-300 ${isSelected ? "z-10" : ""}`}
    >
      {/* Glow effect on hover */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300`}></div>

      {/* Main card */}
      <div
        className={`relative p-6 rounded-2xl border-2 transition-all duration-300 h-full ${isSelected
          ? `border-transparent bg-gradient-to-br ${bgGradient} dark:${darkBgGradient} shadow-xl ring-4 ring-blue-500/30 dark:ring-blue-500/50`
          : `border-gray-200 bg-white hover:border-gray-300 hover:shadow-lg dark:bg-gray-100 dark:border-gray-300 dark:hover:border-gray-400`
          }`}
      >
        {/* Recommended badge */}
        <AnimatePresence>
          {isRecommended && (
            <motion.div
              initial={{ scale: 0, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0 }}
              className="absolute -top-3 left-1/2 -translate-x-1/2 z-20"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full blur-md opacity-60"></div>
                <span className="relative flex items-center gap-1 bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                  <Sparkles className="w-3 h-3" />
                  RECOMMENDED
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Selected checkmark */}
        <AnimatePresence>
          {isSelected && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              className="absolute -top-3 -right-3 z-20"
            >
              <div className={`bg-gradient-to-br ${gradient} text-white p-2 rounded-full shadow-lg ring-4 ring-white dark:ring-gray-300`}>
                <Check className="w-5 h-5" strokeWidth={3} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Icon badge */}
        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} mb-4 shadow-lg`}>
          <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
        </div>

        {/* Type label */}
        <div className={`text-xs font-bold uppercase tracking-widest mb-2 bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
          {type}
        </div>

        {/* Component name */}
        <h4 className={`font-bold text-lg mb-2 leading-tight ${isSelected ? 'text-gray-900 dark:text-gray-900' : 'text-gray-900 dark:text-gray-900'}`}>
          {data.name}
        </h4>

        {/* Supplier */}
        <div className="flex items-center gap-2 mb-3">
          <p className="text-xs text-gray-500 font-medium dark:text-gray-600">by {data.supplier}</p>
        </div>

        {/* View Product Link */}
        <a
          href={data.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline mb-3 dark:text-blue-500"
        >
          View Product <ExternalLink className="w-3 h-3" />
        </a>

        {/* Price */}
        <div className="mb-4">
          <div className={`text-3xl font-black bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
            {formatPrice(data.price)}
          </div>
          <p className="text-xs text-emerald-600 font-semibold mt-1 dark:text-emerald-700">{data.availability}</p>
        </div>

        {/* Specs */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-300">
          <p className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide dark:text-gray-800">Specifications</p>
          <p className="text-sm text-gray-600 leading-relaxed dark:text-gray-800">
            {data.specifications}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
