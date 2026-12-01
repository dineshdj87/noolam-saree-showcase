"use client";

import React, { useState } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  Heart,
  ShoppingBag,
  MapPin,
  Clock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import TickerStrip from "./TickerStrip";

function formatINR(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}

export function TheWeaveFooter() {
  const { setIsStoreModalOpen } = useStore();

  return (
    <footer
      id="the-weave"
      className="bg-[#23060c] text-[#f5efe4] border-t border-[#d4a349]/25"
    >
      <TickerStrip />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-7 bg-[#d9ad5b]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#e4be6d]">
                THE WEAVE · KANCHIPURAM
              </span>
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.02em] leading-[1.1] text-white">
              Three shuttles.{" "}
              <span className="text-[#e4be6d]">Pure silver zari.</span>
            </h2>
            <p className="mt-4 text-[14px] leading-[1.7] text-[#e8ded3]/80 max-w-[440px]">
              Every NOOLAM Kanjivaram is handwoven over 18 to 40 days on pit
              looms in Kanchipuram using twisted 3-ply mulberry silk and tested
              silver-core gold zari, finished with traditional korvai joins.
            </p>
            <button
              type="button"
              onClick={() => setIsStoreModalOpen(true)}
              className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#d4a349]/60 bg-[#731222] px-5 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#8d192b] transition cursor-pointer"
            >
              Book a Private Draping Session
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#e4be6d]">
                01 · KORVAI JOIN
              </p>
              <h3 className="mt-2 text-[16px] font-bold text-white">
                Two weavers, one rhythm
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/70">
                Contrast borders are interlocked onto the body warp by hand with
                zero machine seams.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#e4be6d]">
                02 · SILK MARK
              </p>
              <h3 className="mt-2 text-[16px] font-bold text-white">
                3-Ply Mulberry Silk
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/70">
                High-twist Karnataka silk yarns lend crisp fall, luminous
                luster, and heirloom longevity.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#e4be6d]">
                03 · PURE ZARI
              </p>
              <h3 className="mt-2 text-[16px] font-bold text-white">
                Electroplated Silver
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/70">
                Silk thread spun in pure silver and dipped in 24k gold bath for
                temple-grade radiance.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-white/60">
          <div className="flex items-center gap-3">
            <span className="font-serif-brand text-[16px] tracking-[0.18em] text-[#e4be6d] font-semibold">
              NOOLAM
            </span>
            <span>·</span>
            <span>Kanchipuram · Chennai · Bengaluru</span>
          </div>
          <p>
            Crafted for the NOOLAM Heritage Showcase · Pure Handloom Kanjivaram
          </p>
        </div>
      </div>
    </footer>
  );
}

export function GlobalDrawersAndModals() {
  const {
    bag,
    wishlist,
    bagTotal,
    isBagOpen,
    isWishlistOpen,
    isStoreModalOpen,
    toast,
    setIsBagOpen,
    setIsWishlistOpen,
    setIsStoreModalOpen,
    updateQty,
    removeFromBag,
    clearBag,
    addToBag,
    toggleWishlist,
  } = useStore();

  const [checkedOut, setCheckedOut] = useState(false);
  const [bookedStore, setBookedStore] = useState(false);

  return (
    <>
      {/* Floating N Atelier Badge (bottom-left matching screenshots) */}
      <a
        href="#hero"
        aria-label="Back to top"
        className="fixed bottom-4 left-4 z-40 flex h-9 w-9 items-center justify-center rounded-full border border-[#d4a349]/50 bg-[#14110f] text-[13px] font-serif-brand font-semibold text-white shadow-lg hover:bg-[#731222] transition"
      >
        N
      </a>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#d4a349]/60 bg-[#1e0b0d] px-4 py-2.5 text-[12.5px] font-medium text-white shadow-2xl">
          <Sparkles className="h-3.5 w-3.5 text-[#e4be6d]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Shopping Bag Drawer */}
      {isBagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="h-full w-full max-w-[420px] bg-white shadow-2xl flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-[#ece5dc] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#731222]" />
                <h3 className="text-[17px] font-bold text-[#14110f]">
                  Your Silk Bag
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsBagOpen(false);
                  setCheckedOut(false);
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f5f1eb] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {checkedOut ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <CheckCircle2 className="h-12 w-12 text-[#1e7b44] mb-3" />
                  <h4 className="text-[20px] font-bold text-[#14110f]">
                    Order Reserved
                  </h4>
                  <p className="mt-2 text-[13.5px] text-[#6d645e] max-w-[280px]">
                    Thank you for choosing NOOLAM. Your handwoven silks are
                    being prepared with a complimentary muslin storage wrap.
                  </p>
                </div>
              ) : bag.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="h-10 w-10 text-[#c9bfb4] mb-3" />
                  <p className="text-[15px] font-semibold text-[#231d19]">
                    Your bag is empty
                  </p>
                  <p className="mt-1 text-[13px] text-[#7a7068]">
                    Explore Try the Look, Pick a Silk, or The Rack to add pieces.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#f1ebe3]">
                  {bag.map((item) => (
                    <div
                      key={`${item.id}-${item.size ?? "std"}`}
                      className="flex items-center gap-3.5 py-4"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-14 rounded-lg border border-[#ebe3d8] bg-[#faf7f2] object-cover object-top shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[9.5px] font-semibold tracking-[0.14em] uppercase text-[#8f857b]">
                          {item.category}
                        </p>
                        <p className="text-[13px] font-semibold text-[#1b1613] truncate">
                          {item.name}
                        </p>
                        <p className="text-[12.5px] font-bold text-[#731222] mt-0.5">
                          {formatINR(item.price)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1, item.size)}
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-[#ded6cb] text-[#3a322c] hover:border-[#731222] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-[12px] font-semibold w-4 text-center">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1, item.size)}
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-[#ded6cb] text-[#3a322c] hover:border-[#731222] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromBag(item.id, item.size)}
                        aria-label="Remove item"
                        className="text-[#9e948b] hover:text-[#b81d33] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {bag.length > 0 && !checkedOut && (
              <div className="border-t border-[#ece5dc] bg-[#faf7f2] px-6 py-5">
                <div className="flex items-center justify-between text-[14px] mb-3">
                  <span className="text-[#625952]">Estimated Total</span>
                  <span className="text-[19px] font-extrabold text-[#14110f]">
                    {formatINR(bagTotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    clearBag();
                    setCheckedOut(true);
                  }}
                  className="w-full rounded-full bg-[#771424] py-3 text-[13.5px] font-semibold text-white shadow-md hover:bg-[#8e192c] transition cursor-pointer"
                >
                  Reserve Order · Complimentary Insured Shipping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Drawer */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="h-full w-full max-w-[400px] bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between border-b border-[#ece5dc] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 text-[#731222] fill-[#731222]" />
                <h3 className="text-[17px] font-bold text-[#14110f]">
                  Saved Silks ({wishlist.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f5f1eb] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {wishlist.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <Heart className="h-10 w-10 text-[#c9bfb4] mb-3" />
                  <p className="text-[15px] font-semibold text-[#231d19]">
                    No saved pieces yet
                  </p>
                  <p className="mt-1 text-[13px] text-[#7a7068]">
                    Tap any heart icon to curate your personal heirloom list.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#f1ebe3]">
                  {wishlist.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-14 w-12 rounded-lg border border-[#ebe3d8] bg-[#faf7f2] object-cover object-top shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[9.5px] font-semibold tracking-[0.14em] uppercase text-[#8f857b]">
                            {item.category}
                          </p>
                          <p className="text-[13px] font-semibold text-[#1b1613] truncate">
                            {item.name}
                          </p>
                          <p className="text-[12.5px] font-bold text-[#731222]">
                            {formatINR(item.price)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            addToBag({
                              id: item.id,
                              name: item.name,
                              price: item.price,
                              image: item.image,
                              category: item.category,
                            });
                          }}
                          className="rounded-full bg-[#771424] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#8e192c] cursor-pointer"
                        >
                          Add
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item)}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-[#9c9188] hover:text-[#b81d33] cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Visit the Store Modal */}
      {isStoreModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-[540px] rounded-3xl border border-[#d4a349]/40 bg-white p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setIsStoreModalOpen(false);
                setBookedStore(false);
              }}
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f5f1eb] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#c9963b]">
              NOOLAM HERITAGE SHOWROOMS
            </span>
            <h3 className="mt-1 text-[26px] font-extrabold text-[#14110f]">
              Visit the Store
            </h3>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#ece4da] bg-[#faf7f2] p-4">
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#731222]">
                  <MapPin className="h-3.5 w-3.5" />
                  Kanchipuram Loom House
                </div>
                <p className="mt-1 text-[12px] text-[#5e554e]">
                  42 Sannadhi Street, Pillaiyarpalayam, Kanchipuram
                </p>
                <p className="mt-1.5 flex items-center gap-1 text-[11px] text-[#8a7f76]">
                  <Clock className="h-3 w-3" /> 10:00 AM – 8:00 PM
                </p>
              </div>
              <div className="rounded-2xl border border-[#ece4da] bg-[#faf7f2] p-4">
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#731222]">
                  <MapPin className="h-3.5 w-3.5" />
                  Mylapore Flagship, Chennai
                </div>
                <p className="mt-1 text-[12px] text-[#5e554e]">
                  18 Luz Church Road, Mylapore, Chennai 600004
                </p>
                <p className="mt-1.5 flex items-center gap-1 text-[11px] text-[#8a7f76]">
                  <Clock className="h-3 w-3" /> 10:30 AM – 8:30 PM
                </p>
              </div>
            </div>

            {bookedStore ? (
              <div className="mt-6 rounded-2xl border border-[#cfe5d5] bg-[#f3fbf5] p-5 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-[#1e7b44]" />
                <p className="mt-2 text-[14px] font-bold text-[#14110f]">
                  Private Bridal Appointment Requested
                </p>
                <p className="mt-1 text-[12px] text-[#5e554e]">
                  Our master stylist will welcome you with curated weaves ready
                  for draping.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBookedStore(true);
                }}
                className="mt-5 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="rounded-xl border border-[#dfd7cc] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#731222]"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone or WhatsApp"
                    className="rounded-xl border border-[#dfd7cc] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#731222]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#771424] py-2.5 text-[13px] font-semibold text-white hover:bg-[#8e192c] transition cursor-pointer"
                >
                  Reserve Private Bridal Viewing
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
