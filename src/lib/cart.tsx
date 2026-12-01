"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";

export type CartLine = { slug: string; quantity: number };

type Cart = {
  lines: CartLine[];
  count: number;
  add: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
};

const CartContext = createContext<Cart | null>(null);
const STORAGE_KEY = "marenholt-cart";
const EMPTY: CartLine[] = [];

let stored: CartLine[] | null = null;
const listeners = new Set<() => void>();

function read() {
  if (stored) return stored;
  try {
    stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as CartLine[];
  } catch {
    stored = EMPTY;
  }
  return stored;
}

function write(next: CartLine[]) {
  stored = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const actions = {
  add(slug: string) {
    const lines = read();
    write(
      lines.some((line) => line.slug === slug)
        ? lines.map((line) => (line.slug === slug ? { ...line, quantity: line.quantity + 1 } : line))
        : [...lines, { slug, quantity: 1 }],
    );
  },
  setQuantity(slug: string, quantity: number) {
    const lines = read();
    write(quantity < 1 ? lines.filter((line) => line.slug !== slug) : lines.map((line) => (line.slug === slug ? { ...line, quantity } : line)));
  },
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  const value = useMemo<Cart>(() => ({ lines, count: lines.reduce((sum, line) => sum + line.quantity, 0), ...actions }), [lines]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}
