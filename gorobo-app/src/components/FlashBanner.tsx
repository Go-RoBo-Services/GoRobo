import React from "react";
import { Zap, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";

export const FlashBanner: React.FC = () => {
  const { setActiveTab } = useApp();

  return (
    <div className="px-4 py-2">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-[#0c831f] to-teal-700 p-4 text-white shadow-lg shadow-emerald-900/15">
        {/* Background glow circle */}
        <div className="absolute -right-6 -bottom-6 size-32 rounded-full bg-white/10 blur-xl pointer-events-none" />

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-xs px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-white mb-1.5">
              <Zap className="size-3 fill-amber-300 text-amber-300" />
              <span>Instant Dark Store Delivery</span>
            </div>
            <h2 className="text-sm font-black leading-tight tracking-tight">
              Hardware emergency before project review?
            </h2>
            <p className="text-[11px] text-white/90 mt-1 flex items-center gap-1.5">
              <Clock className="size-3 shrink-0" />
              <span>Dispatched from Anna Nagar dark store in 10 mins.</span>
            </p>
          </div>

          <button
            onClick={() => setActiveTab("projects")}
            className="self-center shrink-0 flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-[10px] uppercase px-3 py-2 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <span>Kits</span>
            <ArrowRight className="size-3" />
          </button>
        </div>

        {/* Feature Pills */}
        <div className="mt-3 pt-2.5 border-t border-white/20 flex items-center justify-between text-[10px] text-white/95 font-medium">
          <span className="flex items-center gap-1">
            <ShieldCheck className="size-3 text-emerald-200" />
            100% Tested Modules
          </span>
          <span>•</span>
          <span>No Minimum Order</span>
          <span>•</span>
          <span className="text-amber-300 font-bold">FLAT 2% OFF: ROBO2</span>
        </div>
      </div>
    </div>
  );
};

