"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Heart, Check } from "lucide-react";
import { BRIDAL_ITEMS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

function formatINR(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}

export default function BridalSection() {
  const [activeIndex, setActiveIndex] = useState(3); // Starts on Manjal Kalyanam Pattu
  const [addedFeedback, setAddedFeedback] = useState(false);
  const { addToBag, toggleWishlist, isWishlisted } = useStore();

  const total = BRIDAL_ITEMS.length;
  const activeItem = BRIDAL_ITEMS[activeIndex];
  const wished = isWishlisted(activeItem.id);

  const go = (idx: number) => {
    setActiveIndex(((idx % total) + total) % total);
  };

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleAdd = () => {
    addToBag({
      id: activeItem.id,
      name: activeItem.name,
      price: activeItem.price,
      image: activeItem.image,
      category: `BRIDAL · ${activeItem.note}`,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1100);
  };

  return (
    <section
      id="bridal"
      className="relative bg-white py-20 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Centered Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="h-[1px] w-7 bg-[#c9963b]" />
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5c534c]">
              FOR THE MUHURTHAM AND EVERY VOW AFTER
            </span>
          </div>
          <h2 className="text-[40px] sm:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#14110f]">
            The Bridal <span className="text-[#731222]">Collection</span>
          </h2>
        </div>

        {/* Curved Arch Carousel */}
        <div className="relative mt-10 h-[370px] sm:h-[410px] w-full flex items-center justify-center overflow-hidden">
          {BRIDAL_ITEMS.map((item, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            if (abs > 3) return null;

            const isCenter = offset === 0;
            const translateX = offset * 248;
            const translateY = Math.pow(abs, 2) * 14;
            const rotate = offset * 7.2;
            const scale = isCenter ? 1.02 : abs === 1 ? 0.88 : abs === 2 ? 0.77 : 0.67;
            const opacity = isCenter ? 1 : abs === 1 ? 0.85 : abs === 2 ? 0.64 : 0.42;
            const zIndex = 30 - abs * 6;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(idx)}
                aria-label={`Inspect ${item.name}`}
                style={{
                  transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className={`absolute w-[235px] sm:w-[270px] h-[340px] sm:h-[372px] rounded-t-[155px] rounded-b-lg overflow-hidden transition-all duration-500 ease-out cursor-pointer focus:outline-none ${
                  isCenter
                    ? "border-[1.8px] border-[#d4a349] shadow-[0_24px_50px_rgba(24,14,8,0.18)]"
                    : "border border-[#e5ddd2] shadow-md"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover object-top"
                />

                {item.discountBadge && (
                  <span className="absolute right-4 top-12 rounded-md bg-[#771424] px-2 py-0.5 text-[11px] font-bold text-white shadow">
                    {item.discountBadge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Bridal Item Info & Controls */}
        <div className="mt-4 flex flex-col items-center text-center">
          <h3 className="text-[24px] sm:text-[28px] font-extrabold tracking-[-0.02em] text-[#14110f]">
            {activeItem.name}
          </h3>
          <p className="mt-1 text-[13px] text-[#786e67]">{activeItem.note}</p>

          <div className="mt-2 flex items-center gap-2">
            {activeItem.originalPrice && (
              <span className="text-[13px] text-[#a0968c] line-through">
                {formatINR(activeItem.originalPrice)}
              </span>
            )}
            <span className="text-[17px] font-bold text-[#c9963b]">
              {formatINR(activeItem.price)}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(activeIndex - 1)}
              aria-label="Previous bridal saree"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd7cc] text-[#2b231e] hover:border-[#731222] hover:text-[#731222] transition cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleAdd}
              className="min-w-[165px] rounded-full bg-[#771424] px-7 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_10px_26px_rgba(119,20,36,0.28)] hover:bg-[#8e192c] transition cursor-pointer"
            >
              {addedFeedback ? (
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4" /> Added to bag
                </span>
              ) : (
                "Add to cart"
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                toggleWishlist({
                  id: activeItem.id,
                  name: activeItem.name,
                  price: activeItem.price,
                  image: activeItem.image,
                  category: "NOOLAM · BRIDAL",
                })
              }
              aria-label="Wishlist bridal saree"
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition cursor-pointer ${
                wished
                  ? "border-[#b81d33] bg-[#fdf1f3] text-[#b81d33]"
                  : "border-[#dfd7cc] text-[#2b231e] hover:border-[#731222]"
              }`}
            >
              <Heart className={`h-4 w-4 ${wished ? "fill-current" : ""}`} />
            </button>

            <button
              type="button"
              onClick={() => go(activeIndex + 1)}
              aria-label="Next bridal saree"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd7cc] text-[#2b231e] hover:border-[#731222] hover:text-[#731222] transition cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
