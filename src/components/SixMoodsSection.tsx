"use client";

import React from "react";
import { SIX_MOODS } from "@/data/catalog";

function GopuramArchCard({
  item,
}: {
  item: (typeof SIX_MOODS)[number];
}) {
  return (
    <a
      href={item.targetSection}
      className="group flex flex-col items-center focus:outline-none"
    >
      <div className="relative w-full max-w-[186px] pt-6 transition-all duration-300 ease-out group-hover:-translate-y-2">
        {/* Golden Kalash Finial at Apex */}
        <svg
          viewBox="0 0 28 32"
          className="absolute left-1/2 top-0 z-20 h-7 w-6 -translate-x-1/2 text-[#b88934] transition-transform duration-300 group-hover:scale-110"
          fill="currentColor"
        >
          <circle cx="14" cy="4" r="1.7" />
          <path d="M14 6.5C15.8 9.2 16.4 11.4 14 14.5C11.6 11.4 12.2 9.2 14 6.5Z" />
          <ellipse cx="14" cy="17.5" rx="4.2" ry="2.6" />
          <rect x="9.5" y="21" width="9" height="2" rx="1" />
          <path d="M11 23.5H17L15.8 29H12.2L11 23.5Z" />
        </svg>

        {/* Temple Arch Frame + Clipped Image */}
        <div className="relative aspect-[190/268] w-full transition-all duration-300 group-hover:drop-shadow-[0_18px_28px_rgba(196,144,53,0.28)]">
          <svg
            viewBox="0 0 200 280"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={`arch-clip-${item.id}`}>
                {/* Stepped Gopuram Arch Silhouette */}
                <path d="M100 6 C112 28 134 44 166 56 L166 76 L184 76 L184 96 L194 96 L194 274 L6 274 L6 96 L16 96 L16 76 L34 76 L34 56 C66 44 88 28 100 6 Z" />
              </clipPath>
              <linearGradient
                id={`gold-border-${item.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#d7ac57" />
                <stop offset="50%" stopColor="#9d6d24" />
                <stop offset="100%" stopColor="#e2bc6b" />
              </linearGradient>
            </defs>

            {/* Soft drop shadow backdrop */}
            <path
              d="M100 6 C112 28 134 44 166 56 L166 76 L184 76 L184 96 L194 96 L194 274 L6 274 L6 96 L16 96 L16 76 L34 76 L34 56 C66 44 88 28 100 6 Z"
              fill="#f7f3ec"
            />

            {/* Clipped Saree Portrait */}
            <image
              href={item.image}
              x="4"
              y="4"
              width="192"
              height="272"
              preserveAspectRatio="xMidYMin slice"
              clipPath={`url(#arch-clip-${item.id})`}
              className="transition-transform duration-500 group-hover:scale-[1.04]"
              style={{ transformOrigin: "100px 140px" }}
            />

            {/* Subtle inner gold rim */}
            <path
              d="M100 12 C111 32 132 47 161 58 L161 78 L179 78 L179 98 L189 98 L189 269 L11 269 L11 98 L21 98 L21 78 L39 78 L39 58 C68 47 89 32 100 12 Z"
              fill="none"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1.2"
            />

            {/* Outer Golden Gopuram Border */}
            <path
              d="M100 6 C112 28 134 44 166 56 L166 76 L184 76 L184 96 L194 96 L194 274 L6 274 L6 96 L16 96 L16 76 L34 76 L34 56 C66 44 88 28 100 6 Z"
              fill="none"
              stroke={`url(#gold-border-${item.id})`}
              strokeWidth="2.4"
            />
          </svg>
        </div>
      </div>

      {/* Mood Label */}
      <span className="mt-3.5 text-center text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#1e1916] group-hover:text-[#731222] transition-colors">
        {item.title}
      </span>
    </a>
  );
}

export default function SixMoodsSection() {
  return (
    <section id="archive" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1.5px] w-7 bg-[#c9963b]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5c534c]">
                THE NOOLAM ARCHIVE
              </span>
            </div>
            <h2 className="text-[36px] sm:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#14110f]">
              Six Moods.{" "}
              <span className="text-gradient-maroon-gold">
                Timeless Drapes
              </span>
            </h2>
          </div>

          <p className="max-w-[330px] text-left lg:text-right text-[14px] leading-[1.6] text-[#6d655f]">
            Woven by hand, worn for a lifetime. Six silk stories, from quiet
            mornings to festive evenings.
          </p>
        </div>

        {/* Six Gopuram Arch Windows */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-5 gap-y-8">
          {SIX_MOODS.map((mood) => (
            <GopuramArchCard key={mood.id} item={mood} />
          ))}
        </div>
      </div>
    </section>
  );
}
