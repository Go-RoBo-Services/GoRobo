import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Header } from "./components/Header";
import { CategoryRail } from "./components/CategoryRail";
import { FlashBanner } from "./components/FlashBanner";
import { ProductGrid } from "./components/ProductGrid";
import { CategoriesTab } from "./components/CategoriesTab";
import { BuzzTab } from "./components/BuzzTab";
import { ProjectsTab } from "./components/ProjectsTab";
import { OrderRadarTab } from "./components/OrderRadarTab";
import { BottomCartBar } from "./components/BottomCartBar";
import { CartDrawer } from "./components/CartDrawer";
import BottomNav from "./components/BottomNav";
import { Smartphone, ExternalLink, Wifi, Battery, Signal } from "lucide-react";

function MainAppShell() {
  const { activeTab, searchQuery } = useApp();

  return (
    <div className="mobile-app-shell flex flex-col overflow-x-hidden min-h-screen bg-gray-50 border-x border-gray-800/10">
      {/* Mobile Top Status Bar Simulation */}
      <div className="bg-emerald-950 text-white px-5 pt-2 pb-1 text-[11px] font-semibold flex items-center justify-between select-none shrink-0">
        <span>09:41</span>
        <div className="w-20 h-4 bg-black rounded-full mx-auto" />
        <div className="flex items-center gap-1.5">
          <Signal className="w-3 h-3" />
          <Wifi className="w-3 h-3" />
          <Battery className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Main Header */}
      <Header />

      {/* Dynamic Tab Body */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {activeTab === "home" && (
          <>
            {!searchQuery && <CategoryRail />}
            {!searchQuery && <FlashBanner />}
            <div className="p-3">
              <ProductGrid />
            </div>
          </>
        )}

        {activeTab === "categories" && <CategoriesTab />}
        {activeTab === "buzz" && <BuzzTab />}
        {activeTab === "projects" && <ProjectsTab />}
        {activeTab === "orders" && <OrderRadarTab />}
      </main>

      {/* Floating Bottom Cart Bar (Zepto/Blinkit style) */}
      <BottomCartBar />

      {/* Bottom Navigation Bar */}
      <BottomNav />

      {/* Slide-Up Cart Drawer */}
      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center py-0 sm:py-6">
        {/* Desktop Device Context Header */}
        <header className="hidden sm:flex items-center justify-between w-full max-w-md px-3 py-2 text-white/80 text-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-white tracking-wide">
              GOROBO INSTANT APP
            </span>
            <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded border border-emerald-500/30 font-mono">
              Zepto/Blinkit UI
            </span>
          </div>
          <div className="flex items-center gap-2 text-white/60 text-[11px]">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile Device Preview</span>
          </div>
        </header>

        {/* Mobile Viewport Container */}
        <div className="w-full max-w-md shadow-2xl sm:rounded-3xl overflow-hidden border border-slate-800">
          <MainAppShell />
        </div>

        {/* Desktop Helper Footer */}
        <footer className="hidden sm:flex items-center justify-between w-full max-w-md px-3 py-2.5 text-slate-400 text-[11px]">
          <span>Port 3001 &bull; Standalone Mobile App</span>
          <a
            href="http://localhost:3000"
            target="_blank"
            rel="noreferrer"
            className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-medium transition-colors"
          >
            <span>Switch to Main Website (Port 3000)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </footer>
      </div>
    </AppProvider>
  );
}
