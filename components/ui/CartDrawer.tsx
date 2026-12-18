"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { removeItem, setQuantity, type CartItem } from "@/lib/cart";

const money = (n: number) => `$${n.toFixed(2)}`;

type Props = { open: boolean; items: CartItem[]; onClose: () => void; titleClass: string };

export default function CartDrawer({ open, items, onClose, titleClass }: Props) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <aside
      role="dialog"
      aria-label="Your cart"
      className={`fixed right-0 top-0 z-50 flex h-dvh w-[92vw] max-w-md flex-col bg-white text-slate-900 shadow-2xl transition-all duration-500 ease-out motion-reduce:transition-none ${
        open ? "visible translate-x-0" : "invisible translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between border-b border-blue-100 p-5">
        <h2 className={`${titleClass} text-3xl text-[#0160fd]`}>Your cart</h2>
        <button onClick={onClose} aria-label="Close cart" className="grid h-11 w-11 place-items-center rounded-full bg-blue-50 text-[#0160fd]">
          <X className="h-5 w-5" strokeWidth={3} />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="grid flex-1 place-content-center gap-4 p-5 text-center">
          <p className="font-semibold">Your cart is empty</p>
          <Link href="/product/high-polyphenol-extra-virgin-olive-oil" onClick={onClose} className="rounded-full bg-[#0160fd] px-8 py-3 font-bold text-white">
            Continue shopping
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex-1 overflow-y-auto px-5">
            {items.map((item) => (
              <li key={item.id} className="flex gap-4 border-b border-slate-100 py-5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-blue-50">
                  <Image src={item.image} alt="" fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold">{item.name}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.variant}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center rounded-full border border-slate-200">
                      <button aria-label="Decrease quantity" disabled={item.quantity <= 1} onClick={() => setQuantity(item.id, item.quantity - 1)} className="p-2 disabled:opacity-30">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-7 text-center text-sm font-bold">{item.quantity}</span>
                      <button aria-label="Increase quantity" disabled={item.quantity >= 20} onClick={() => setQuantity(item.id, item.quantity + 1)} className="p-2 disabled:opacity-30">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="font-bold">{money(item.price * item.quantity)}</p>
                    <button aria-label={`Remove ${item.name}`} onClick={() => removeItem(item.id)} className="p-1 text-slate-400 hover:text-red-600">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-blue-100 p-5">
            <div className="flex justify-between text-lg font-bold">
              <span>Subtotal</span>
              <span>{money(subtotal)} USD</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">Free shipping</p>
            <Link href="/checkout" onClick={onClose} className="mt-4 block rounded-full bg-[#0160fd] py-4 text-center font-extrabold text-white hover:bg-blue-700">
              Checkout
            </Link>
            <Link href="/cart" onClick={onClose} className="mt-3 block text-center text-sm font-semibold text-[#0160fd] underline">
              View cart
            </Link>
          </div>
        </>
      )}
    </aside>
  );
}