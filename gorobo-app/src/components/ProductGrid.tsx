import React, { useState, useEffect } from "react";
import { ProductCard } from "./ProductCard";
import { useApp } from "../context/AppContext";
import { Sparkles, PackageSearch, Database, RefreshCw, ChevronDown } from "lucide-react";

export const ProductGrid: React.FC = () => {
  const { products, activeCategory, searchQuery, isLoadingCatalog, catalogCount, connectedSource } = useApp();
  const [displayCount, setDisplayCount] = useState(24);

  // Reset display count when category or search changes
  useEffect(() => {
    setDisplayCount(24);
  }, [activeCategory, searchQuery]);

  const filtered = products.filter((p) => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      (p.rawCategory && p.rawCategory.toLowerCase().includes(q)) ||
      (p.description && p.description.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const displayedItems = filtered.slice(0, displayCount);
  const hasMore = displayCount < filtered.length;

  return (
    <div className="px-3 py-1">
      {/* Live Site Connection Status Indicator */}
      <div className="mb-3 flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 rounded-xl px-3 py-2 text-[11px]">
        <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-semibold">
          <Database className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          <span>Site Catalog Connected</span>
          {isLoadingCatalog ? (
            <RefreshCw className="w-3 h-3 animate-spin text-emerald-600" />
          ) : (
            <span className="bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full">
              {catalogCount.toLocaleString()} ITEMS
            </span>
          )}
        </div>
        <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-mono">
          source: {connectedSource}
        </span>
      </div>

      {/* Section Title */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5">
          <Sparkles className="size-3.5 text-[#0c831f]" />
          <h2 className="text-xs font-black uppercase tracking-wider text-gray-900 dark:text-white">
            {activeCategory === "all" ? "Instant Catalog (10-Min Delivery)" : `${activeCategory.toUpperCase()} Components`}
          </h2>
        </div>
        <span className="text-[10px] font-bold text-gray-500">
          {filtered.length.toLocaleString()} items
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center rounded-2xl bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800 p-6">
          <PackageSearch className="size-10 text-gray-400 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200">No components found</h3>
          <p className="text-xs text-gray-500 mt-1">Try searching for &quot;ESP32&quot;, &quot;Servo&quot;, or &quot;Sensor&quot;</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2.5">
            {displayedItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-4 text-center pb-2">
              <button
                onClick={() => setDisplayCount((prev) => prev + 24)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-200 shadow-sm hover:bg-gray-50 active:scale-95 transition-all"
              >
                <span>Load More Components ({filtered.length - displayCount} remaining)</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
