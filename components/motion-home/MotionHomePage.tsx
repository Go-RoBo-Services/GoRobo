"use client";

import React from "react";
import { OpenAIAstraHero } from "./OpenAIAstraHero";
import { CategoryMotionExplorer } from "./CategoryMotionExplorer";
import { ProjectEngineeringSection } from "./ProjectEngineeringSection";
import { MarketingStrategySection } from "./MarketingStrategySection";

export function MotionHomePage() {
  return (
    <div className="w-full flex flex-col bg-black">
      {/* GoRobo Cosmic 3D Spiral Galaxy, Cinematic Player & Hardware Sourcing Architecture */}
      <OpenAIAstraHero />

      {/* Interactive Hardware Subsystems Explorer */}
      <CategoryMotionExplorer />

      {/* Interactive Engineering Project Lab: Drones, Autonomous Rovers & 3D Prototyping */}
      <ProjectEngineeringSection />

      {/* 4-Pillar Strategic Hardware Sourcing Showcase */}
      <MarketingStrategySection />
    </div>
  );
}
