"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, X, Check } from "lucide-react";
import { RACK_FILTERS, RACK_ITEMS, RackCategory, RackItem } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

function formatINRDecimal(amount: number) {
  return (
    "₹" +
    amount.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export default function TheRackSection() {
  const [activeFilter, setActiveFilter] = useState<RackCategory>("silk-sarees");
  const [hoveredId, setHoveredId] = useState<string | null>("rack-saree-6");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewSide, setViewSide] = useState<"front" | "back">("front");
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [showAvailability, setShowAvailability] = useState(false);

  const { addToBag, toggleWishlist, isWishlisted } = useStore();

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return RACK_ITEMS;
    return RACK_ITEMS.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter]);

  const selectedIndex = useMemo(
    () => filteredItems.findIndex((i) => i.id === selectedId),
    [filteredItems, selectedId]
  );

  const selectedItem: RackItem | null =
    selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  const hoveredItem = useMemo(
    () =>
      filteredItems.find((i) => i.id === hoveredId) ??
      filteredItems[Math.floor(filteredItems.length / 2)] ??
      null,
    [filteredItems, hoveredId]
  );

  const openDetail = (item: RackItem) => {
    setSelectedId(item.id);
    setViewSide("front");
    setSelectedSize(null);
    setShowAvailability(false);
  };

  const stepDetail = (dir: number) => {
    if (selectedIndex < 0 || filteredItems.length === 0) return;
    const nextIdx =
      (selectedIndex + dir + filteredItems.length) % filteredItems.length;
    openDetail(filteredItems[nextIdx]);
  };

  const handleFilterClick = (cat: RackCategory) => {
    setActiveFilter(cat);
    setSelectedId(null);
    setHoveredId(null);
  };

  return (
    <section
      id="the-rack"
      className="relative bg-white py-20 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-10">
        {/* Header & Filter Chips (softened when detail modal is active) */}
        <div
          className={`transition-all duration-300 ${
            selectedItem ? "opacity-15 blur-[3px] pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="text-center">
            <div className="inline-flex items-center gap-3 mb-2.5">
              <span className="h-[1px] w-7 bg-[#c9963b]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5c534c]">
                THE COLLECTION
              </span>
            </div>
            <h2 className="text-[38px] sm:text-[50px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#14110f]">
              Every silk,{" "}
              <span className="text-gradient-maroon-gold">on the rail.</span>
            </h2>
          </div>

          {/* Filter Chips */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {RACK_FILTERS.map((chip) => {
              const active = activeFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => handleFilterClick(chip.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#731222] text-white ring-2 ring-[#731222]/25 ring-offset-2 border border-[#c9963b] shadow-md"
                      : "bg-white text-[#231d19] border border-[#e7dfd4] hover:border-[#c9963b]"
                  }`}
                >
                  <span>{chip.label}</span>
                  <span
                    className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${
                      active
                        ? "bg-white text-[#731222]"
                        : "bg-[#f8f3eb] text-[#b06d2f]"
                    }`}
                  >
                    {chip.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Chrome Clothes Rail */}
        <div className="relative mt-12 min-h-[430px] flex flex-col justify-center">
          {/* Rail Stage */}
          <div
            className={`relative transition-all duration-500 ${
              selectedItem
                ? "blur-[8px] opacity-35 scale-[0.98] pointer-events-none select-none"
                : "opacity-100"
            }`}
          >
            {/* Thin Chrome Rod */}
            <div className="relative mx-auto max-w-[1180px] px-4">
              <div className="relative h-[8px] w-full rounded-full bg-gradient-to-b from-[#f0f2f4] via-[#c7ccd1] to-[#8f959c] shadow-[0_3px_8px_rgba(0,0,0,0.14)]">
                <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#ffffff] via-[#bcc2c8] to-[#7c8289] shadow" />
                <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#ffffff] via-[#bcc2c8] to-[#7c8289] shadow" />
              </div>

              {/* Hangers Row */}
              <div
                className={`-mt-[18px] flex items-start justify-center pt-0 pb-6 ${
                  filteredItems.length > 10
                    ? "overflow-x-auto justify-start px-6 gap-0"
                    : "flex-wrap sm:flex-nowrap gap-0"
                }`}
              >
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((item) => {
                    const isHovered = hoveredItem?.id === item.id;
                    const isBlouse = item.type === "blouse";

                    return (
                      <motion.button
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 28, scale: 0.9 }}
                        animate={{
                          opacity: 1,
                          x: 0,
                          scale: isHovered ? 1.13 : 0.98,
                          y: isHovered ? 12 : 0,
                        }}
                        exit={{ opacity: 0, x: -24, scale: 0.88 }}
                        transition={{
                          type: "spring",
                          stiffness: 290,
                          damping: 26,
                        }}
                        type="button"
                        onMouseEnter={() => setHoveredId(item.id)}
                        onFocus={() => setHoveredId(item.id)}
                        onClick={() => openDetail(item)}
                        style={{ zIndex: isHovered ? 35 : 10 }}
                        className={`group relative shrink-0 cursor-pointer focus:outline-none ${
                          isBlouse
                            ? "w-[138px] sm:w-[156px] -mx-4 sm:-mx-5"
                            : "w-[126px] sm:w-[144px] -mx-3 sm:-mx-2"
                        }`}
                      >
                        <img
                          src={item.frontImage}
                          alt={item.name}
                          draggable={false}
                          className={`w-full h-auto object-contain transition-all duration-300 ${
                            isHovered
                              ? "drop-shadow-[0_24px_26px_rgba(20,12,8,0.22)]"
                              : "drop-shadow-[0_10px_14px_rgba(20,12,8,0.12)]"
                          }`}
                        />
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Active Hovered Caption Below Rail */}
            {hoveredItem && !selectedItem && (
              <div className="mt-1 text-center">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5c534c]">
                  {hoveredItem.name}
                  <span className="mx-2 text-[#c9963b]">·</span>
                  <span className="text-[#887c72]">
                    {formatINRDecimal(hoveredItem.price)}
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Detail Spotlight Overlay (Prompts #6: lifts off rail to centre) */}
          <AnimatePresence>
            {selectedItem && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 z-40 flex flex-col items-center justify-center px-4"
              >
                {/* Close X Top-Right */}
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="absolute right-2 sm:right-6 -top-10 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#241e1a] hover:text-[#731222] transition cursor-pointer"
                >
                  <span>CLOSE</span>
                  <X className="h-4 w-4" />
                </button>

                {/* Prev / Next Rail Arrows */}
                <button
                  type="button"
                  onClick={() => stepDetail(-1)}
                  aria-label="Previous piece on rack"
                  className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd7cc] bg-white/90 text-[#2b231e] shadow-sm hover:border-[#731222] hover:text-[#731222] transition cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepDetail(1)}
                  aria-label="Next piece on rack"
                  className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd7cc] bg-white/90 text-[#2b231e] shadow-sm hover:border-[#731222] hover:text-[#731222] transition cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>

                {/* Centered Enlarged Hanger */}
                <div className="relative flex flex-col items-center max-w-[420px] w-full">
                  <motion.div
                    key={`${selectedItem.id}-${viewSide}`}
                    initial={{ opacity: 0, rotateY: viewSide === "back" ? -18 : 18 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    transition={{ duration: 0.3 }}
                    className="relative flex items-center justify-center"
                  >
                    <img
                      src={
                        viewSide === "front"
                          ? selectedItem.frontImage
                          : selectedItem.backImage
                      }
                      alt={selectedItem.name}
                      className={`object-contain drop-shadow-[0_26px_36px_rgba(20,12,8,0.24)] ${
                        selectedItem.type === "blouse"
                          ? "h-[245px] sm:h-[275px]"
                          : "h-[275px] sm:h-[310px]"
                      } ${viewSide === "back" ? "scale-x-[-1] brightness-[0.96]" : ""}`}
                    />
                    {viewSide === "back" && (
                      <span className="absolute bottom-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium text-[#5c534c] shadow">
                        Reverse weave · {selectedItem.fabricNote}
                      </span>
                    )}
                  </motion.div>

                  {/* Product Name & Price */}
                  <h3 className="mt-3 text-center text-[13px] font-bold tracking-[0.16em] uppercase text-[#14110f]">
                    {selectedItem.name}
                  </h3>
                  <p className="mt-0.5 text-[13px] font-medium text-[#6e655f]">
                    {formatINRDecimal(selectedItem.price)}
                  </p>

                  {/* Front / Back Pill Toggle */}
                  <div className="mt-3 inline-flex rounded-full border border-[#d9d0c5] bg-white p-0.5">
                    <button
                      type="button"
                      onClick={() => setViewSide("front")}
                      className={`rounded-full px-4 py-1 text-[10px] font-bold tracking-[0.16em] uppercase transition cursor-pointer ${
                        viewSide === "front"
                          ? "bg-[#161311] text-white"
                          : "text-[#6c625a] hover:text-[#161311]"
                      }`}
                    >
                      FRONT
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewSide("back")}
                      className={`rounded-full px-4 py-1 text-[10px] font-bold tracking-[0.16em] uppercase transition cursor-pointer ${
                        viewSide === "back"
                          ? "bg-[#161311] text-white"
                          : "text-[#6c625a] hover:text-[#161311]"
                      }`}
                    >
                      BACK
                    </button>
                  </div>

                  {/* Size Chips 34-42 */}
                  <div className="mt-3.5 flex items-center gap-2">
                    {selectedItem.sizes.map((sz) => {
                      const active = selectedSize === sz;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-semibold transition cursor-pointer ${
                            active
                              ? "border-[#731222] bg-[#731222] text-white shadow-sm"
                              : "border-[#dcd4ca] bg-white text-[#3f3732] hover:border-[#731222]"
                          }`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>

                  {/* Select a Size / Add to Bag CTA + Heart */}
                  <div className="mt-3.5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        if (!selectedSize) return;
                        addToBag({
                          id: selectedItem.id,
                          name: selectedItem.name,
                          price: selectedItem.price,
                          image: selectedItem.frontImage,
                          category: `THE RACK · SIZE ${selectedSize}`,
                          size: selectedSize,
                        });
                      }}
                      className={`min-w-[190px] rounded-full px-6 py-2.5 text-[11px] font-bold tracking-[0.16em] uppercase transition ${
                        selectedSize
                          ? "bg-[#731222] text-white hover:bg-[#8d192c] shadow-md cursor-pointer"
                          : "bg-[#d5d5d5] text-white cursor-not-allowed"
                      }`}
                    >
                      {selectedSize ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5" /> ADD TO BAG ·{" "}
                          {selectedSize}
                        </span>
                      ) : (
                        "SELECT A SIZE"
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        toggleWishlist({
                          id: selectedItem.id,
                          name: selectedItem.name,
                          price: selectedItem.price,
                          image: selectedItem.frontImage,
                          category: "NOOLAM · THE RACK",
                        })
                      }
                      aria-label="Wishlist piece"
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition cursor-pointer ${
                        isWishlisted(selectedItem.id)
                          ? "border-[#b81d33] bg-[#fdf1f3] text-[#b81d33]"
                          : "border-[#dcd4ca] bg-white text-[#3f3732] hover:border-[#731222]"
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isWishlisted(selectedItem.id) ? "fill-current" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {/* See Availability */}
                  <button
                    type="button"
                    onClick={() => setShowAvailability((v) => !v)}
                    className="mt-3 text-[10px] font-semibold tracking-[0.18em] uppercase underline underline-offset-4 text-[#2b241f] hover:text-[#731222] cursor-pointer"
                  >
                    SEE AVAILABILITY
                  </button>

                  {showAvailability && (
                    <div className="mt-2 rounded-xl border border-[#e8dfd2] bg-[#faf7f2] px-4 py-2 text-center text-[11.5px] text-[#4e453f] shadow-sm">
                      {selectedItem.availability} · {selectedItem.fabricNote}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Captions */}
        <div
          className={`mt-6 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#887d74] transition-opacity ${
            selectedItem ? "opacity-0" : "opacity-100"
          }`}
        >
          <span>EXPLORE THE COLLECTION · {filteredItems.length} PIECES</span>
          <span>AI-GENERATED STUDIO IMAGERY · DEMO COLLECTION</span>
        </div>
      </div>
    </section>
  );
}
