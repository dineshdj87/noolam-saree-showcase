"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import TickerStrip from "./TickerStrip";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-[680px] w-full flex flex-col justify-end overflow-hidden bg-[#1e0b0a]"
    >
      {/* Full-bleed Showroom Backdrop */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-showroom.jpg"
          alt="NOOLAM Kanchipuram Silk Heritage Showroom"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        {/* Warm atmospheric left vignette for crisp readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(20,7,5,0.82) 0%, rgba(28,11,8,0.55) 45%, rgba(20,9,7,0.18) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(18,7,5,0.45) 0%, rgba(18,7,5,0) 35%, rgba(20,6,8,0.72) 100%)",
          }}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-10 pt-36 pb-12 sm:pb-16">
        <div className="max-w-[680px]">
          {/* Heritage Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d4a349]/55 bg-[#2a130b]/70 px-4 py-1.5 backdrop-blur-md mb-5">
            <span className="h-2 w-2 rounded-full bg-[#e1b55d]" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#f6e8ce]">
              KANCHIPURAM · PURE ZARI · HANDWOVEN SILK
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-[46px] sm:text-[64px] lg:text-[74px] font-extrabold tracking-[-0.03em] leading-[1.03] text-white drop-shadow-[0_6px_26px_rgba(0,0,0,0.45)]">
            Woven for the Divine.
          </h1>

          {/* Subtitle */}
          <p className="mt-4 max-w-[540px] text-[15px] sm:text-[17px] leading-[1.55] text-white/90 font-normal">
            NOOLAM brings the temple looms of Kanchipuram home: Kanjivaram silk
            in heritage colours, bordered in real zari and finished by hand.
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#try-the-look"
              className="group inline-flex items-center gap-3.5 rounded-full bg-[#771424] border border-[#d4a349]/75 pl-6 pr-2 py-2 text-[14px] font-semibold text-white shadow-[0_12px_30px_rgba(115,18,34,0.45)] hover:bg-[#8d192b] transition-all duration-200"
            >
              <span>Try the Look</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#771424] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href="#the-rack"
              className="group inline-flex items-center gap-3.5 rounded-full bg-white pl-6 pr-2 py-2 text-[14px] font-semibold text-[#1b1411] shadow-[0_12px_30px_rgba(0,0,0,0.22)] hover:bg-[#faf5ec] transition-all duration-200"
            >
              <span>Browse the Rack</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5e7dc] text-[#771424] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Ticker */}
      <div className="relative z-10 w-full">
        <TickerStrip />
      </div>
    </section>
  );
}
