import React, { useState, useEffect } from "react";
import { MapPin, ChevronDown, User, Search, Sparkles, X, Check } from "lucide-react";
import { useApp } from "../context/AppContext";

export const Header: React.FC = () => {
  const {
    selectedAddress,
    setSelectedAddress,
    savedAddresses,
    addressModalOpen,
    setAddressModalOpen,
    searchQuery,
    setSearchQuery,
    setActiveTab,
  } = useApp();

  const searchPlaceholders = [
    "Search 'ESP32 WiFi NodeMCU'...",
    "Search 'SG90 Micro Servo'...",
    "Search 'HC-SR04 Ultrasonic'...",
    "Search '18650 Li-ion Cell'...",
    "Search '2212 Drone BLDC Motor'...",
  ];

  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % searchPlaceholders.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0c0f17]/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800/80 px-4 pt-3 pb-2.5 transition-all">
        {/* Top bar: Instant ETA + Location + Profile */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* 10-min pulse badge (Zepto/Blinkit style) */}
            <div className="flex flex-col items-start shrink-0">
              <div className="flex items-center gap-1 rounded-md bg-[#0c831f] text-white px-2 py-0.5 text-[10px] font-black tracking-wider shadow-sm animate-pulse">
                <span>⚡ {selectedAddress.etaMins} MINS</span>
              </div>
            </div>

            {/* Address Switcher */}
            <button
              onClick={() => setAddressModalOpen(true)}
              className="flex items-center gap-1 text-left min-w-0 cursor-pointer group"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-extrabold text-gray-900 dark:text-white truncate">
                    {selectedAddress.label}
                  </span>
                  <ChevronDown className="size-3 text-gray-500 group-hover:text-[#0c831f] transition-colors shrink-0" />
                </div>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate max-w-[190px]">
                  {selectedAddress.area}, {selectedAddress.city}
                </p>
              </div>
            </button>
          </div>

          {/* Profile / Account Button */}
          <button
            onClick={() => setActiveTab("orders")}
            className="size-8 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center shrink-0 hover:border-[#0c831f] transition-colors"
          >
            <User className="size-4 text-gray-700 dark:text-gray-300" />
          </button>
        </div>

        {/* Floating Search Bar */}
        <div className="mt-2.5 relative">
          <div className="flex items-center gap-2 rounded-xl bg-gray-100/90 dark:bg-gray-800/90 border border-gray-200 dark:border-gray-700/80 px-3 py-2 shadow-inner focus-within:border-[#0c831f] focus-within:ring-2 focus-within:ring-[#0c831f]/20 transition-all">
            <Search className="size-4 text-gray-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchPlaceholders[placeholderIndex]}
              className="w-full bg-transparent text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
            />
            {searchQuery ? (
              <button onClick={() => setSearchQuery("")} className="shrink-0">
                <X className="size-3.5 text-gray-400 hover:text-gray-600" />
              </button>
            ) : (
              <div className="flex items-center gap-1 shrink-0 text-[10px] font-bold text-[#0c831f] bg-emerald-500/10 px-1.5 py-0.5 rounded">
                <Sparkles className="size-3" />
                <span>Instant</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Address Switcher Bottom Drawer Modal */}
      {addressModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-gray-100 dark:border-gray-800 animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-[#0c831f]">
                  <MapPin className="size-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">Choose Delivery Location</h3>
                  <p className="text-[10px] text-gray-500">Fastest dark-store dispatch across Chennai</p>
                </div>
              </div>
              <button
                onClick={() => setAddressModalOpen(false)}
                className="size-7 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {savedAddresses.map((addr) => {
                const isSelected = selectedAddress.id === addr.id;
                return (
                  <div
                    key={addr.id}
                    onClick={() => {
                      setSelectedAddress(addr);
                      setAddressModalOpen(false);
                    }}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? "border-[#0c831f] bg-emerald-500/5 shadow-xs"
                        : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-900 dark:text-white">{addr.label}</span>
                        <span className="text-[9px] font-black uppercase text-[#0c831f] bg-emerald-500/10 px-1.5 py-0.5 rounded">
                          ⚡ {addr.etaMins} MINS
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-600 dark:text-gray-400 truncate mt-0.5">
                        {addr.addressLine}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        {addr.area}, {addr.city} - {addr.pincode}
                      </p>
                    </div>

                    {isSelected && (
                      <div className="size-6 rounded-full bg-[#0c831f] flex items-center justify-center text-white shrink-0">
                        <Check className="size-3.5" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setAddressModalOpen(false)}
              className="mt-4 w-full py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-200 transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
};

