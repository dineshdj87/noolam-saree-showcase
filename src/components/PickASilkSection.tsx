"use client";

import React, { useState } from "react";
import { Heart, Plus, Check } from "lucide-react";
import { PICK_A_SILK_CARDS, PickSilkCard } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

function formatINR(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}

function SilkArcCard({
  card,
  index,
  total,
}: {
  card: PickSilkCard;
  index: number;
  total: number;
}) {
  const { addToBag, toggleWishlist, isWishlisted } = useStore();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [pressed, setPressed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const mid = (total - 1) / 2;
  const dist = index - mid;
  const baseRotate = dist * 3.1;
  const baseTranslateY = Math.pow(dist, 2) * 5.2;

  const wished = isWishlisted(card.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 16,
      ry: px * 16,
    });
  };

  const handleReset = () => {
    setTilt({ rx: 0, ry: 0 });
    setPressed(false);
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToBag({
      id: card.id,
      name: card.fullName,
      price: card.price,
      image: card.image,
      category: "NOOLAM · PICK A SILK",
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <div
      style={{
        transform: `translateY(${baseTranslateY}px) rotate(${baseRotate}deg)`,
      }}
      className="shrink-0 transition-transform duration-300 hover:z-30"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleReset}
        onMouseDown={() => setPressed(true)}
        onMouseUp={() => setPressed(false)}
        style={{
          backgroundColor: card.bgColor,
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
            pressed ? 0.96 : tilt.rx !== 0 || tilt.ry !== 0 ? 1.04 : 1
          })`,
        }}
        className="relative h-[370px] w-[212px] sm:h-[395px] sm:w-[228px] rounded-[22px] p-3.5 shadow-[0_18px_38px_rgba(20,12,8,0.16)] transition-transform duration-150 ease-out select-none overflow-hidden cursor-pointer"
      >
        {/* Inner Subtle Hairline Frame */}
        <div className="pointer-events-none absolute inset-2.5 rounded-[16px] border border-white/25 border-dashed" />

        {/* Wishlist Heart Top-Right */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist({
              id: card.id,
              name: card.fullName,
              price: card.price,
              image: card.image,
              category: "NOOLAM · PICK A SILK",
            });
          }}
          aria-label={`Wishlist ${card.fullName}`}
          className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#2b231e] shadow-md hover:scale-110 transition cursor-pointer"
        >
          <Heart
            className={`h-4 w-4 ${wished ? "fill-[#b81d33] text-[#b81d33]" : ""}`}
          />
        </button>

        {/* Huge Condensed Title Behind Model */}
        <div
          style={{ color: card.textColor }}
          className="relative z-10 pt-2 text-center font-display-condensed uppercase leading-[0.88] tracking-[-0.02em] opacity-95 pointer-events-none"
        >
          <div className="text-[44px] sm:text-[48px] font-bold">
            {card.titleTop}
          </div>
          <div className="text-[42px] sm:text-[46px] font-bold">
            {card.titleBottom}
          </div>
        </div>

        {/* Model Standing in Front of Title */}
        <div className="pointer-events-none absolute inset-x-2 bottom-2 top-16 z-20 flex items-end justify-center">
          <img
            src={card.image}
            alt={card.fullName}
            draggable={false}
            className="h-full w-auto object-contain object-bottom drop-shadow-[0_14px_20px_rgba(0,0,0,0.28)]"
          />
        </div>

        {/* Bottom Overlay Scrim for Price Legibility */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 via-black/10 to-transparent z-20" />

        {/* Price Bottom-Left */}
        <div className="absolute left-4 bottom-4 z-30 text-[15px] font-bold text-white drop-shadow">
          {formatINR(card.price)}
        </div>

        {/* Round Black Plus Button Bottom-Right */}
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${card.fullName} to bag`}
          className={`absolute right-4 bottom-3.5 z-30 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white shadow-lg transition-all duration-200 cursor-pointer ${
            justAdded
              ? "bg-[#1e7b44] text-white scale-110"
              : "bg-[#12100f] text-white hover:bg-[#731222] hover:scale-105"
          }`}
        >
          {justAdded ? (
            <Check className="h-5 w-5" />
          ) : (
            <Plus className="h-5 w-5" />
          )}
        </button>
      </div>
    </div>
  );
}

export default function PickASilkSection() {
  return (
    <section
      id="pick-a-silk"
      className="bg-white py-20 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="text-[40px] sm:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#14110f]">
            Pick a <span className="text-[#731222]">Silk</span>
          </h2>

          <p className="max-w-[320px] text-left md:text-right text-[13.5px] leading-[1.55] text-[#6d655f]">
            Tilt a card, press it, poke the silk. Hit{" "}
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#151210] text-white text-[12px] font-bold align-middle mx-0.5">
              +
            </span>{" "}
            to drop a saree into your bag.
          </p>
        </div>

        {/* Fanned Arc Row */}
        <div className="mt-10 pb-16 pt-6 flex items-center justify-start xl:justify-center gap-4 sm:gap-5 overflow-x-auto no-scrollbar px-4">
          {PICK_A_SILK_CARDS.map((card, idx) => (
            <SilkArcCard
              key={card.id}
              card={card}
              index={idx}
              total={PICK_A_SILK_CARDS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
