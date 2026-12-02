import { Product, Category, Address } from "../types";

export const CATEGORIES: Category[] = [
  { id: "all", name: "All Components", icon: "⚡", color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30", itemCount: 6960 },
  { id: "mcu", name: "Dev Boards & MCUs", icon: "🧠", color: "bg-blue-500/10 text-blue-600 border-blue-500/30", itemCount: 1449 },
  { id: "sensors", name: "Sensors & Detectors", icon: "👁️", color: "bg-cyan-500/10 text-cyan-600 border-cyan-500/30", itemCount: 2339 },
  { id: "motors", name: "Motors & Drivers", icon: "⚙️", color: "bg-purple-500/10 text-purple-600 border-purple-500/30", itemCount: 286 },
  { id: "drone", name: "Drones & ESCs", icon: "🛸", color: "bg-amber-500/10 text-amber-600 border-amber-500/30", itemCount: 1157 },
  { id: "power", name: "Batteries & BMS", icon: "🔋", color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30", itemCount: 245 },
  { id: "tools", name: "Tools & Prototyping", icon: "🔧", color: "bg-orange-500/10 text-orange-600 border-orange-500/30", itemCount: 1406 },
  { id: "3dprint", name: "3D Printing & CNC", icon: "🖨️", color: "bg-rose-500/10 text-rose-600 border-rose-500/30", itemCount: 78 },
];

export function mapSiteCategory(name: string, cat: string): string {
  const s = (name + " " + cat).toLowerCase();
  if (
    s.includes("esp32") ||
    s.includes("arduino") ||
    s.includes("microcontroller") ||
    s.includes("arm") ||
    s.includes("stm32") ||
    s.includes("raspberry") ||
    s.includes("dev board") ||
    s.includes("development board") ||
    s.includes("iot dev")
  ) {
    return "mcu";
  }
  if (
    s.includes("sensor") ||
    s.includes("detector") ||
    s.includes("imu") ||
    s.includes("gyro") ||
    s.includes("accelerometer") ||
    s.includes("encoder") ||
    s.includes("gas") ||
    s.includes("optical") ||
    s.includes("pressure") ||
    s.includes("humidity") ||
    s.includes("temperature") ||
    s.includes("pir")
  ) {
    return "sensors";
  }
  if (
    s.includes("drone") ||
    s.includes("esc") ||
    s.includes("flight controller") ||
    s.includes("fpv") ||
    s.includes("propeller") ||
    s.includes("telemetry") ||
    s.includes("quadcopter")
  ) {
    return "drone";
  }
  if (
    s.includes("motor") ||
    s.includes("servo") ||
    s.includes("stepper") ||
    s.includes("driver") ||
    s.includes("actuator") ||
    s.includes("gear")
  ) {
    return "motors";
  }
  if (
    s.includes("battery") ||
    s.includes("lipo") ||
    s.includes("bms") ||
    s.includes("power") ||
    s.includes("charger") ||
    s.includes("cell")
  ) {
    return "power";
  }
  if (
    s.includes("3d print") ||
    s.includes("filament") ||
    s.includes("cnc") ||
    s.includes("nozzle") ||
    s.includes("extruder")
  ) {
    return "3dprint";
  }
  return "tools";
}

export function transformSiteProduct(siteItem: any): Product {
  const price = Number(siteItem.price) || 0;
  const mrp = siteItem.mrp ? Number(siteItem.mrp) : Math.round(price * 1.25);
  const category = mapSiteCategory(siteItem.name || "", siteItem.category || "");

  return {
    id: String(siteItem.id),
    name: String(siteItem.name),
    category,
    rawCategory: siteItem.category,
    price,
    mrp,
    image: siteItem.image || "/images/products/_placeholder.svg",
    unit: siteItem.unit || "1 unit",
    deliveryTimeMins: 10,
    inStock: siteItem.inStock !== false,
    rating: Number((4.6 + ((siteItem.id.charCodeAt(0) || 65) % 4) * 0.1).toFixed(1)),
    reviewsCount: 30 + ((siteItem.id.length * 17) % 350),
    description: siteItem.description || siteItem.name,
    badge: price > 1000 ? "⭐ Pro Gear" : "⚡ 10 MINS",
  };
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "esp32-nodemcu",
    name: "ESP32 NodeMCU WiFi + BLE Dual-Core Dev Board",
    category: "mcu",
    price: 349,
    mrp: 450,
    image: "/images/products/esp32-nodemcu.png",
    unit: "1 unit (30 pins)",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.9,
    reviewsCount: 320,
    description: "High performance dual-core 240MHz microcontroller with integrated 2.4GHz WiFi and Bluetooth 4.2 LE.",
    badge: "🔥 Bestseller",
  },
  {
    id: "arduino-uno-r3",
    name: "Arduino Uno R3 ATmega328P with USB Cable",
    category: "mcu",
    price: 420,
    mrp: 550,
    image: "/images/products/arduino-uno-r3.png",
    unit: "1 board + cable",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.8,
    reviewsCount: 450,
    description: "The gold standard prototyping board for engineering students and hobbyists.",
    badge: "⚡ 10 MINS",
  },
  {
    id: "esp32-cam-ov2640",
    name: "ESP32-CAM Board with OV2640 2MP Camera Module",
    category: "mcu",
    price: 490,
    mrp: 650,
    image: "/images/products/esp32-cam.png",
    unit: "1 board + camera",
    deliveryTimeMins: 12,
    inStock: true,
    rating: 4.7,
    reviewsCount: 198,
    description: "Compact wireless camera module for edge AI face recognition and video surveillance.",
    badge: "AI Vision",
  },
  {
    id: "raspberry-pi-pico",
    name: "Raspberry Pi Pico RP2040 Dual-Core ARM Board",
    category: "mcu",
    price: 380,
    mrp: 450,
    image: "/images/products/raspberry-pi-pico.png",
    unit: "1 unit",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.9,
    reviewsCount: 240,
    description: "Ultra-low-power dual-core Cortex M0+ processor running at 133MHz.",
  },
  {
    id: "hc-sr04-ultrasonic",
    name: "HC-SR04 Ultrasonic Distance Sensor (2cm - 400cm)",
    category: "sensors",
    price: 65,
    mrp: 95,
    image: "/images/products/hc-sr04.png",
    unit: "1 sensor",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.8,
    reviewsCount: 520,
    description: "Accurate non-contact ultrasonic distance detection for obstacle avoidance robots.",
    badge: "⚡ 10 MINS",
  },
  {
    id: "mpu-6050-gyro",
    name: "MPU-6050 3-Axis Gyroscope + 3-Axis Accelerometer",
    category: "sensors",
    price: 120,
    mrp: 180,
    image: "/images/products/mpu-6050.png",
    unit: "1 module",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.9,
    reviewsCount: 310,
    description: "6-DoF motion tracking sensor with integrated Digital Motion Processor (DMP).",
  },
  {
    id: "dht11-sensor",
    name: "DHT11 Digital Temperature & Humidity Sensor",
    category: "sensors",
    price: 85,
    mrp: 120,
    image: "/images/products/dht11.png",
    unit: "1 module",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.7,
    reviewsCount: 280,
    description: "Calibrated digital signal output for weather stations and greenhouse telemetry.",
  },
  {
    id: "soil-moisture-sensor",
    name: "Capacitive Soil Moisture Sensor Module (Anti-Corrosion)",
    category: "sensors",
    price: 55,
    mrp: 80,
    image: "/images/products/soil-moisture.png",
    unit: "1 probe + cable",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.8,
    reviewsCount: 160,
    description: "Corrosion-resistant analog output for smart agriculture and automated plant irrigation.",
  },
  {
    id: "sg90-micro-servo",
    name: "TowerPro SG90 9g Micro Servo Motor (180° Rotation)",
    category: "motors",
    price: 95,
    mrp: 140,
    image: "/images/products/sg90-servo.png",
    unit: "1 motor + 3 horns",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.9,
    reviewsCount: 640,
    description: "Lightweight 9-gram servo delivering 1.8 kg-cm torque. Essential for robotic arms & pan-tilt cameras.",
    badge: "🔥 Superfast",
  },
  {
    id: "n20-micro-gear-motor",
    name: "N20 Micro Metal Gear Motor (6V 300 RPM)",
    category: "motors",
    price: 135,
    mrp: 195,
    image: "/images/products/n20-motor.png",
    unit: "1 motor with metal gearbox",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.9,
    reviewsCount: 195,
    description: "High torque all-metal micro gear motor for mini sumo robots, smart locks, and precision mechanisms.",
    badge: "⚡ 10 MINS",
  },
  {
    id: "mg996r-metal-servo",
    name: "MG996R High Torque Metal Gear Servo Motor",
    category: "motors",
    price: 340,
    mrp: 480,
    image: "/images/products/mg996r.png",
    unit: "1 metal servo",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.8,
    reviewsCount: 220,
    description: "Heavy duty 11 kg-cm torque all-metal gears for biped robots and heavy RC steerings.",
  },
  {
    id: "l298n-dual-driver",
    name: "L298N Dual H-Bridge DC & Stepper Motor Driver",
    category: "motors",
    price: 140,
    mrp: 200,
    image: "/images/products/l298n-driver.png",
    unit: "1 board",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.9,
    reviewsCount: 410,
    description: "Controls speed and direction of 2 DC motors up to 2A per channel with 5V onboard regulator.",
  },
  {
    id: "bo-motor-wheel-pair",
    name: "Dual Shaft BO Motors (300 RPM) + Wheels Pair",
    category: "motors",
    price: 110,
    mrp: 160,
    image: "/images/products/bo-motor.png",
    unit: "2 motors + 2 wheels",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.8,
    reviewsCount: 380,
    description: "Ready-to-run drive train for line follower and Bluetooth smart robot cars.",
  },
  {
    id: "a2212-bldc-motor",
    name: "A2212 1000KV Brushless Motor for Quadcopters",
    category: "drone",
    price: 340,
    mrp: 450,
    image: "/images/products/1000kv-bldc.png",
    unit: "1 motor + prop adapter",
    deliveryTimeMins: 12,
    inStock: true,
    rating: 4.9,
    reviewsCount: 190,
    description: "High-thrust brushless outrunner motor for 450mm drone frames and FPV quadcopters.",
    badge: "FPV Ready",
  },
  {
    id: "30a-simonk-esc",
    name: "30A Brushless ESC with 5V 2A BEC (SimonK)",
    category: "drone",
    price: 260,
    mrp: 350,
    image: "/images/products/30a-esc.png",
    unit: "1 ESC",
    deliveryTimeMins: 12,
    inStock: true,
    rating: 4.8,
    reviewsCount: 175,
    description: "Pre-flashed high-frequency firmware for instant throttle response and stability.",
  },
  {
    id: "f450-drone-frame",
    name: "F450 Quadcopter Drone Frame with Integrated PCB",
    category: "drone",
    price: 490,
    mrp: 650,
    image: "/images/products/f450-frame.png",
    unit: "1 frame kit + landing gear",
    deliveryTimeMins: 15,
    inStock: true,
    rating: 4.8,
    reviewsCount: 130,
    description: "Ultra-durable glass fiber center plate with power distribution board built-in.",
  },
  {
    id: "1045-props-pair",
    name: "1045 (10x4.5) Propellers Pair (1 CW + 1 CCW)",
    category: "drone",
    price: 85,
    mrp: 130,
    image: "/images/products/1045-props.png",
    unit: "2 props + adapter rings",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.7,
    reviewsCount: 290,
    description: "Balanced nylon propellers engineered for maximum lift and minimal vibration.",
  },
  {
    id: "18650-li-ion-cell",
    name: "Samsung/LG 18650 3.7V 2600mAh Li-ion Battery",
    category: "power",
    price: 180,
    mrp: 240,
    image: "/images/products/18650-battery.png",
    unit: "1 rechargeable cell",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.9,
    reviewsCount: 510,
    description: "Grade-A tested high-capacity lithium-ion cell with stable discharge voltage curve.",
    badge: "⚡ 10 MINS",
  },
  {
    id: "tp4056-type-c-charger",
    name: "TP4056 1A Type-C Li-ion Charging Module + Protection",
    category: "power",
    price: 35,
    mrp: 60,
    image: "/images/products/tp4056.png",
    unit: "1 module",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.9,
    reviewsCount: 430,
    description: "Direct USB-C battery charging module with over-discharge and short circuit protection.",
  },
  {
    id: "solderless-breadboard",
    name: "830-Point Solderless Breadboard (MB-102)",
    category: "tools",
    price: 95,
    mrp: 140,
    image: "/images/products/breadboard.png",
    unit: "1 breadboard",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.8,
    reviewsCount: 370,
    description: "Transparent standard pitch breadboard with color power rails for easy circuit hookups.",
  },
  {
    id: "jumper-wires-bundle",
    name: "65-Piece Flexible Breadboard Jumper Wires",
    category: "tools",
    price: 80,
    mrp: 110,
    image: "/images/products/jumper-wires.png",
    unit: "65 pcs assorted",
    deliveryTimeMins: 10,
    inStock: true,
    rating: 4.9,
    reviewsCount: 480,
    description: "Male-to-male multi-colored stranded copper jumper leads in various lengths.",
  },
];

export const SAVED_ADDRESSES: Address[] = [
  {
    id: "iitm",
    label: "Lab / Campus",
    addressLine: "Centre for Innovation (CFI), Mech Engg Dept",
    area: "IIT Madras, Guindy",
    city: "Chennai",
    pincode: "600036",
    etaMins: 10,
  },
  {
    id: "annanagar",
    label: "Home / Lab",
    addressLine: "Flat 4B, Shanthi Colony, 4th Avenue",
    area: "Anna Nagar West",
    city: "Chennai",
    pincode: "600040",
    etaMins: 8,
  },
  {
    id: "srm",
    label: "College Hostel",
    addressLine: "Tech Park Block C, Room 304",
    area: "SRM University, Kattankulathur",
    city: "Chennai",
    pincode: "603203",
    etaMins: 15,
  },
];
