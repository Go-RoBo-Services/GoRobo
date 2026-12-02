import React from "react";
import { Plane, Bot, Cpu, Plus, Check } from "lucide-react";
import { useApp } from "../context/AppContext";

export const ProjectsTab: React.FC = () => {
  const { addToCart, products } = useApp();

  const kits = [
    {
      id: "drone-fpv-kit",
      title: "DIY FPV Racing Quadcopter Kit",
      subtitle: "Full 4-motor racing drone with SimonK ESCs & 1045 props",
      badge: "⚡ 15 MIN DISPATCH",
      accent: "from-sky-600 to-indigo-700",
      icon: <Plane className="size-6 text-white" />,
      parts: [
        "F450 Glass Fiber Quadcopter Frame",
        "4x A2212 1000KV BLDC Motors",
        "4x 30A SimonK ESCs",
        "2x 1045 Propeller Pairs (CW + CCW)",
        "XT60 High Current Power Rail",
      ],
      price: 2450,
      mrp: 3200,
    },
    {
      id: "autonomous-rover-kit",
      title: "Autonomous Obstacle-Avoidance Rover Kit",
      subtitle: "Dual BO Motors, L298N Driver, HC-SR04 & SG90 pan-tilt",
      badge: "⚡ 10 MIN DISPATCH",
      accent: "from-purple-600 to-pink-700",
      icon: <Bot className="size-6 text-white" />,
      parts: [
        "2WD Acrylic Robot Chassis + 2x Wheels",
        "L298N Dual H-Bridge Motor Driver",
        "HC-SR04 Ultrasonic Distance Sensor",
        "SG90 Micro Servo (Pan-Tilt Radar Mount)",
        "18650 Battery Holder + Switch",
      ],
      price: 1180,
      mrp: 1650,
    },
    {
      id: "iot-smart-garden",
      title: "IoT Smart Garden & Weather Node Kit",
      subtitle: "ESP32 WiFi + Soil Moisture + DHT11 + 5V Relay Submersible",
      badge: "⚡ 10 MIN DISPATCH",
      accent: "from-emerald-600 to-teal-700",
      icon: <Cpu className="size-6 text-white" />,
      parts: [
        "ESP32 NodeMCU WiFi + BLE Dual-Core",
        "Capacitive Anti-Corrosion Soil Sensor",
        "DHT11 Temp & Humidity Module",
        "1-Channel 5V Optocoupler Relay",
        "Mini 5V Submersible Water Pump",
      ],
      price: 890,
      mrp: 1250,
    },
  ];

  const handleAddKit = (kit: (typeof kits)[0]) => {
    // Add primary kit representative
    const baseProduct = products.find((p) => p.price > 300) || products[0];
    addToCart({
      ...baseProduct,
      id: kit.id,
      name: kit.title,
      price: kit.price,
      mrp: kit.mrp,
      unit: "1 complete project kit",
    });
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-black text-gray-900 dark:text-white">
            Instant Engineering Project Kits
          </h2>
          <p className="text-xs text-gray-500">
            Pre-assembled Bill of Materials (BOM) delivered in minutes
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {kits.map((k) => (
          <div
            key={k.id}
            className="rounded-3xl bg-white dark:bg-gray-800/90 border border-gray-100 dark:border-gray-700/80 p-4 shadow-sm space-y-3"
          >
            {/* Header */}
            <div className={`p-4 rounded-2xl bg-gradient-to-r ${k.accent} text-white flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-white/20 flex items-center justify-center">
                  {k.icon}
                </div>
                <div>
                  <span className="text-[9px] font-black uppercase tracking-wider bg-black/30 px-2 py-0.5 rounded-full inline-block mb-1">
                    {k.badge}
                  </span>
                  <h3 className="text-sm font-black leading-snug">{k.title}</h3>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-600 dark:text-gray-300">
              {k.subtitle}
            </p>

            {/* Included components bullet list */}
            <div className="p-3 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-800 space-y-1.5 text-xs">
              <span className="text-[10px] font-extrabold uppercase text-gray-400 block mb-1">
                Included in 10-Min Box:
              </span>
              {k.parts.map((p, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-gray-700 dark:text-gray-300">
                  <Check className="size-3 text-[#0c831f] shrink-0" />
                  <span>{p}</span>
                </div>
              ))}
            </div>

            {/* Pricing & Add Kit Button */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-base font-black text-gray-900 dark:text-white">
                    ₹{k.price}
                  </span>
                  <span className="text-xs text-gray-400 line-through">
                    ₹{k.mrp}
                  </span>
                </div>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                  Save ₹{k.mrp - k.price} on bundle
                </span>
              </div>

              <button
                onClick={() => handleAddKit(k)}
                className="flex items-center gap-1.5 rounded-xl bg-[#0c831f] hover:bg-emerald-700 text-white font-black text-xs px-4 py-2.5 shadow-md shadow-emerald-950/20 active:scale-95 transition-all cursor-pointer"
              >
                <Plus className="size-4" />
                <span>Add Kit to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

