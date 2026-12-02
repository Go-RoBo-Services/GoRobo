import React, { useState } from "react";
import { X, Plus, Minus, Zap, ShieldCheck, ArrowRight, MapPin, CheckCircle2 } from "lucide-react";
import { useApp } from "../context/AppContext";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartTotal,
    updateQty,
    clearCart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    selectedAddress,
    placeQuickOrder,
  } = useApp();

  const [customerPhone, setCustomerPhone] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [isOrdering, setIsOrdering] = useState(false);

  if (!isCartDrawerOpen) return null;

  const handleConfirmOrder = () => {
    setPhoneError("");
    if (!customerPhone.trim()) {
      setPhoneError("Please enter mobile number for instant delivery updates.");
      return;
    }
    const cleanDigits = customerPhone.replace(/\D/g, "");
    if (cleanDigits.length < 10) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setIsOrdering(true);
    setTimeout(() => {
      setIsOrdering(false);
      placeQuickOrder();
    }, 1200);
  };

  const handlingFee = 4;
  const grandTotal = cartTotal + handlingFee;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-md max-h-[92vh] flex flex-col bg-white dark:bg-gray-900 rounded-t-3xl shadow-2xl border-t border-gray-100 dark:border-gray-800 animate-in slide-in-from-bottom duration-200">
        {/* Drawer Header */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-full bg-emerald-500/10 text-[#0c831f] flex items-center justify-center">
              <Zap className="size-4" />
            </div>
            <div>
              <h2 className="text-sm font-black text-gray-900 dark:text-white">
                Review Your Cart ({cartCount})
              </h2>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <span>⚡ Delivery in {selectedAddress.etaMins} mins</span>
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCartDrawerOpen(false)}
            className="size-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:text-gray-900"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Delivering To Card */}
          <div className="p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-800 flex items-start gap-2.5">
            <MapPin className="size-4 text-[#0c831f] shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900 dark:text-white">{selectedAddress.label}</span>
                <span className="text-[10px] font-black text-[#0c831f] bg-emerald-500/10 px-2 py-0.5 rounded">
                  {selectedAddress.etaMins} MINS
                </span>
              </div>
              <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-0.5">
                {selectedAddress.addressLine}, {selectedAddress.area}
              </p>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {cart.map((item) => (
              <div key={item.product.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="size-12 rounded-xl bg-gray-100 dark:bg-gray-800 object-contain p-1 shrink-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=100&q=80";
                    }}
                  />
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-gray-900 dark:text-white line-clamp-1">
                      {item.product.name}
                    </h4>
                    <p className="text-[10px] text-gray-400">{item.product.unit}</p>
                    <p className="text-xs font-black text-gray-900 dark:text-white mt-0.5">
                      ₹{item.product.price}
                    </p>
                  </div>
                </div>

                {/* Counter */}
                <div className="flex items-center rounded-lg bg-[#0c831f] text-white shadow-xs shrink-0">
                  <button
                    onClick={() => updateQty(item.product.id, item.qty - 1)}
                    className="px-2 py-1 hover:bg-emerald-700 active:bg-emerald-800"
                  >
                    <Minus className="size-3 stroke-[3]" />
                  </button>
                  <span className="px-1.5 text-xs font-black min-w-[18px] text-center">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => updateQty(item.product.id, item.qty + 1)}
                    className="px-2 py-1 hover:bg-emerald-700 active:bg-emerald-800"
                  >
                    <Plus className="size-3 stroke-[3]" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bill Details */}
          <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-800 space-y-2 text-xs">
            <h4 className="font-extrabold uppercase tracking-wider text-[10px] text-gray-500">
              Bill Summary
            </h4>
            <div className="flex justify-between text-gray-700 dark:text-gray-300">
              <span>Item Total</span>
              <span className="font-bold">₹{cartTotal}</span>
            </div>
            <div className="flex justify-between text-gray-700 dark:text-gray-300">
              <span className="flex items-center gap-1">
                <span>⚡ Instant Delivery Fee</span>
                <span className="text-[10px] text-emerald-600 bg-emerald-500/10 px-1 rounded">FREE</span>
              </span>
              <span className="line-through text-gray-400">₹40</span>
            </div>
            <div className="flex justify-between text-gray-700 dark:text-gray-300">
              <span>Handling &amp; Packaging</span>
              <span className="font-bold">₹{handlingFee}</span>
            </div>
            <div className="pt-2 border-t border-gray-200 dark:border-gray-700 flex justify-between font-black text-sm text-gray-900 dark:text-white">
              <span>Grand Total</span>
              <span className="text-[#0c831f]">₹{grandTotal}</span>
            </div>
          </div>

          {/* Contact Details Input */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 space-y-2">
            <h4 className="font-bold text-xs text-gray-900 dark:text-white">
              Recipient Contact
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Your Name (e.g. Priya)"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full text-xs p-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:border-[#0c831f]"
              />
              <input
                type="tel"
                placeholder="Mobile (10 digits)"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full text-xs p-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:border-[#0c831f]"
              />
            </div>
            {phoneError && (
              <p className="text-[10px] text-red-500 font-medium">{phoneError}</p>
            )}
          </div>
        </div>

        {/* Footer Place Order Button */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
          <button
            onClick={handleConfirmOrder}
            disabled={isOrdering}
            className="w-full py-3.5 rounded-2xl bg-[#0c831f] hover:bg-emerald-700 text-white font-black text-sm uppercase tracking-wider flex items-center justify-between px-5 shadow-lg shadow-emerald-950/20 active:scale-98 transition-all cursor-pointer"
          >
            <div>
              <span className="block text-[10px] font-bold text-emerald-100 normal-case">
                Total ₹{grandTotal} (Cash on Delivery / UPI)
              </span>
              <span>{isOrdering ? "DISPATCHING RIDER..." : "PLACE 10-MIN ORDER"}</span>
            </div>
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

