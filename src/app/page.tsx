"use client";

import React from "react";
import { StoreProvider } from "@/context/StoreContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SixMoodsSection from "@/components/SixMoodsSection";
import TryTheLookSection from "@/components/TryTheLookSection";
import PickASilkSection from "@/components/PickASilkSection";
import TheRackSection from "@/components/TheRackSection";
import MuseFilmSection from "@/components/MuseFilmSection";
import MuseReelsSection from "@/components/MuseReelsSection";
import BridalSection from "@/components/BridalSection";
import {
  TheWeaveFooter,
  GlobalDrawersAndModals,
} from "@/components/DrawersAndFooter";

export default function HomePage() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-white text-[#171311]">
        <Navbar />
        <main>
          <HeroSection />
          <SixMoodsSection />
          <TryTheLookSection />
          <PickASilkSection />
          <TheRackSection />
          <MuseFilmSection />
          <MuseReelsSection />
          <BridalSection />
        </main>
        <TheWeaveFooter />
        <GlobalDrawersAndModals />
      </div>
    </StoreProvider>
  );
}
