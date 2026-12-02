import React from "react";
import { useApp } from "../context/AppContext";
import { Home, LayoutGrid, Zap, Box, Compass } from "lucide-react";

export default function BottomNav() {
  const { activeTab, setActiveTab, activeOrder } = useApp();

  const tabs = [
    { id: "home" as const, label: "Instant", icon: Home },
    { id: "categories" as const, label: "Categories", icon: LayoutGrid },
    { id: "buzz" as const, label: "⚡ 10-Min Buzz", icon: Zap, badge: "HOT" },
    { id: "projects" as const, label: "Kits & BOM", icon: Box },
    {
      id: "orders" as const,
      label: "Live Radar",
      icon: Compass,
      hasLivePulse: !!activeOrder,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-gray-200 z-40 safe-bottom">
      <div className="flex items-center justify-around py-1.5 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center justify-center py-1 relative transition-colors ${
                isActive ? "text-emerald-700 font-bold" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform ${
                    isActive ? "scale-110 stroke-[2.4]" : "stroke-[1.8]"
                  }`}
                />
                {tab.badge && (
                  <span className="absolute -top-1.5 -right-3.5 bg-rose-500 text-[8px] text-white font-extrabold px-1 rounded-full uppercase tracking-tighter shadow-sm animate-pulse">
                    {tab.badge}
                  </span>
                )}
                {tab.hasLivePulse && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight">{tab.label}</span>
              {isActive && (
                <div className="w-4 h-0.5 bg-emerald-600 rounded-full mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

