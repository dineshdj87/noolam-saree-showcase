"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { MUSE_REELS, MuseReel } from "@/data/catalog";

export default function MuseReelsSection() {
  const [centerIndex, setCenterIndex] = useState(3); // Starts on REEL 04 Pachai Pattu like screenshot 09
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(32);
  const [fullscreenReel, setFullscreenReel] = useState<MuseReel | null>(null);
  const [modalMuted, setModalMuted] = useState(false);

  const total = MUSE_REELS.length;

  useEffect(() => {
    if (!isPlaying || fullscreenReel) return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCenterIndex((c) => (c + 1) % total);
          return 0;
        }
        return prev + 2;
      });
    }, 120);
    return () => clearInterval(timer);
  }, [isPlaying, fullscreenReel, total]);

  const step = (dir: number) => {
    setCenterIndex((c) => (c + dir + total) % total);
    setProgress(0);
  };

  // Show 9 slots centered around centerIndex (-4 to +4) to create the full curved 3D arc
  const arcSlots = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

  return (
    <section
      id="muse-reels"
      className="relative bg-white py-20 sm:py-24 overflow-hidden border-t border-[#f3eee7]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span className="h-[1px] w-7 bg-[#c9963b]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5c534c]">
                THE MUSE REELS
              </span>
            </div>
            <h2 className="text-[40px] sm:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#14110f]">
              Silk,{" "}
              <span className="text-gradient-maroon-gold">in motion.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <p className="max-w-[440px] text-left lg:text-right text-[13.5px] leading-[1.55] text-[#6a625c]">
              Five drapes filmed the way they are lived in — lamp rooms, temple
              lanes, a morning by the sea. Tap the centre reel to watch it full
              screen, with sound.
            </p>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous reel"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dfd7cc] text-[#2b231e] hover:border-[#731222] hover:text-[#731222] transition cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause reels" : "Play reels"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#151210] text-white hover:bg-[#731222] transition cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5 ml-0.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next reel"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dfd7cc] text-[#2b231e] hover:border-[#731222] hover:text-[#731222] transition cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 3D Curved Reel Arc */}
        <div className="relative mt-10 h-[380px] sm:h-[420px] w-full flex items-center justify-center overflow-hidden [perspective:1400px]">
          {/* Subtle Script Watermark */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none opacity-[0.045]">
            <span className="font-serif-brand italic text-[140px] sm:text-[180px] text-[#731222] tracking-tight whitespace-nowrap">
              noolam in motion
            </span>
          </div>

          {arcSlots.map((slotOffset) => {
            const reelIdx =
              (((centerIndex + slotOffset) % total) + total) % total;
            const reel = MUSE_REELS[reelIdx];
            const abs = Math.abs(slotOffset);
            const isCenter = slotOffset === 0;

            const translateX = slotOffset * 215;
            const rotateY = -slotOffset * 13;
            const scale =
              abs === 0 ? 1 : abs === 1 ? 0.89 : abs === 2 ? 0.77 : abs === 3 ? 0.65 : 0.54;
            const zIndex = 40 - abs * 6;
            const opacity =
              abs <= 2 ? 1 : abs === 3 ? 0.82 : 0.55;

            return (
              <div
                key={`slot-${slotOffset}-${reel.id}`}
                onClick={() => {
                  if (isCenter) {
                    setFullscreenReel(reel);
                  } else {
                    setCenterIndex(reelIdx);
                    setProgress(0);
                  }
                }}
                style={{
                  transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                  zIndex,
                  opacity,
                }}
                className={`absolute h-[335px] w-[205px] sm:h-[360px] sm:w-[222px] rounded-[20px] overflow-hidden shadow-[0_22px_45px_rgba(18,12,8,0.22)] transition-all duration-500 ease-out cursor-pointer select-none ${
                  isCenter ? "ring-1 ring-[#d4a349]/40" : ""
                }`}
              >
                <img
                  src={reel.image}
                  alt={reel.title}
                  className={`h-full w-full object-cover transition-transform duration-1000 ${
                    isCenter && isPlaying ? "scale-105" : "scale-100"
                  }`}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${reel.accentGradient}`}
                />

                {/* Top Metadata */}
                <div className="absolute inset-x-3.5 top-3 flex items-center justify-between text-[10px] font-semibold tracking-[0.12em] uppercase text-white/95">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isCenter ? "bg-[#ef4444]" : "bg-[#e2b45a]"
                      }`}
                    />
                    {reel.reelNo}
                  </span>
                  <span className="text-white/85">{reel.duration}</span>
                </div>

                {/* Center Play Circle on Active Reel */}
                {isCenter && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#faf5ec]/95 text-[#17120f] shadow-xl transition-transform duration-200 hover:scale-110">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </div>
                  </div>
                )}

                {/* Bottom Metadata */}
                <div className="absolute inset-x-4 bottom-4 text-white">
                  <p className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#e6be70]">
                    {reel.fabric}
                  </p>
                  <h3 className="mt-0.5 text-[20px] font-bold leading-tight">
                    {reel.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-white/80">
                    {reel.location}
                  </p>

                  {isCenter && (
                    <div className="mt-2.5 h-[2.5px] w-full rounded-full bg-white/25 overflow-hidden">
                      <div
                        style={{ width: `${progress}%` }}
                        className="h-full rounded-full bg-[#e4bc69] transition-all duration-100"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Reel Modal */}
      {fullscreenReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-3xl overflow-hidden bg-[#180d0a] shadow-2xl border border-[#d4a349]/40">
            <img
              src={fullscreenReel.image}
              alt={fullscreenReel.title}
              className="h-full w-full object-cover animate-pulse"
              style={{ animationDuration: "8s" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/45" />

            {/* Top Controls */}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between text-white">
              <span className="rounded-full bg-black/50 px-3 py-1 text-[10.5px] font-semibold tracking-[0.15em] uppercase backdrop-blur">
                ● {fullscreenReel.reelNo} · {fullscreenReel.duration}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setModalMuted((m) => !m)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/75 cursor-pointer"
                >
                  {modalMuted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-[#e5be6d]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setFullscreenReel(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white hover:bg-[#731222] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Bottom Caption */}
            <div className="absolute inset-x-5 bottom-6 text-white">
              <p className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#e6be70]">
                {fullscreenReel.fabric}
              </p>
              <h3 className="mt-1 text-[26px] font-bold">
                {fullscreenReel.title}
              </h3>
              <p className="text-[12.5px] text-white/80">
                {fullscreenReel.location}
              </p>
              <p className="mt-2.5 text-[13px] leading-relaxed text-white/90">
                {fullscreenReel.story}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
