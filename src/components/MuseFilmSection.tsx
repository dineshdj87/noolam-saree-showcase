"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { MUSE_LEFT_PHOTOS, MUSE_RIGHT_PHOTOS } from "@/data/catalog";

export default function MuseFilmSection() {
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggleSound = () => {
    if (!soundOn) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!audioCtxRef.current) {
          const ctx = new AudioCtx();
          const master = ctx.createGain();
          master.gain.value = 0.06;
          master.connect(ctx.destination);

          // Warm heritage tanpura drone (Sa - Pa - Sa)
          const freqs = [130.81, 196.0, 261.63];
          freqs.forEach((f, idx) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = idx === 1 ? "triangle" : "sine";
            osc.frequency.value = f;
            g.gain.value = idx === 0 ? 0.45 : 0.25;
            osc.connect(g);
            g.connect(master);
            osc.start();
          });

          audioCtxRef.current = ctx;
          gainRef.current = master;
        } else if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        if (gainRef.current) {
          gainRef.current.gain.setTargetAtTime(
            0.06,
            audioCtxRef.current.currentTime,
            0.2
          );
        }
      } catch {
        // Audio fallback if blocked
      }
      setSoundOn(true);
    } else {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(
          0,
          audioCtxRef.current.currentTime,
          0.15
        );
      }
      setSoundOn(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const leftFeed = [...MUSE_LEFT_PHOTOS, ...MUSE_LEFT_PHOTOS];
  const rightFeed = [...MUSE_RIGHT_PHOTOS, ...MUSE_RIGHT_PHOTOS];

  return (
    <section
      id="the-muse"
      className="relative bg-white py-20 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Vertical Scrolling Column */}
          <div className="hidden lg:block lg:col-span-2 relative h-[540px] overflow-hidden">
            <div className="animate-col-up flex flex-col gap-4">
              {leftFeed.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="overflow-hidden rounded-2xl border border-[#eee7de] shadow-sm aspect-[3/4]"
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/80 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent" />
          </div>

          {/* Center 16:9 Brand Film */}
          <div className="lg:col-span-8 flex flex-col items-center">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="h-[1px] w-7 bg-[#c9963b]" />
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#c29743]">
                  THE MUSE FILM
                </span>
              </div>
              <h2 className="text-[40px] sm:text-[54px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#14110f]">
                Feel the{" "}
                <span className="text-gradient-maroon-gold">drape</span>
              </h2>
            </div>

            {/* Thin Gold Frame with Corner Brackets */}
            <div className="relative w-full max-w-[800px] p-3">
              {/* Outer 4 Corner L-Brackets */}
              <span className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l-[1.5px] border-t-[1.5px] border-[#b78935]" />
              <span className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r-[1.5px] border-t-[1.5px] border-[#b78935]" />
              <span className="pointer-events-none absolute left-0 bottom-0 h-5 w-5 border-l-[1.5px] border-b-[1.5px] border-[#b78935]" />
              <span className="pointer-events-none absolute right-0 bottom-0 h-5 w-5 border-r-[1.5px] border-b-[1.5px] border-[#b78935]" />

              <div className="rounded-xl border border-[#d4a349]/55 p-2 bg-white shadow-[0_22px_60px_rgba(24,14,8,0.12)]">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#1d110d]">
                  {/* Living Cinematic Ken Burns Still */}
                  <img
                    src="/images/muse-film-still.jpg"
                    alt="NOOLAM Brand Film — Feel the drape"
                    className={`h-full w-full object-cover transition-transform duration-[12000ms] ease-in-out ${
                      soundOn ? "scale-110" : "scale-[1.03]"
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

                  {/* Sound Off / On Pill */}
                  <button
                    type="button"
                    onClick={toggleSound}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-white backdrop-blur-md hover:bg-black/75 transition cursor-pointer"
                  >
                    {soundOn ? (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#e4be6d]" />
                        <span>SOUND ON</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-white/80" />
                        <span>SOUND OFF</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Purchase CTA */}
            <a
              href="#the-rack"
              className="group mt-7 inline-flex items-center gap-3.5 rounded-full bg-[#771424] pl-6 pr-2 py-2 text-[14px] font-semibold text-white shadow-[0_14px_34px_rgba(196,144,53,0.32)] hover:bg-[#8f192d] transition"
            >
              <span>Purchase the Collection</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#771424] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </div>

          {/* Right Vertical Scrolling Column (opposite direction) */}
          <div className="hidden lg:block lg:col-span-2 relative h-[540px] overflow-hidden">
            <div className="animate-col-down flex flex-col gap-4">
              {rightFeed.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="overflow-hidden rounded-2xl border border-[#eee7de] shadow-sm aspect-[3/4]"
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/80 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
