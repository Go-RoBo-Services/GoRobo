import React from "react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useApp } from "../context/AppContext";

export const BottomCartBar: React.FC = () => {
  const { cart, cartCount, cartTotal, setIsCartDrawerOpen } = useApp();

  if (cartCount === 0) return null;

  return (
    <div className="fixed bottom-18 left-0 right-0 z-40 px-4 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto">
        <button
          onClick={() => setIsCartDrawerOpen(true)}
          className="w-full flex items-center justify-between rounded-2xl bg-[#0c831f] text-white p-3 shadow-xl shadow-emerald-950/25 active:scale-98 transition-all cursor-pointer border border-emerald-400/30 animate-in slide-in-from-bottom duration-200"
        >
          {/* Left: Thumbnail stack & count */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex -space-x-2 overflow-hidden">
              {cart.slice(0, 3).map((item, idx) => (
                <img
                  key={idx}
                  src={item.product.image}
                  alt={item.product.name}
                  className="size-7 rounded-full border-2 border-[#0c831f] bg-white object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=100&q=80";
                  }}
                />
              ))}
            </div>

            <div className="text-left">
              <div className="text-xs font-black tracking-wide">
                {cartCount} {cartCount === 1 ? "ITEM" : "ITEMS"} • ₹{cartTotal}
              </div>
              <div className="text-[10px] text-emerald-100 font-medium">
                ⚡ Instant Delivery to your lab
              </div>
            </div>
          </div>

          {/* Right: View Cart Action */}
          <div className="flex items-center gap-1.5 font-black text-xs uppercase tracking-wider bg-white/20 hover:bg-white/30 rounded-xl px-3 py-1.5 transition-colors">
            <span>View Cart</span>
            <ArrowRight className="size-3.5" />
          </div>
        </button>
      </div>
    </div>
  );
};

