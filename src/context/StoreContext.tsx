"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  size?: number;
  qty: number;
}

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface StoreContextValue {
  bag: CartItem[];
  wishlist: WishlistItem[];
  bagCount: number;
  bagTotal: number;
  isBagOpen: boolean;
  isWishlistOpen: boolean;
  isStoreModalOpen: boolean;
  toast: string | null;
  setIsBagOpen: (v: boolean) => void;
  setIsWishlistOpen: (v: boolean) => void;
  setIsStoreModalOpen: (v: boolean) => void;
  addToBag: (item: Omit<CartItem, "qty">) => void;
  addBundleToBag: (items: Omit<CartItem, "qty">[], label: string) => void;
  removeFromBag: (id: string, size?: number) => void;
  updateQty: (id: string, delta: number, size?: number) => void;
  clearBag: () => void;
  toggleWishlist: (item: WishlistItem) => void;
  isWishlisted: (id: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const addToBag = useCallback(
    (item: Omit<CartItem, "qty">) => {
      setBag((prev) => {
        const idx = prev.findIndex(
          (i) => i.id === item.id && i.size === item.size
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], qty: updated[idx].qty + 1 };
          return updated;
        }
        return [...prev, { ...item, qty: 1 }];
      });
      showToast(`Added ${item.name} to your bag`);
    },
    [showToast]
  );

  const addBundleToBag = useCallback(
    (items: Omit<CartItem, "qty">[], label: string) => {
      setBag((prev) => {
        const next = [...prev];
        for (const item of items) {
          const idx = next.findIndex(
            (i) => i.id === item.id && i.size === item.size
          );
          if (idx >= 0) {
            next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
          } else {
            next.push({ ...item, qty: 1 });
          }
        }
        return next;
      });
      showToast(`Added full look (${label}) to your bag`);
    },
    [showToast]
  );

  const removeFromBag = useCallback((id: string, size?: number) => {
    setBag((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size))
    );
  }, []);

  const updateQty = useCallback((id: string, delta: number, size?: number) => {
    setBag((prev) =>
      prev
        .map((item) => {
          if (item.id === id && item.size === size) {
            return { ...item, qty: item.qty + delta };
          }
          return item;
        })
        .filter((item) => item.qty > 0)
    );
  }, []);

  const clearBag = useCallback(() => setBag([]), []);

  const toggleWishlist = useCallback(
    (item: WishlistItem) => {
      setWishlist((prev) => {
        const exists = prev.some((w) => w.id === item.id);
        if (exists) {
          showToast(`Removed ${item.name} from wishlist`);
          return prev.filter((w) => w.id !== item.id);
        }
        showToast(`Saved ${item.name} to wishlist`);
        return [...prev, item];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (id: string) => wishlist.some((w) => w.id === id),
    [wishlist]
  );

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);
  const bagTotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        bag,
        wishlist,
        bagCount,
        bagTotal,
        isBagOpen,
        isWishlistOpen,
        isStoreModalOpen,
        toast,
        setIsBagOpen,
        setIsWishlistOpen,
        setIsStoreModalOpen,
        addToBag,
        addBundleToBag,
        removeFromBag,
        updateQty,
        clearBag,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
