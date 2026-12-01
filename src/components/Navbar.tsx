"use client";

import React, { useEffect, useState } from "react";
import { Heart, ShoppingBag, ArrowRight, Menu, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "try-the-look", label: "Try the Look", href: "#try-the-look" },
  { id: "pick-a-silk", label: "Pick a Silk", href: "#pick-a-silk" },
  { id: "the-rack", label: "The Rack", href: "#the-rack" },
  { id: "the-muse", label: "The Muse", href: "#the-muse" },
  { id: "bridal", label: "Bridal", href: "#bridal" },
  { id: "the-weave", label: "The Weave", href: "#the-weave" },
];

export default function Navbar() {
  const { bagCount, wishlist, setIsBagOpen, setIsWishlistOpen, setIsStoreModalOpen } =
    useStore();
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const onScroll = () => {
      const y = window.scrollY + 180;
      let current = "hero";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          current = id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-[1160px] pointer-events-auto">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between gap-3 rounded-full border border-[#d4a54f]/45 bg-[#2d140e]/78 px-4 sm:px-6 py-2.5 shadow-[0_14px_40px_rgba(12,6,4,0.38)] backdrop-blur-xl"
        >
          {/* Logo */}
          <a
            href="#hero"
            className="flex flex-col items-center leading-none group shrink-0 pl-1"
          >
            <svg
              width="22"
              height="13"
              viewBox="0 0 28 16"
              fill="none"
              className="mb-0.5 text-[#d9ad5b] transition-transform duration-300 group-hover:scale-110"
            >
              <path
                d="M14 1C15.8 4.4 16.5 7.5 14 11C11.5 7.5 12.2 4.4 14 1Z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M14 11C10.5 10.6 7.4 8.2 6.2 4.8C9.6 5.4 12.1 7.6 14 11Z"
                stroke="currentColor"
                strokeWidth="1.1"
              />
              <path
                d="M14 11C17.5 10.6 20.6 8.2 21.8 4.8C18.4 5.4 15.9 7.6 14 11Z"
                stroke="currentColor"
                strokeWidth="1.1"
              />
              <path
                d="M8 12.5H20"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-serif-brand text-[17px] tracking-[0.18em] text-[#f5efe4] font-semibold">
              NOOLAM
            </span>
            <span className="text-[6.5px] tracking-[0.28em] text-[#d5b378] uppercase mt-0.5">
              KANCHIPURAM SILK
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveId(link.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "bg-gradient-gold-pill text-[#1f130d] font-semibold shadow-[0_2px_12px_rgba(216,168,82,0.45)]"
                      : "text-[#f2e8d9]/85 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Open wishlist"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/18 bg-white/8 text-white/90 hover:bg-white/18 transition"
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d4a349] px-1 text-[10px] font-bold text-[#1e120d]">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label="Open shopping bag"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/18 bg-white/8 text-white/90 hover:bg-white/18 transition"
            >
              <ShoppingBag className="h-4 w-4" />
              {bagCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d4a349] px-1 text-[10px] font-bold text-[#1e120d]">
                  {bagCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsStoreModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#771424] border border-[#d4a349]/55 pl-4 pr-1.5 py-1.5 text-[12.5px] font-semibold text-white shadow-md hover:bg-[#8c182b] transition cursor-pointer"
            >
              <span>Visit the Store</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#771424]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle mobile menu"
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="mt-2 rounded-3xl border border-[#d4a54f]/40 bg-[#25100c]/95 p-4 backdrop-blur-xl lg:hidden shadow-2xl">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    activeId === link.id
                      ? "bg-gradient-gold-pill text-[#1f130d] font-semibold"
                      : "text-white/85 hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setIsStoreModalOpen(true);
              }}
              className="mt-3 w-full flex items-center justify-center gap-2 rounded-full bg-[#771424] border border-[#d4a349]/55 py-2.5 text-sm font-semibold text-white"
            >
              Visit the Store <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
