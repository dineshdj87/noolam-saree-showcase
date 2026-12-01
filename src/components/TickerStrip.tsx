"use client";

import React from "react";
import { TICKER_ITEMS } from "@/data/catalog";

export default function TickerStrip({ className = "" }: { className?: string }) {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className={`w-full overflow-hidden bg-[#2b0910] border-y border-[#d4a349]/25 py-2.5 select-none ${className}`}
    >
      <div className="animate-marquee flex items-center whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center">
            <span className="text-[#d9ad5b] text-[10px] mx-3.5">◆</span>
            <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#e4be6d] mr-2">
              {item.label}
            </span>
            <span className="text-[12px] text-[#f4ebe0]/90 font-normal">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
