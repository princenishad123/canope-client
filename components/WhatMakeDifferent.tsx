import Image from "next/image";
import { League_Spartan } from "next/font/google";
import { Bean, Droplet, Globe, Leaf } from "lucide-react";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });

// Order: left top, left bottom, right top, right bottom
const FEATURES = [
  {
    icon: Leaf,
    title: "Rich in Polyphenols",
    text: "Polyphenols are the antioxidants behind every health benefit olive oil is known for. Canope is third-party tested at 578+ mg/kg — most grocery store oils test well below 100.",
    position: "lg:col-start-1 lg:row-start-1",
  },
  {
    icon: Bean,
    title: "Early Harvested & Cold-Pressed",
    text: "Harvested early in the season while the olives are still green and bursting with polyphenols. Pressed within hours to lock in potent nutrients and bold flavor.",
    position: "lg:col-start-1 lg:row-start-2",
  },
  {
    icon: Globe,
    title: "Single-Origin",
    text: "Most “extra virgin” olive oils are blended from multiple countries and multiple harvests. Canope comes from a single estate in Greece, where the sun, soil, and salty coastal air produce polyphenol levels no other region can match.",
    position: "lg:col-start-3 lg:row-start-1",
  },
  {
    icon: Droplet,
    title: "Purity You Can Trust",
    text: "Small batch bottled, traditionally harvested, and third-party tested to ensure exceptional taste, quality, and consistency.",
    position: "lg:col-start-3 lg:row-start-2",
  },
];

function Stat({ value, label, className }:any) {
  return (
    <div className={`absolute rounded-2xl bg-white/95 px-5 py-4 shadow-xl ${className}`}>
      <p className={`${display.className} text-2xl text-[#0160fd] md:text-3xl`}>{value}</p>
      <p className="mt-1 text-[11px] font-bold tracking-wider text-slate-500">{label}</p>
    </div>
  );
}

export default function WhatMakesDifferent() {
  return (
    <section className="bg-white px-5 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-5 py-2.5 text-xs font-bold tracking-widest text-[#0160fd]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0160fd]" />
            THE FOUNDATION OF HEALTH
          </p>
          <h2 className={`${display.className} mt-6 text-3xl text-[#0160fd] md:text-5xl`}>
            What Makes Canope Different?
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1.3fr_1fr]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-stone-200 md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-auto">
            <Image src="https://hellocanope.com/cdn/shop/files/Canope-Main.png?v=1781634969&width=900" alt="Two Canope bottles in a basket of green olives" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            <Stat value="578+ mg/kg" label="POLYPHENOLS" className="left-5 top-5" />
            <Stat value="4 hours" label="COLD PRESSED" className="bottom-5 right-5" />
          </div>

          {FEATURES.map(({ icon: Icon, title, text, position }) => (
            <article key={title} className={`rounded-3xl border border-[#0160fd]/70 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${position}`}>
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-blue-100 bg-blue-50 text-[#0160fd]">
                <Icon className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 text-xl font-extrabold text-[#0160fd]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed tracking-wide text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}