"use client";
import { useState, type FormEvent,useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { League_Spartan, Sacramento } from "next/font/google";
import { ArrowUp, Camera, Music2, Users } from "lucide-react";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });
const script = Sacramento({ subsets: ["latin"], weight: "400" });

const COLUMNS = [
  {
    title: "QUICK LINKS",
    links: [
      ["Home", "/"],
      ["About Us", "/about"],
      ["Contact Us", "/contact"],
      ["Harvest Info", "/harvest"],
      ["Manage Subscription", "/subscription"],
    ],
  },
  {
    title: "PAGES",
    links: [
      ["Terms & Conditions", "/terms"],
      ["Privacy Policy", "/privacy"],
      ["Shipping Policy", "/shipping"],
      ["Refund Policy", "/refund"],
    ],
  },
];

// Add your real profile URLs
const SOCIALS = [
  { label: "Instagram", href: "#", icon: Camera },
  { label: "Facebook", href: "#", icon: Users },
  { label: "TikTok", href: "#", icon: Music2 },
];

const PAYMENTS = ["Amazon", "Amex", "Apple Pay", "Diners", "Discover", "Google Pay", "Mastercard", "PayPal", "Shop Pay", "Visa"];
const subscribe = () => () => {};
export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const year = useSyncExternalStore(
  subscribe,
  () => new Date().getFullYear(), // browser mein
  () => 2026                      // prerender mein
);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: send `email` to your newsletter service
    setMessage("Newsletter signup is not connected yet.");
  };

  return (
    <footer className="bg-[#0057ff] px-5 pb-8 pt-16 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
          <div>
            <Image src="/canope-logo.png" alt="Canope" width={192} height={38} className="h-auto w-48" />
            <p className={`${script.className} mt-5 text-2xl`}>live positive. spread the love.</p>
            <p className="mt-4 text-sm leading-relaxed tracking-wide text-white/90">
              Premium, high-polyphenol extra virgin olive oil crafted for powerful daily wellness.
            </p>
            <ul className="mt-6 flex gap-3">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a href={href} aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-[#0057ff]">
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className={`${display.className} text-sm tracking-widest`}>{col.title}</h3>
              <ul className="mt-6 space-y-4 text-sm tracking-wide text-white/80">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="transition hover:text-white">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className={`${display.className} text-sm tracking-widest`}>JOIN THE RITUAL</h3>
            <p className="mt-6 text-sm leading-relaxed text-white/90">
              Subscribe to unlock exclusive discounts and early access to drops.
            </p>
            <form onSubmit={onSubmit} className="mt-4 flex rounded-full border border-white/20 bg-white/10 p-1">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" aria-label="Email" className="w-full min-w-0 bg-transparent px-4 text-sm outline-none placeholder:text-white/60" />
              <button type="submit" className="rounded-full bg-white/10 px-5 py-3 text-xs font-extrabold tracking-widest transition hover:bg-white hover:text-[#0057ff]">
                JOIN
              </button>
            </form>
            <p role="status" className="mt-2 text-xs text-white/80">{message}</p>
          </div>
        </div>

        <p className="mx-auto mt-14 max-w-4xl border border-white/50 p-5 text-center text-xs leading-relaxed">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended
          to diagnose, treat, cure or prevent any disease.
        </p>

        <div className="mt-14 flex flex-col items-center gap-6 border-t border-white/15 pt-7 text-xs text-white/80 lg:flex-row lg:justify-between">
        <p>© {year} Canope. All rights reserved.</p>
          <p className="underline">Built by Digital Heroes</p>
          <ul className="flex max-w-md flex-wrap justify-center gap-2">
            {PAYMENTS.map((p) => (
              <li key={p} className="rounded bg-white px-2 py-1 text-[10px] font-bold text-slate-800">{p}</li>
            ))}
          </ul>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3 font-bold tracking-widest">
            BACK TO TOP
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}