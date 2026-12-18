"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { isAxiosError } from "axios";
import { CreditCard, Loader2, Lock } from "lucide-react";
import { fetcher } from "@/lib/fetcher"; // apne fetcher ka path
import { clearCart, useCart } from "@/lib/cart";
import { httpRequest } from "@/lib/httpRequest";

declare global {
  interface Window {
    Razorpay: new (options: object) => { open: () => void; on: (event: string, cb: () => void) => void };
  }
}

type Order = { keyId: string; orderId: string; amount: number; currency: string };

const input = "w-full rounded-xl border border-slate-300 bg-white px-3 py-3.5 text-sm outline-none focus:border-[#0160fd]";
const money = (n: number) => `$${n.toFixed(2)}`;

const fields = [
  { name: "firstName", label: "First name", auto: "given-name", span: "col-span-3" },
  { name: "lastName", label: "Last name", auto: "family-name", span: "col-span-3" },
  { name: "address", label: "Address", auto: "address-line1", span: "col-span-6" },
  { name: "apartment", label: "Apartment, suite, etc. (optional)", auto: "address-line2", span: "col-span-6", optional: true },
  { name: "city", label: "City", auto: "address-level2", span: "col-span-6 sm:col-span-2" },
  { name: "state", label: "State", auto: "address-level1", span: "col-span-3 sm:col-span-2" },
  { name: "zip", label: "ZIP code", auto: "postal-code", span: "col-span-3 sm:col-span-2" },
  { name: "phone", label: "Phone (optional)", auto: "tel", span: "col-span-6", optional: true },
];

export default function CheckoutView() {
  const router = useRouter();
  const items = useCart();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [codeNote, setCodeNote] = useState(false);
  const [paid, setPaid] = useState("");

  const { data, isLoading, error } = useSWR("/auth/profile", fetcher, {
    shouldRetryOnError: false,
    revalidateIfStale: false,
    revalidateOnFocus: false,
  });
  // API response ke shape ke hisaab se ise adjust karein
  const user = data?.data?.data ?? data?.data ?? null;
  const loggedOut = !isLoading && (Boolean(error) || !user);

  useEffect(() => {
    if (loggedOut) router.replace("/sign-in");
  }, [loggedOut, router]);

  if (isLoading || loggedOut || !items) {
    return (
      <main className="grid min-h-screen place-items-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#0160fd]" aria-label="Loading" />
      </main>
    );
  }

  if (paid || !items.length) {
    return (
      <main className="min-h-screen px-5 pt-32 text-center text-slate-900">
        <h1 className="text-2xl font-bold">{paid ? "Payment successful" : "Your cart is empty"}</h1>
        {paid && <p className="mt-2 text-sm text-slate-600">Payment ID: {paid}</p>}
        <Link href="/product/high-polyphenol-extra-virgin-olive-oil" className="mt-6 inline-block text-[#0160fd] underline">
          Continue shopping
        </Link>
      </main>
    );
  }

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const pay = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!window.Razorpay) return setMessage("Payment is still loading. Please try again.");
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setBusy(true);
    setMessage("");
    try {
      const notes = Object.fromEntries(Object.entries({ ...form, email: user.email ?? "" }).map(([k, v]) => [k, v.slice(0, 256)]));
      const res = await httpRequest.post("/order/create", { items, notes }, { withCredentials: true });
      const order: Order = res.data?.data ?? res.data;
      if (!order?.keyId || !order?.orderId) throw new Error("Invalid response from payment server");
      const checkout = new window.Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: "Canope",
        prefill: {
          name: `${form.firstName} ${form.lastName}`,
          email: user.email,
          contact: form.phone,
          method: "card",
        },
        theme: { color: "#0160fd" },
        handler: async (response: Record<string, string>) => {
          try {
            await httpRequest.post("/order/verify", response, { withCredentials: true });
            setPaid(response.razorpay_payment_id);
            clearCart();
          } catch {
            setMessage("We could not verify your payment. Please contact support before paying again.");
          }
          setBusy(false);
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      checkout.on("payment.failed", () => setMessage("Payment failed. Please try another card."));
      checkout.open();
    } catch (err) {
      setMessage(
        isAxiosError(err)
          ? (err.response?.data?.error ?? err.response?.data?.message ?? err.message)
          : err instanceof Error ? err.message : "Something went wrong"
      );
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 text-slate-900 lg:grid lg:grid-cols-[1.15fr_1fr]">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />

      <aside className="bg-slate-100 px-5 py-8 lg:order-2 lg:px-10">
        <div className="max-w-md lg:sticky lg:top-28">
          {items.map((item) => (
            <div key={item.id} className="mb-4 flex gap-4 text-sm">
              <div className="relative h-16 w-16 shrink-0 rounded-xl border bg-white">
                <Image src={item.image} alt="" fill sizes="64px" className="rounded-xl object-cover" />
                <span className="absolute -right-2 -top-2 rounded-md bg-black px-1.5 text-xs text-white">{item.quantity}</span>
              </div>
              <div className="flex-1">
                <p>{item.name}</p>
                <p className="text-xs text-slate-500">{item.variant}</p>
              </div>
              <p>{money(item.price * item.quantity)}</p>
            </div>
          ))}
          <div className="flex gap-2">
            <input aria-label="Discount code" placeholder="Discount code" className={input} />
            <button type="button" onClick={() => setCodeNote(true)} className="rounded-xl bg-slate-200 px-4 text-sm">Apply</button>
          </div>
          {codeNote && <p className="mt-1 text-xs text-slate-600">Discount codes are not available yet.</p>}
          <dl className="mt-5 grid grid-cols-2 gap-y-2 text-sm">
            <dt>Subtotal</dt><dd className="text-right">{money(total)}</dd>
            <dt>Shipping</dt><dd className="text-right">Free</dd>
            <dt className="text-lg font-bold">Total</dt><dd className="text-right text-lg font-bold">USD {money(total)}</dd>
          </dl>
        </div>
      </aside>

      <form onSubmit={pay} className="w-full max-w-lg justify-self-end px-5 py-8">
        <p className="w-fit rounded-full border px-4 py-2 text-sm shadow-sm">{user.email}</p>

        <h2 className="mt-6 text-xl font-semibold">Delivery</h2>
        <div className="mt-3 grid grid-cols-6 gap-3">
          <select name="country" aria-label="Country/Region" autoComplete="country-name" className={`${input} col-span-6`}>
            <option>United States</option>
            <option>India</option>
          </select>
          {fields.map((f) => (
            <input key={f.name} name={f.name} aria-label={f.label} placeholder={f.label} autoComplete={f.auto}
              required={!f.optional} maxLength={200} className={`${input} ${f.span}`} />
          ))}
        </div>

        <h2 className="mt-6 text-lg font-semibold">Shipping method</h2>
        <p className="mt-2 flex justify-between rounded-xl bg-slate-100 p-4 text-sm"><span>Standard shipping</span><b>Free</b></p>

        <h2 className="mt-8 text-xl font-semibold">Secure Checkout</h2>
        <div className="mt-3 rounded-xl border-2 border-[#0160fd] bg-[#eef5ff] p-4">
          <p className="flex items-center gap-2 text-sm font-semibold"><CreditCard className="h-5 w-5" /> Credit or debit card</p>
          <p className="mt-2 flex items-center gap-2 text-xs text-slate-600">
            <Lock className="h-3.5 w-3.5" /> You will enter your card details in Razorpay’s secure window.
          </p>
        </div>

        {items.some((i) => i.subscribe) && (
          <p className="mt-5 text-xs text-slate-600">This payment covers your first delivery only. You will not be charged automatically.</p>
        )}
        {message && <p role="alert" className="mt-4 text-sm text-red-600">{message}</p>}
        <button type="submit" disabled={busy} className="mt-4 w-full rounded-xl bg-[#0160fd] py-4 font-bold text-white disabled:opacity-60">
          {busy ? "Processing…" : "Complete Purchase"}
        </button>
      </form>
    </main>
  );
}