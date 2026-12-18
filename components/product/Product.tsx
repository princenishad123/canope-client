"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { League_Spartan } from "next/font/google";
import {
  Award, BookOpen, Check, ChevronLeft, ChevronRight, Gift,
  Heart, Package, ShoppingCart, Star, Truck, type LucideIcon,
} from "lucide-react";
import { benefits, bundles, galleryImages, type Bundle } from "@/lib/productData";
import { addToCart } from "@/lib/cart";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });

const gifts: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: Truck, label: "Free shipping", value: "$6.95" },
  { icon: BookOpen, label: "Mediterranean Wellness Guide", value: "$19.00" },
];

const delivery: { icon: LucideIcon; label: string; from: number; to?: number }[] = [
  { icon: ShoppingCart, label: "Order today", from: 0 },
  { icon: Package, label: "Order ships", from: 1 },
  { icon: Gift, label: "Delivered", from: 2, to: 4 },
];

const trust: { icon: LucideIcon; label: string }[] = [
  { icon: Heart, label: "30-day love it guarantee" },
  { icon: Award, label: "Award winning flavor" },
  { icon: Truck, label: "Super fast delivery" },
];

// Date sirf client par padhi jaati hai, isliye hydration mismatch nahi hota
const subscribeNoop = () => () => {};
const getToday = () => new Date().toDateString();
const getServerToday = () => null;

function formatDate(today: string, offset: number): string {
  const date = new Date(today);
  date.setDate(date.getDate() + offset);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function ProductHero() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<Bundle["id"]>("three");
  const [subscribe, setSubscribe] = useState(true);
  const today = useSyncExternalStore(subscribeNoop, getToday, getServerToday);

  const total = galleryImages.length;
  const thumbsRef = useRef<HTMLDivElement>(null);

  // Active thumbnail ko strip ke center me laata hai (page scroll nahi hota)
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children.item(active);
    if (!strip || !(thumb instanceof HTMLElement)) return;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);
  const move = (step: number) => setActive((i) => (i + step + total) % total);

  const choose = (id: Bundle["id"]) => {
    setSelected(id);
    if (id !== "three") setSubscribe(false);
  };

  const handleStart = () => {
    const bundle = bundles.find((b) => b.id === selected);
    if (!bundle) return;

    addToCart({
      id: `${bundle.id}-${subscribe ? "sub" : "once"}`,
      name: "Canope High-Polyphenol Extra Virgin Olive Oil",
      variant: subscribe
        ? `${bundle.title} | 3 bottles every 3 months | Subscribe & Save | Skip, pause or cancel anytime`
        : `${bundle.title} | One-time purchase`,
      image: galleryImages[0].src,
      price: Number(bundle.price.replace(/[^0-9.]/g, "")),
      quantity: 1,
      subscribe,
    });

    router.push("/cart");
  };

  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-28 md:pb-20">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        {/* Gallery */}
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#eef5ff]">
            {galleryImages.map((image, i) => (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                aria-hidden={i !== active}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 580px, 100vw"
                className={`object-contain transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                  i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              />
            ))}
            {([[-1, ChevronLeft, "left-3", "Previous image"], [1, ChevronRight, "right-3", "Next image"]] as const).map(
              ([step, Icon, position, label]) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={() => move(step)}
                  className={`absolute top-1/2 ${position} -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-900 shadow-md transition hover:scale-110`}
                >
                  <Icon className="h-5 w-5" />
                </button>
              )
            )}
          </div>
          <div
            ref={thumbsRef}
            className="relative mt-4 flex gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {galleryImages.map((image, i) => (
              <button
                key={image.src}
                type="button"
                aria-label={`Show image ${i + 1}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition duration-300 ${
                  i === active ? "border-[#0160fd]" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={image.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Buy box */}
        <div className="min-w-0 text-slate-900">
          <div className="flex flex-wrap items-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n} className="bg-emerald-500 p-0.5">
                <Star className="h-3 w-3 fill-white text-white" />
              </span>
            ))}
            <span className="ml-1 text-xs text-slate-600">Trustpilot Rated 4.8/5 Stars</span>
          </div>

          <h1 className={`${spartan.className} mt-3 text-3xl leading-tight text-[#0160fd] md:text-4xl`}>
            Canope High-Polyphenol Extra Virgin Olive Oil
          </h1>
          <p className="mt-2 text-sm text-slate-500">Daily Longevity &amp; Wellness Support</p>
          <p className="mt-2 text-sm font-semibold text-[#0160fd]">
            Your simplest daily health upgrade. No pills. No powders. No complicated protocols. Just one delicious tablespoon a day.
          </p>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {benefits.map((text) => (
              <li key={text} className="flex gap-2 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-emerald-500 p-0.5 text-white" strokeWidth={4} />
                {text}
              </li>
            ))}
          </ul>

          <h2 className="mt-6 text-center text-sm font-bold">Save Big When You Bundle</h2>
          <div className="mt-4 space-y-4">
            {bundles.map((b) => (
              <button
                key={b.id}
                type="button"
                aria-pressed={selected === b.id}
                onClick={() => choose(b.id)}
                className={`relative flex w-full items-center justify-between gap-3 rounded-2xl border-2 p-4 text-left transition hover:shadow-md ${
                  selected === b.id ? "border-[#0160fd] bg-[#eef5ff]" : "border-slate-200"
                }`}
              >
                {b.badge && (
                  <span className="absolute -top-3 right-4 rounded-full bg-[#0160fd] px-3 py-1 text-[11px] font-bold text-white">
                    {b.badge}
                  </span>
                )}
                <span>
                  <span className="font-bold">{b.title}</span>
                  {b.save && <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold">{b.save}</span>}
                  <span className="block text-xs text-slate-500">{b.note}</span>
                </span>
                <span className="text-lg font-bold">{b.price}</span>
              </button>
            ))}
          </div>

          <label className="mt-4 flex cursor-pointer gap-3 rounded-2xl bg-[#eef5ff] p-4">
            <input
              type="checkbox"
              checked={subscribe}
              onChange={(e) => {
                setSubscribe(e.target.checked);
                if (e.target.checked) setSelected("three");
              }}
              className="mt-1 h-4 w-4 accent-[#0160fd]"
            />
            <span>
              <span className="block text-sm font-bold">Subscribe and Save</span>
              <span className="text-xs text-slate-600">3 bottles every 3 months. Skip, pause or cancel anytime.</span>
            </span>
          </label>

          <div className="mt-4 rounded-2xl border border-slate-300 p-4">
            <p className="text-center text-xs font-bold">Free gifts with your purchase</p>
            <div className="mt-3 grid grid-cols-2 gap-3 text-center">
              {gifts.map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <Icon className="mx-auto h-6 w-6 text-[#0160fd]" />
                  <p className="mt-1 text-xs text-slate-400">Free <s>{value}</s></p>
                  <p className="text-xs font-bold">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleStart}
            className="mt-5 w-full rounded-full bg-[#0160fd] py-4 font-bold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Start Now
          </button>

          <ol className="mt-5 grid grid-cols-3 text-center">
            {delivery.map(({ icon: Icon, label, from, to }) => (
              <li key={label}>
                <Icon className="mx-auto h-9 w-9 rounded-full bg-slate-900 p-2 text-white" />
                <p className="mt-2 min-h-4 text-xs font-bold">
                  {today && formatDate(today, from)}
                  {today && to !== undefined && ` - ${formatDate(today, to)}`}
                </p>
                <p className="text-xs text-slate-500">{label}</p>
              </li>
            ))}
          </ol>

          <p className="mt-5 rounded-xl bg-amber-100 px-4 py-3 text-center text-xs">
            <strong>Less than 1%</strong> of customers use our Money-Back Guarantee
          </p>

          <ul className="mt-5 grid grid-cols-3 gap-2 text-center">
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="text-xs font-semibold">
                <Icon className="mx-auto mb-1 h-6 w-6 text-[#0160fd]" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}