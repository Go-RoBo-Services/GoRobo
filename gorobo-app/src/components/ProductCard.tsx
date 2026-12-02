import React, { useState } from "react";
import { Plus, Minus, Clock, Star, Cpu, Eye, Cog, Compass, Zap, Wrench, Box } from "lucide-react";
import { Product } from "../types";
import { useApp } from "../context/AppContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { getItemQty, addToCart, updateQty } = useApp();
  const [imgError, setImgError] = useState(false);
  const qty = getItemQty(product.id);

  const discountPercent = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  // Category fallback styling and icon
  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case "mcu":
        return { icon: Cpu, bg: "bg-blue-50 dark:bg-blue-950/40 text-blue-600", label: "Dev Board" };
      case "sensors":
        return { icon: Eye, bg: "bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600", label: "Sensor" };
      case "motors":
        return { icon: Cog, bg: "bg-purple-50 dark:bg-purple-950/40 text-purple-600", label: "Motor" };
      case "drone":
        return { icon: Compass, bg: "bg-amber-50 dark:bg-amber-950/40 text-amber-600", label: "Drone / ESC" };
      case "power":
        return { icon: Zap, bg: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600", label: "Power" };
      case "tools":
        return { icon: Wrench, bg: "bg-orange-50 dark:bg-orange-950/40 text-orange-600", label: "Tools" };
      default:
        return { icon: Box, bg: "bg-gray-100 dark:bg-gray-800 text-gray-600", label: "Component" };
    }
  };

  const theme = getCategoryTheme(product.category);
  const CategoryIcon = theme.icon;

  return (
    <div className="flex flex-col justify-between rounded-2xl bg-white dark:bg-gray-800/90 border border-gray-100 dark:border-gray-800 p-3 shadow-xs hover:shadow-md transition-all">
      {/* Top: Image & Badges */}
      <div className="relative">
        {/* 10-Min Delivery ETA tag */}
        <div className="absolute top-1 left-1 z-10 flex items-center gap-1 rounded-md bg-gray-900/80 backdrop-blur-xs text-white px-1.5 py-0.5 text-[9px] font-black">
          <Clock className="size-2.5 text-emerald-400" />
          <span>{product.deliveryTimeMins} MINS</span>
        </div>

        {discountPercent > 0 && (
          <div className="absolute top-1 right-1 z-10 rounded-md bg-emerald-600 text-white px-1.5 py-0.5 text-[9px] font-black">
            {discountPercent}% OFF
          </div>
        )}

        <div className="aspect-square w-full rounded-xl bg-gray-50 dark:bg-gray-900/60 p-2 flex items-center justify-center overflow-hidden relative">
          {!imgError && product.image && !product.image.includes("_placeholder") ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="size-full object-contain hover:scale-105 transition-transform"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className={`size-full flex flex-col items-center justify-center p-2 rounded-lg ${theme.bg}`}>
              <CategoryIcon className="size-8 mb-1.5 opacity-80" />
              <span className="text-[10px] font-black uppercase tracking-wider text-center line-clamp-1">
                {theme.label}
              </span>
              <span className="text-[9px] font-mono opacity-70 text-center line-clamp-1 mt-0.5">
                GoRoBo Lab
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Middle: Details */}
      <div className="mt-2.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1 text-[10px] text-gray-400 font-medium">
            <span>{product.unit}</span>
            <span>•</span>
            <span className="flex items-center gap-0.5 text-amber-500 font-bold">
              <Star className="size-2.5 fill-amber-500" />
              {product.rating}
            </span>
          </div>

          <h3 className="text-xs font-bold text-gray-900 dark:text-white line-clamp-2 mt-0.5 leading-snug">
            {product.name}
          </h3>
        </div>

        {/* Bottom: Pricing & Zepto/Blinkit Green ADD Button */}
        <div className="mt-3 pt-2 border-t border-gray-100 dark:border-gray-850 flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-sm font-black text-gray-900 dark:text-white">
                ₹{product.price}
              </span>
              {product.mrp > product.price && (
                <span className="text-[10px] text-gray-400 line-through">
                  ₹{product.mrp}
                </span>
              )}
            </div>
            <span className="text-[9px] text-amber-600 dark:text-amber-400 font-medium block">
              *Prices vary by batch for microcontrollers, motors & sensors
            </span>
          </div>

          {/* Morphing ADD button */}
          <div className="shrink-0">
            {qty === 0 ? (
              <button
                onClick={() => addToCart(product)}
                className="rounded-lg border-2 border-[#0c831f] bg-emerald-50 dark:bg-emerald-950/40 text-[#0c831f] font-black text-[11px] px-3.5 py-1 uppercase tracking-wider hover:bg-[#0c831f] hover:text-white transition-all active:scale-95 cursor-pointer shadow-xs"
              >
                ADD
              </button>
            ) : (
              <div className="flex items-center rounded-lg bg-[#0c831f] text-white shadow-sm overflow-hidden">
                <button
                  onClick={() => updateQty(product.id, qty - 1)}
                  className="px-2 py-1 hover:bg-emerald-700 active:bg-emerald-800 transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="size-3 stroke-[3]" />
                </button>
                <span className="px-1.5 text-xs font-black min-w-[18px] text-center">
                  {qty}
                </span>
                <button
                  onClick={() => updateQty(product.id, qty + 1)}
                  className="px-2 py-1 hover:bg-emerald-700 active:bg-emerald-800 transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="size-3 stroke-[3]" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
