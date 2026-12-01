"use client";

import React, { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Plus,
  ShoppingCart,
} from "lucide-react";
import { TRY_THE_LOOKS, LookPiece } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

function formatINR(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}

function PieceThumbnail({
  piece,
  index,
}: {
  piece: LookPiece;
  index: number;
}) {
  return (
    <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg border border-[#e7dfd6] bg-[#faf6f0] flex items-center justify-center">
      <span className="absolute left-1 top-0.5 z-10 text-[9px] font-semibold text-[#8c8177]">
        {index + 1}
      </span>
      {piece.kind === "saree" || piece.kind === "blouse" ? (
        <img
          src={piece.image}
          alt={piece.name}
          className={`h-full w-full ${
            piece.kind === "blouse" ? "object-contain p-1" : "object-cover object-top"
          }`}
        />
      ) : piece.kind === "choker" ? (
        <svg viewBox="0 0 48 48" className="h-9 w-9 text-[#c49234]" fill="none">
          <path
            d="M10 14C10 25 16 31 24 31C32 31 38 25 38 14"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="34" r="3.5" fill="#9E2135" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="17" cy="31" r="2" fill="currentColor" />
          <circle cx="31" cy="31" r="2" fill="currentColor" />
        </svg>
      ) : piece.kind === "jhumkas" ? (
        <svg viewBox="0 0 48 48" className="h-9 w-9 text-[#c49234]" fill="none">
          <circle cx="16" cy="14" r="3" fill="currentColor" />
          <path d="M10 26C10 20 22 20 22 26H10Z" fill="currentColor" />
          <circle cx="12" cy="29" r="1.3" fill="#EAE2D6" />
          <circle cx="16" cy="29.5" r="1.3" fill="#EAE2D6" />
          <circle cx="20" cy="29" r="1.3" fill="#EAE2D6" />
          <circle cx="32" cy="14" r="3" fill="currentColor" />
          <path d="M26 26C26 20 38 20 38 26H26Z" fill="currentColor" />
          <circle cx="28" cy="29" r="1.3" fill="#EAE2D6" />
          <circle cx="32" cy="29.5" r="1.3" fill="#EAE2D6" />
          <circle cx="36" cy="29" r="1.3" fill="#EAE2D6" />
        </svg>
      ) : piece.kind === "ottiyanam" ? (
        <svg viewBox="0 0 48 48" className="h-9 w-9 text-[#c49234]" fill="none">
          <path
            d="M6 22C12 27 36 27 42 22"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect x="20" y="21" width="8" height="6" rx="2" fill="#9E2135" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="13" cy="24.5" r="1.8" fill="currentColor" />
          <circle cx="35" cy="24.5" r="1.8" fill="currentColor" />
        </svg>
      ) : (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
          <ellipse cx="24" cy="17" rx="12" ry="4" stroke="#c49234" strokeWidth="2.8" />
          <ellipse cx="24" cy="21.5" rx="12" ry="4" stroke="#b94c6b" strokeWidth="2.8" />
          <ellipse cx="24" cy="26" rx="12" ry="4" stroke="#c49234" strokeWidth="2.8" />
          <ellipse cx="24" cy="30.5" rx="12" ry="4" stroke="#b94c6b" strokeWidth="2.8" />
        </svg>
      )}
    </div>
  );
}

export default function TryTheLookSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { addToBag, addBundleToBag, toggleWishlist, isWishlisted } = useStore();
  const dragStartX = useRef<number | null>(null);
  const dragging = useRef(false);

  const total = TRY_THE_LOOKS.length;
  const currentLook = TRY_THE_LOOKS[activeIndex];

  const bundleRawTotal = currentLook.pieces.reduce((s, p) => s + p.price, 0);
  const bundleDiscountTotal = Math.round(bundleRawTotal * 0.9);

  const goTo = (idx: number) => {
    const wrapped = ((idx % total) + total) % total;
    setActiveIndex(wrapped);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    dragging.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    if (Math.abs(e.clientX - dragStartX.current) > 36) {
      dragging.current = true;
      const dir = e.clientX < dragStartX.current ? 1 : -1;
      goTo(activeIndex + dir);
      dragStartX.current = null;
    }
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
  };

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const allWishlisted = currentLook.pieces.every((p) => isWishlisted(p.id));

  return (
    <section
      id="try-the-look"
      className="bg-white py-16 sm:py-24 overflow-hidden border-t border-[#f3eee7]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left / Main Stage */}
          <div className="lg:col-span-8 xl:col-span-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-[1.5px] w-7 bg-[#c9963b]" />
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5c534c]">
                  STYLED HEAD TO TOE
                </span>
              </div>
              <h2 className="text-[38px] sm:text-[50px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#14110f]">
                Try the <span className="text-[#731222]">Look.</span>
              </h2>
              <p className="mt-2 text-[14.5px] text-[#6a625c]">
                Eight looks, styled head to toe. Tap a look to see the pieces
              </p>
            </div>

            {/* White Stage Drag/Click Carousel */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="relative mt-4 h-[430px] sm:h-[510px] w-full select-none cursor-grab active:cursor-grabbing overflow-hidden"
            >
              {TRY_THE_LOOKS.map((look, idx) => {
                const offset = getOffset(idx);
                const abs = Math.abs(offset);
                if (abs > 3) return null;

                const translateX = offset * 215;
                const scale =
                  offset === 0 ? 1.02 : abs === 1 ? 0.84 : abs === 2 ? 0.68 : 0.56;
                const blur =
                  offset === 0 ? 0 : abs === 1 ? 1.6 : abs === 2 ? 4 : 6;
                const opacity =
                  offset === 0 ? 1 : abs === 1 ? 0.92 : abs === 2 ? 0.55 : 0.28;
                const zIndex = 30 - abs * 6;

                return (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => {
                      if (!dragging.current && offset !== 0) {
                        goTo(idx);
                      }
                    }}
                    aria-label={`Select look ${look.title}`}
                    style={{
                      transform: `translateX(calc(-50% + ${translateX}px)) scale(${scale})`,
                      filter: `blur(${blur}px)`,
                      opacity,
                      zIndex,
                    }}
                    className="absolute left-1/2 bottom-2 top-2 w-[230px] sm:w-[270px] transition-all duration-500 ease-out focus:outline-none flex items-end justify-center"
                  >
                    <img
                      src={look.modelImage}
                      alt={look.title}
                      draggable={false}
                      className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.08)]"
                    />
                  </button>
                );
              })}

              {/* Soft White Edge Fades */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-40" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-40" />
            </div>

            {/* Bottom Stepper & Hint */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#efe9e1] pt-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  aria-label="Previous look"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e3dbd0] text-[#3a322d] hover:border-[#731222] hover:text-[#731222] transition cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {TRY_THE_LOOKS.map((l, idx) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`Jump to ${l.title}`}
                      className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex
                          ? "w-7 bg-[#1d1714]"
                          : "w-3.5 bg-[#dfd7cd] hover:bg-[#b8aea2]"
                      }`}
                    />
                  ))}
                </div>

                <span className="ml-2 text-[12.5px] font-medium text-[#706760]">
                  {activeIndex + 1} of {total} ·{" "}
                  <strong className="font-semibold text-[#1e1815]">
                    {currentLook.indexLabel}
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-[12px] text-[#8a8078] hidden sm:inline">
                  • Scroll or drag
                </span>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  aria-label="Next look"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e3dbd0] text-[#3a322d] hover:border-[#731222] hover:text-[#731222] transition cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: "In this look" */}
          <aside className="lg:col-span-4 xl:col-span-3 rounded-2xl border border-[#ece5dc] bg-white p-5 flex flex-col justify-between shadow-[0_8px_32px_rgba(20,14,10,0.04)]">
            <div>
              <div className="flex items-center justify-between pb-3.5 border-b border-[#f0eae2]">
                <h3 className="text-[15px] font-semibold text-[#1b1613]">
                  In this look
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8a8078]">
                  6 pieces
                </span>
              </div>

              <div className="divide-y divide-[#f3ede5]">
                {currentLook.pieces.map((piece, idx) => {
                  const wished = isWishlisted(piece.id);
                  return (
                    <div
                      key={piece.id}
                      className="flex items-center justify-between gap-3 py-3 group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <PieceThumbnail piece={piece} index={idx} />
                        <div className="min-w-0">
                          <p className="text-[9.5px] font-semibold tracking-[0.14em] uppercase text-[#92887f]">
                            {piece.brandTag}
                          </p>
                          <p className="text-[12.5px] font-medium text-[#1e1916] leading-snug line-clamp-2">
                            {piece.name}
                          </p>
                          <p className="mt-0.5 text-[12px] font-semibold text-[#473f39]">
                            {formatINR(piece.price)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            toggleWishlist({
                              id: piece.id,
                              name: piece.name,
                              price: piece.price,
                              image: piece.image,
                              category: piece.brandTag,
                            })
                          }
                          aria-label={`Save ${piece.name}`}
                          className={`flex h-7 w-7 items-center justify-center rounded-full transition cursor-pointer ${
                            wished
                              ? "text-[#b81d33] bg-[#fdf1f3]"
                              : "text-[#8e837a] hover:text-[#731222] hover:bg-[#f7f3ee]"
                          }`}
                        >
                          <Heart
                            className={`h-3.5 w-3.5 ${wished ? "fill-current" : ""}`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            addToBag({
                              id: piece.id,
                              name: piece.name,
                              price: piece.price,
                              image: piece.image,
                              category: piece.brandTag,
                            })
                          }
                          aria-label={`Add ${piece.name} to bag`}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-[#5c534c] hover:bg-[#731222] hover:text-white transition cursor-pointer"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bundle Footer */}
            <div className="mt-4 pt-4 border-t border-[#ebe3d8]">
              <div className="flex items-end justify-between gap-2 mb-3.5">
                <div>
                  <p className="text-[13px] font-semibold text-[#1b1613]">
                    Complete the look
                  </p>
                  <p className="text-[11px] text-[#7a7169]">
                    Bundle all 6 pieces · save 10%
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[11.5px] text-[#9b9187] line-through mr-1.5">
                    {formatINR(bundleRawTotal)}
                  </span>
                  <span className="text-[18px] font-bold text-[#14110f]">
                    {formatINR(bundleDiscountTotal)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    addBundleToBag(
                      currentLook.pieces.map((p) => ({
                        id: p.id,
                        name: p.name,
                        price: Math.round(p.price * 0.9),
                        image: p.image,
                        category: `${currentLook.title} Bundle (-10%)`,
                      })),
                      currentLook.title
                    )
                  }
                  className="flex-1 flex items-center justify-between rounded-full bg-[#771424] pl-5 pr-1.5 py-1.5 text-[13px] font-semibold text-white shadow-[0_8px_22px_rgba(119,20,36,0.28)] hover:bg-[#8d192c] transition cursor-pointer"
                >
                  <span>Add full look to bag</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#771424]">
                    <ShoppingCart className="h-4 w-4" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    currentLook.pieces.forEach((p) => {
                      if (!isWishlisted(p.id)) {
                        toggleWishlist({
                          id: p.id,
                          name: p.name,
                          price: p.price,
                          image: p.image,
                          category: p.brandTag,
                        });
                      }
                    });
                  }}
                  aria-label="Save full look to wishlist"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition cursor-pointer ${
                    allWishlisted
                      ? "border-[#b81d33] bg-[#fdf1f3] text-[#b81d33]"
                      : "border-[#dfd7cc] text-[#4b433d] hover:border-[#731222]"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${allWishlisted ? "fill-current" : ""}`}
                  />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
