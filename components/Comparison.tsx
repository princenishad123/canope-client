import Image from "next/image";
import { League_Spartan } from "next/font/google";
import { Check, X } from "lucide-react";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });

const ORDINARY = [
  "Low or No Polyphenols",
  "Harvested Too Late",
  "Blended from multiple regions",
  "Just another cooking oil",
];

const CANOPE = [
  "High-Polyphenol (578+ mg/kg)",
  "Early-Harvest (Peak Potency)",
  "Single Origin From Greece",
  "Whole-Body Wellness Benefits",
];

function List({ items, icon: Icon, iconClass, textClass }:any) {
  return (
    <ul className="mt-7 space-y-4">
      {items.map((item:any) => (
        <li key={item} className={`flex items-center gap-4 text-sm tracking-wide md:text-base ${textClass}`}>
          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border ${iconClass}`}>
            <Icon className="h-4 w-4" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Comparison() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f5f8ff] to-white px-5 py-16 md:py-20">
      {/* Blurred background bottles */}
      <Image src="/comparison/bottle.png" alt="" width={120} height={360} className="absolute left-[8%] top-4 -z-10 hidden -rotate-6 opacity-40 blur-[3px] lg:block" />
      <Image src="/comparison/bottle.png" alt="" width={280} height={840} className="absolute -right-6 top-0 -z-10 hidden rotate-6 opacity-40 blur-[3px] lg:block" />

      <div className="mx-auto max-w-4xl text-center">
        <h2 className={`${display.className} text-3xl text-[#0160fd] md:text-5xl`}>
          Not All Olive Oil Is Created Equal...
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed tracking-wide text-slate-500">
          Most olive oils are low-quality, over processed, and stripped of the compounds that actually make them healthy.
        </p>

        <div className="relative mt-14 grid items-center gap-10 text-left md:grid-cols-2 md:gap-8">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
            <h3 className={`${display.className} border-b border-slate-200 pb-6 text-center text-xl text-slate-500`}>
              ORDINARY OLIVE OIL
            </h3>
            <List items={ORDINARY} icon={X} iconClass="border-red-300 text-red-500" textClass="text-slate-500" />
          </div>

          <span aria-hidden className={`${display.className} absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-blue-100 bg-white text-blue-300 shadow md:grid`}>
            VS
          </span>

          <div className="relative rounded-3xl border border-[#0160fd] bg-white p-7 pt-10 shadow-xl md:pb-9">
            <span className="absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap rounded-b-xl bg-[#0160fd] px-5 py-2 text-[11px] font-extrabold tracking-widest text-white">
              SUPERIOR CHOICE
            </span>
            <h3 className="border-b border-slate-200 pb-6">
              <span className="sr-only">Canope</span>
              {/* The white logo, recoloured blue with a CSS mask */}
              <span aria-hidden className="mx-auto block h-11 w-56 bg-[#0160fd] [mask:url(/canope-logo.png)_center/contain_no-repeat]" />
            </h3>
            <List items={CANOPE} icon={Check} iconClass="border-[#0160fd] text-[#0160fd]" textClass="font-semibold text-slate-800" />
          </div>
        </div>
      </div>
    </section>
  );
}