import React from "react";
import { useApp } from "../context/AppContext";
import { ProductCard } from "./ProductCard";
import { Zap, Clock, ShieldAlert, Flame } from "lucide-react";

export function BuzzTab() {
  const { products } = useApp();

  // Pick top buzz items (high discount, emergency spares)
  const emergencyItems = products.filter(
    (p) =>
      p.category === "power" ||
      p.category === "motors" ||
      p.name.includes("Jumper") ||
      ((p.mrp - p.price) / p.mrp) >= 0.15
  );

  return (
    <div className="p-3 pb-28 space-y-4">
      {/* Hero Buzz Alert */}
      <div className="bg-gradient-to-r from-amber-500 via-rose-500 to-emerald-600 p-4 rounded-2xl text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[11px] font-bold text-amber-200 mb-2">
            <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300 animate-pulse" />
            <span>ROBOTICS EMERGENCY HUB</span>
          </div>
          <h2 className="text-xl font-extrabold tracking-tight">Blown a Motor? Drained LiPo?</h2>
          <p className="text-xs text-white/90 mt-1 max-w-[280px]">
            Dark store riders on electric scooters deliver replacement parts right to your lab in <span className="underline font-bold">10 mins</span>.
          </p>

          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/20 text-[11px] font-semibold">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Avg Dispatch: 2.4 mins
            </span>
            <span className="flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-300" /> Hot Replacements
            </span>
          </div>
        </div>
        <div className="absolute -right-4 -bottom-6 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
      </div>

      {/* Lab Emergency Banner */}
      <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center shrink-0 text-rose-600">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-rose-900">Competition / Hackathon SOS</h4>
          <p className="text-[11px] text-rose-700 mt-0.5 leading-relaxed">
            Need an urgent sensor or replacement motor driver before your inspection round? Choose your campus location for priority lane dispatch.
          </p>
        </div>
      </div>

      {/* Products list */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-500 fill-amber-500" /> Fast-Moving Spares
          </h3>
          <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
            Ready on Shelves
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {emergencyItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
export default BuzzTab;
