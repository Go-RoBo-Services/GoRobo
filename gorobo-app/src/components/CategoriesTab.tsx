import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/catalog";
import { ProductCard } from "./ProductCard";
import { ChevronDown } from "lucide-react";

export function CategoriesTab() {
  const { activeCategory, setActiveCategory, products } = useApp();
  const [displayCount, setDisplayCount] = useState(24);

  useEffect(() => {
    setDisplayCount(24);
  }, [activeCategory]);

  const currentCategory = CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];
  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const displayedItems = filteredProducts.slice(0, displayCount);
  const hasMore = displayCount < filteredProducts.length;

  return (
    <div className="flex h-[calc(100vh-140px)] overflow-hidden bg-white">
      {/* Left Vertical Category Rail (Zepto / Blinkit style) */}
      <div className="w-24 bg-gray-50 border-r border-gray-100 overflow-y-auto no-scrollbar py-2">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          const count = cat.id === "all" 
            ? products.length 
            : products.filter((p) => p.category === cat.id).length;

          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`w-full flex flex-col items-center py-3 px-1 text-center transition-all relative ${
                isActive
                  ? "bg-white text-emerald-700 font-bold shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-600 rounded-r-full" />
              )}
              <span className="text-2xl mb-1">{cat.icon}</span>
              <span className="text-[10px] leading-tight font-medium max-w-[80px]">
                {cat.name}
              </span>
              <span className="text-[8px] font-mono text-gray-400 mt-0.5">
                {count > 0 ? count : ""}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Product Grid */}
      <div className="flex-1 overflow-y-auto p-3 bg-gray-50/50 pb-28">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
              <span>{currentCategory.icon}</span> {currentCategory.name}
            </h2>
            <p className="text-[11px] text-gray-500">
              {filteredProducts.length.toLocaleString()} items ready for 10-min dispatch
            </p>
          </div>
          <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            ⚡ Instant Store
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {displayedItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-4 text-center pb-4">
            <button
              onClick={() => setDisplayCount((prev) => prev + 24)}
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 shadow-xs hover:bg-gray-50 active:scale-95"
            >
              <span>Load More ({filteredProducts.length - displayCount} left)</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
export default CategoriesTab;
