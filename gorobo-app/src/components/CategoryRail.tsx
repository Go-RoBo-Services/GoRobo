import React from "react";
import { CATEGORIES } from "../data/catalog";
import { useApp } from "../context/AppContext";

export const CategoryRail: React.FC = () => {
  const { activeCategory, setActiveCategory } = useApp();

  return (
    <div className="py-2.5 px-4 overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-2.5 min-w-max">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#0c831f] text-white border-[#0c831f] shadow-md shadow-[#0c831f]/25 scale-105"
                  : "bg-white dark:bg-gray-800/90 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700/80 hover:border-gray-300"
              }`}
            >
              <span className="text-sm">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

