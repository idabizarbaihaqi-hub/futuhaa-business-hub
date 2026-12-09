import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import { products, type Product } from "@/data/products";

type CartLine = { product: Product; qty: number };
type Cart = {
  qty: Record<string, number>;
  lines: CartLine[];
  count: number;
  total: number;
  set: (id: string, qty: number) => void;
  clear: () => void;
};

export const cartLines = (qty: Record<string, number>): CartLine[] =>
  products.flatMap((product) => {
    const q = qty[product.id] ?? 0;
    return q > 0 ? [{ product, qty: q }] : [];
  });

export const cartTotal = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

const CartContext = createContext<Cart | null>(null);

/** In-memory cart for the design preview. Swap the state for a persisted store when a backend exists. */
export function CartProvider({ children, initial = {} }: { children: ReactNode; initial?: Record<string, number> }) {
  const [qty, setQty] = useState<Record<string, number>>(initial);
  const value = useMemo<Cart>(() => {
    const lines = cartLines(qty);
    return {
      qty,
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: cartTotal(lines),
      set: (id, q) => setQty((prev) => ({ ...prev, [id]: Math.max(0, q) })),
      clear: () => setQty({}),
    };
  }, [qty]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}

export function Stepper({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  return (
    <div className="inline-flex h-8 items-center rounded-full border bg-card text-sm font-bold">
      <button aria-label={`Kurangi ${label}`} onClick={() => onChange(value - 1)} className="grid h-full w-8 place-items-center rounded-l-full hover:bg-accent">−</button>
      <span className="w-7 text-center tabular-nums">{value}</span>
      <button aria-label={`Tambah ${label}`} onClick={() => onChange(value + 1)} className="grid h-full w-8 place-items-center rounded-r-full hover:bg-accent">+</button>
    </div>
  );
}
