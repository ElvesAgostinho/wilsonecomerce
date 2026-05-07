/**
 * Wilson Ecommerce — Cart Store
 * localStorage-based cart with compatibility for both
 * the legacy Product type (catalog.ts) and new Supabase Product type.
 */
import { useSyncExternalStore } from "react";

// Flexible product type that works with both legacy and Supabase products
export type CartProduct = {
  id: string;
  sku: string;
  name: string;
  price: number;
  stock: number;
  // Legacy fields
  image?: string;
  brand?: string;
  category?: string;
  reviews?: number;
  oldPrice?: number;
  flash?: boolean;
  description?: string;
  // Supabase fields
  main_image?: string;
  old_price?: number;
  is_flash?: boolean;
  reviews_count?: number;
  rating?: number;
  is_active?: boolean;
  brands?: { name: string };
  categories?: { slug: string; name: string };
  [key: string]: unknown;
};

export type CartItem = { product: CartProduct; qty: number };

type State = { items: CartItem[]; wishlist: string[] };

const KEY = "wilson-ecommerce-state";
let state: State = load();
const listeners = new Set<() => void>();

function load(): State {
  if (typeof window === "undefined") return { items: [], wishlist: [] };
  try {
    return JSON.parse(localStorage.getItem(KEY) || "") || { items: [], wishlist: [] };
  } catch {
    return { items: [], wishlist: [] };
  }
}

function save() {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useCart() {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

export const cartActions = {
  add(product: CartProduct, qty = 1) {
    const i = state.items.findIndex((it) => it.product.id === product.id);
    if (i >= 0) {
      state = {
        ...state,
        items: state.items.map((it, idx) => idx === i ? { ...it, qty: it.qty + qty } : it),
      };
    } else {
      state = { ...state, items: [...state.items, { product, qty }] };
    }
    save();
  },
  remove(id: string) {
    state = { ...state, items: state.items.filter((it) => it.product.id !== id) };
    save();
  },
  setQty(id: string, qty: number) {
    state = {
      ...state,
      items: state.items.map((it) =>
        it.product.id === id ? { ...it, qty: Math.max(1, qty) } : it
      ),
    };
    save();
  },
  clear() {
    state = { ...state, items: [] };
    save();
  },
  toggleWish(id: string) {
    state = {
      ...state,
      wishlist: state.wishlist.includes(id)
        ? state.wishlist.filter((x) => x !== id)
        : [...state.wishlist, id],
    };
    save();
  },
};

export const cartTotals = (items: CartItem[]) => {
  const subtotal = items.reduce((s, it) => s + it.product.price * it.qty, 0);
  const shipping = subtotal >= 50000 ? 0 : 3500;
  const iva = Math.round(subtotal * 0.14);
  return { subtotal, shipping, iva, total: subtotal + shipping + iva };
};
