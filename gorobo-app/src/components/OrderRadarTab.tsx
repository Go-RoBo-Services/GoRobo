import React from "react";
import { Bike, CheckCircle2, Clock, MapPin, Phone, Package, ShieldCheck } from "lucide-react";
import { useApp } from "../context/AppContext";

export const OrderRadarTab: React.FC = () => {
  const { activeOrder, selectedAddress, setActiveTab } = useApp();

  if (!activeOrder) {
    return (
      <div className="p-6 text-center py-16 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-2">
          ⚡ 10-Minute Live Delivery Radar
        </div>
        <div className="size-16 rounded-3xl bg-emerald-500/10 text-[#0c831f] flex items-center justify-center mx-auto">
          <Bike className="size-8" />
        </div>
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white">
            No Active Orders
          </h2>
          <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
            Place an order from the Instant Store to watch the live 10-minute rider dispatch radar here!
          </p>
        </div>
        <button
          onClick={() => setActiveTab("home")}
          className="px-6 py-2.5 rounded-xl bg-[#0c831f] text-white font-black text-xs uppercase tracking-wider shadow-md hover:bg-emerald-700 transition-colors"
        >
          Explore Instant Store
        </button>
      </div>
    );
  }

  const steps = [
    { key: "confirmed", title: "Order Confirmed", desc: "Dark store received parts list" },
    { key: "packing", title: "Testing & Packing", desc: "QA verification at Anna Nagar hub" },
    { key: "on_the_way", title: "Rider on the Way", desc: `${activeOrder.riderName} is arriving` },
    { key: "delivered", title: "Delivered to Doorstep", desc: "Handover complete" },
  ];

  const currentStepIdx = steps.findIndex((s) => s.key === activeOrder.status);

  return (
    <div className="p-4 space-y-4">
      {/* Live ETA Card */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-600 via-[#0c831f] to-teal-700 p-5 text-white shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-wider bg-black/30 px-2.5 py-1 rounded-full">
            Tracking: {activeOrder.trackingNumber}
          </span>
          <span className="text-xs font-bold text-emerald-200">
            Placed at {activeOrder.placedAt}
          </span>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div>
            <h2 className="text-2xl font-black tracking-tight">
              Arriving in {activeOrder.status === "on_the_way" ? "4" : activeOrder.status === "packing" ? "7" : activeOrder.etaMins} mins
            </h2>
            <p className="text-xs text-emerald-100 flex items-center gap-1 mt-0.5">
              <MapPin className="size-3" />
              <span>Delivering to {selectedAddress.area}</span>
            </p>
          </div>
          <div className="size-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center animate-bounce">
            <Bike className="size-8 text-amber-300" />
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-black/30 h-2 rounded-full overflow-hidden">
          <div
            className="bg-amber-400 h-full rounded-full transition-all duration-1000"
            style={{
              width:
                activeOrder.status === "confirmed"
                  ? "25%"
                  : activeOrder.status === "packing"
                  ? "60%"
                  : activeOrder.status === "on_the_way"
                  ? "85%"
                  : "100%",
            }}
          />
        </div>
      </div>

      {/* Rider Info Card */}
      <div className="p-4 rounded-3xl bg-white dark:bg-gray-800/90 border border-gray-100 dark:border-gray-800 shadow-xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="size-11 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-[#0c831f]">
            <Bike className="size-6" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase text-gray-400 block">
              Assigned Delivery Partner
            </span>
            <h3 className="text-xs font-black text-gray-900 dark:text-white">
              {activeOrder.riderName}
            </h3>
            <span className="text-[10px] text-gray-500 font-mono">
              EV: {activeOrder.riderVehicle}
            </span>
          </div>
        </div>

        <a
          href={`tel:${activeOrder.riderPhone}`}
          className="size-9 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 text-[#0c831f] flex items-center justify-center shrink-0 hover:bg-[#0c831f] hover:text-white transition-colors"
        >
          <Phone className="size-4" />
        </a>
      </div>

      {/* Step by Step Timeline */}
      <div className="p-4 rounded-3xl bg-white dark:bg-gray-800/90 border border-gray-100 dark:border-gray-800 shadow-xs space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">
          Order Status
        </h3>

        <div className="space-y-4 relative pl-6 border-l-2 border-emerald-500/30">
          {steps.map((st, idx) => {
            const isCompleted = idx <= currentStepIdx;
            const isCurrent = idx === currentStepIdx;
            return (
              <div key={st.key} className="relative">
                <div
                  className={`absolute -left-[31px] top-0.5 size-4 rounded-full border-2 transition-all ${
                    isCompleted
                      ? "bg-[#0c831f] border-white dark:border-gray-900 ring-2 ring-[#0c831f]/20"
                      : "bg-gray-200 dark:bg-gray-700 border-white dark:border-gray-900"
                  }`}
                />
                <div>
                  <h4
                    className={`text-xs font-bold ${
                      isCurrent
                        ? "text-[#0c831f]"
                        : isCompleted
                        ? "text-gray-900 dark:text-white"
                        : "text-gray-400"
                    }`}
                  >
                    {st.title} {isCurrent && "⚡"}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">{st.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Item Summary */}
      <div className="p-4 rounded-3xl bg-white dark:bg-gray-800/90 border border-gray-100 dark:border-gray-800 shadow-xs space-y-2 text-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">
          Items in this Delivery ({activeOrder.items.length})
        </h3>
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {activeOrder.items.map((it) => (
            <div key={it.product.id} className="py-2 flex justify-between items-center">
              <span className="font-medium text-gray-700 dark:text-gray-300">
                {it.qty}x {it.product.name}
              </span>
              <span className="font-bold text-gray-900 dark:text-white">
                ₹{it.product.price * it.qty}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
