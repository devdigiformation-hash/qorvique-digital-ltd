"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { getProductById, type Product } from "@/data/catalog";

export interface BasketItem {
  productId: string;
  quantity: number;
}

interface PersistedState {
  basket: BasketItem[];
  wishlist: string[];
}

const BASKET_KEY = "qorvique_basket_v1";
const WISHLIST_KEY = "qorvique_wishlist_v1";
const STORE_EVENT = "qorvique:store-updated";

const EMPTY_STATE: PersistedState = { basket: [], wishlist: [] };

let cachedRawBasket: string | null = null;
let cachedRawWishlist: string | null = null;
let cachedSnapshot: PersistedState = EMPTY_STATE;

function safeParseBasket(raw: string | null): BasketItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const result: BasketItem[] = [];
    for (const item of parsed) {
      if (
        item &&
        typeof item === "object" &&
        "productId" in item &&
        "quantity" in item &&
        typeof (item as { productId: unknown }).productId === "string" &&
        typeof (item as { quantity: unknown }).quantity === "number"
      ) {
        const pid = (item as { productId: string }).productId;
        const qty = Math.max(1, Math.min(99, Math.floor((item as { quantity: number }).quantity)));
        if (getProductById(pid)) {
          const existing = result.find((r) => r.productId === pid);
          if (existing) {
            existing.quantity = Math.min(99, existing.quantity + qty);
          } else {
            result.push({ productId: pid, quantity: qty });
          }
        }
      }
    }
    return result;
  } catch {
    return [];
  }
}

function safeParseWishlist(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const out: string[] = [];
    for (const id of parsed) {
      if (typeof id === "string" && !seen.has(id) && getProductById(id)) {
        seen.add(id);
        out.push(id);
      }
    }
    return out;
  } catch {
    return [];
  }
}

function getClientSnapshot(): PersistedState {
  if (typeof window === "undefined") return EMPTY_STATE;
  let rawB: string | null = null;
  let rawW: string | null = null;
  try {
    rawB = window.localStorage.getItem(BASKET_KEY);
    rawW = window.localStorage.getItem(WISHLIST_KEY);
  } catch {
    return cachedSnapshot;
  }
  if (rawB === cachedRawBasket && rawW === cachedRawWishlist) {
    return cachedSnapshot;
  }
  cachedRawBasket = rawB;
  cachedRawWishlist = rawW;
  cachedSnapshot = {
    basket: safeParseBasket(rawB),
    wishlist: safeParseWishlist(rawW),
  };
  return cachedSnapshot;
}

function getServerSnapshot(): PersistedState {
  return EMPTY_STATE;
}

function subscribeStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(STORE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(STORE_EVENT, handler);
  };
}

function persistBasket(basket: BasketItem[]) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(basket);
    window.localStorage.setItem(BASKET_KEY, serialized);
    cachedRawBasket = serialized;
    cachedSnapshot = { ...cachedSnapshot, basket };
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function persistWishlist(wishlist: string[]) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(wishlist);
    window.localStorage.setItem(WISHLIST_KEY, serialized);
    cachedRawWishlist = serialized;
    cachedSnapshot = { ...cachedSnapshot, wishlist };
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export interface HydratedBasketLine {
  product: Product;
  quantity: number;
  lineTotalGbp: number;
}

interface StoreContextValue {
  basket: BasketItem[];
  basketLines: HydratedBasketLine[];
  wishlist: string[];
  wishlistProducts: Product[];
  basketCount: number;
  wishlistCount: number;
  subtotalGbp: number;
  isBasketOpen: boolean;
  isMobileMenuOpen: boolean;
  toastMessage: string | null;
  openBasket: () => void;
  closeBasket: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  addToBasket: (productId: string, qty?: number, showDrawer?: boolean) => void;
  updateBasketQty: (productId: string, qty: number) => void;
  removeFromBasket: (productId: string) => void;
  clearBasket: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const persisted = useSyncExternalStore(subscribeStore, getClientSnapshot, getServerSnapshot);
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const openBasket = useCallback(() => {
    setIsMobileMenuOpen(false);
    setIsBasketOpen(true);
  }, []);

  const closeBasket = useCallback(() => setIsBasketOpen(false), []);
  const openMobileMenu = useCallback(() => {
    setIsBasketOpen(false);
    setIsMobileMenuOpen(true);
  }, []);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const addToBasket = useCallback(
    (productId: string, qty = 1, showDrawer = false) => {
      const product = getProductById(productId);
      if (!product) return;
      const safeQty = Math.max(1, Math.min(99, Math.floor(qty)));
      const current = getClientSnapshot().basket;
      const existing = current.find((item) => item.productId === productId);
      const next = existing
        ? current.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(99, item.quantity + safeQty) }
              : item
          )
        : [...current, { productId, quantity: safeQty }];
      persistBasket(next);
      showToast(`Added "${product.title}" to your basket`);
      if (showDrawer) setIsBasketOpen(true);
    },
    [showToast]
  );

  const updateBasketQty = useCallback((productId: string, qty: number) => {
    const current = getClientSnapshot().basket;
    if (qty <= 0) {
      persistBasket(current.filter((item) => item.productId !== productId));
      return;
    }
    const clamped = Math.max(1, Math.min(99, Math.floor(qty)));
    persistBasket(
      current.map((item) => (item.productId === productId ? { ...item, quantity: clamped } : item))
    );
  }, []);

  const removeFromBasket = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      const current = getClientSnapshot().basket;
      persistBasket(current.filter((item) => item.productId !== productId));
      if (product) showToast(`Removed "${product.title}" from basket`);
    },
    [showToast]
  );

  const clearBasket = useCallback(() => {
    persistBasket([]);
    showToast("Basket cleared");
  }, [showToast]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      if (!product) return;
      const current = getClientSnapshot().wishlist;
      const exists = current.includes(productId);
      const next = exists ? current.filter((id) => id !== productId) : [...current, productId];
      persistWishlist(next);
      showToast(
        exists
          ? `Removed "${product.title}" from wishlist`
          : `Saved "${product.title}" to wishlist`
      );
    },
    [showToast]
  );

  const clearWishlist = useCallback(() => {
    persistWishlist([]);
    showToast("Wishlist cleared");
  }, [showToast]);

  const basketLines = useMemo<HydratedBasketLine[]>(() => {
    const lines: HydratedBasketLine[] = [];
    for (const item of persisted.basket) {
      const product = getProductById(item.productId);
      if (product) {
        lines.push({
          product,
          quantity: item.quantity,
          lineTotalGbp: Math.round(product.priceGbp * item.quantity * 100) / 100,
        });
      }
    }
    return lines;
  }, [persisted.basket]);

  const wishlistProducts = useMemo<Product[]>(() => {
    return persisted.wishlist
      .map((id) => getProductById(id))
      .filter((p): p is Product => Boolean(p));
  }, [persisted.wishlist]);

  const basketCount = useMemo(
    () => basketLines.reduce((acc, item) => acc + item.quantity, 0),
    [basketLines]
  );

  const wishlistCount = wishlistProducts.length;

  const subtotalGbp = useMemo(
    () =>
      Math.round(basketLines.reduce((acc, item) => acc + item.lineTotalGbp, 0) * 100) / 100,
    [basketLines]
  );

  const isInWishlist = useCallback(
    (productId: string) => persisted.wishlist.includes(productId),
    [persisted.wishlist]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      basket: persisted.basket,
      basketLines,
      wishlist: persisted.wishlist,
      wishlistProducts,
      basketCount,
      wishlistCount,
      subtotalGbp,
      isBasketOpen,
      isMobileMenuOpen,
      toastMessage,
      openBasket,
      closeBasket,
      openMobileMenu,
      closeMobileMenu,
      addToBasket,
      updateBasketQty,
      removeFromBasket,
      clearBasket,
      toggleWishlist,
      isInWishlist,
      clearWishlist,
      showToast,
    }),
    [
      persisted.basket,
      basketLines,
      persisted.wishlist,
      wishlistProducts,
      basketCount,
      wishlistCount,
      subtotalGbp,
      isBasketOpen,
      isMobileMenuOpen,
      toastMessage,
      openBasket,
      closeBasket,
      openMobileMenu,
      closeMobileMenu,
      addToBasket,
      updateBasketQty,
      removeFromBasket,
      clearBasket,
      toggleWishlist,
      isInWishlist,
      clearWishlist,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside <StoreProvider>");
  }
  return ctx;
}
