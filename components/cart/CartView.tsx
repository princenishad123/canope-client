"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { League_Spartan } from "next/font/google";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { removeItem, setQuantity, useCart } from "@/lib/cart";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });
const PRODUCT_URL = "/product/high-polyphenol-extra-virgin-olive-oil";
const money = (n: number) => `$${n.toFixed(2)}`;

export default function CartView() {
  const items = useCart();
  const router = useRouter();

  if (!items) return <main className="min-h-screen" aria-busy="true" />;

  if (items.length === 0) {
    return (
      <main className="mx-auto min-h-screen max-w-6xl px-5 pt-32 text-center text-slate-900">
        <ShoppingCart className="mx-auto h-12 w-12 text-[#0160fd]" />
        <h1 className={`${spartan.className} mt-4 text-4xl`}>Your cart is empty</h1>
        <Link href={PRODUCT_URL} className="mt-6 inline-block rounded-full bg-[#0160fd] px-8 py-3 font-bold text-white">
          Continue shopping
        </Link>
      </main>
    );
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const hasSubscription = items.some((i) => i.subscribe);

  const checkout = () => router.push("/checkout");

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-5 pb-20 pt-28 text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className={`${spartan.className} text-4xl md:text-5xl`}>Your cart</h1>
        <Link href={PRODUCT_URL} className="text-[#0160fd] hover:underline">Continue shopping</Link>
      </div>

      <div className="mt-10 flex justify-between border-b border-slate-200 pb-4 text-xs tracking-widest text-slate-500">
        <span>PRODUCT</span>
        <span>TOTAL</span>
      </div>

      <ul>
        {items.map((item) => (
          <li key={item.id} className="flex gap-4 border-b border-slate-200 py-8 md:gap-10">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#eef5ff] md:h-40 md:w-40">
              <Image src={item.image} alt={item.name} fill sizes="160px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className={`${spartan.className} max-w-sm text-lg leading-snug`}>{item.name}</h2>
              <p className="mt-2 max-w-md text-sm text-slate-600">{item.variant}</p>
              <p className="mt-1 text-sm text-slate-500">{money(item.price)} each</p>

              <div className="mt-4 flex items-center gap-4">
                <div className="flex items-center rounded-full border border-slate-300">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={item.quantity <= 1}
                    onClick={() => setQuantity(item.id, item.quantity - 1)}
                    className="p-3 disabled:opacity-30"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-semibold" aria-live="polite">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity(item.id, item.quantity + 1)}
                    className="p-3"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-slate-500 hover:text-red-600"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
            <p className="text-lg">{money(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>

      <div className="ml-auto mt-12 w-full max-w-md">
        <div className="flex justify-between text-xl font-bold">
          <span className={spartan.className}>Subtotal</span>
          <span>{money(subtotal)} USD</span>
        </div>
        <button
          type="button"
          onClick={checkout}
          className="mt-4 w-full rounded-lg bg-[#0160fd] py-4 font-bold text-white transition hover:bg-blue-700"
        >
          Check out
        </button>
        <div className="mt-4 grid grid-cols-3 gap-3 font-bold">
          {[
            ["Shop Pay", "bg-[#5a31f4] text-white"],
            ["PayPal", "bg-[#ffc439] text-[#003087]"],
            ["G Pay", "bg-black text-white"],
          ].map(([label, style]) => (
            <button key={label} type="button" onClick={checkout} className={`rounded-lg py-3 ${style}`}>
              {label}
            </button>
          ))}
        </div>
        {hasSubscription && (
          <p className="mt-5 text-sm leading-7 text-slate-600">
            One or more of the items in your cart is a recurring purchase. By continuing, I agree to the{" "}
            <Link href="/cancellation-policy" className="underline">cancellation policy</Link> and authorize you to
            charge my payment method at the prices, frequency and dates listed until I cancel.
          </p>
        )}
      </div>
    </main>
  );
}