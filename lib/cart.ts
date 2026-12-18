import { useSyncExternalStore } from "react";

export type CartItem = {
  id: string; // bundle + purchase type
  name: string;
  variant: string;
  image: string;
  price: number;
  quantity: number;
  subscribe: boolean;
};

const KEY = "canope-cart";
const EVENT = "canope-cart-change";
const EMPTY: CartItem[] = [];

let lastRaw: string | null = null;
let lastItems = EMPTY;

// Same raw string par same array return hota hai (useSyncExternalStore ke liye zaroori)
export function getCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw !== lastRaw) {
      const data: unknown = raw ? JSON.parse(raw) : [];
      lastItems = Array.isArray(data) ? (data as CartItem[]) : EMPTY;
      lastRaw = raw;
    }
  } catch {
    return EMPTY;
  }
  return lastItems;
}

function save(items: CartItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(EVENT));
  } catch (error) {
    console.error("Cart save nahi hua", error);
  }
}

export function addToCart(item: CartItem) {
  const items = getCart();
  const exists = items.some((i) => i.id === item.id);
  save(
    exists
      ? items.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i,
        )
      : [...items, item],
  );
}

export function setQuantity(id: string, quantity: number) {
  save(
    getCart().map((i) =>
      i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i,
    ),
  );
}

export function removeItem(id: string) {
  save(getCart().filter((i) => i.id !== id));
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback); // dusre tab ke changes
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

// Server par null, taaki "empty cart" ka flash ya hydration error na aaye
export const useCart = () =>
  useSyncExternalStore(subscribe, getCart, () => null);

export function clearCart() {
  save([]);
}
