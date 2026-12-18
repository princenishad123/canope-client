import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type BreakdownItem = {
  id: string;
  name: string;
  monthlyCost: number;
};

const BREAKDOWN_ITEMS: BreakdownItem[] = [
  { id: "antioxidants", name: "High-Potency Antioxidants", monthlyCost: 45 },
  { id: "anti-inflammatories", name: "Natural Anti-Inflammatories", monthlyCost: 35 },
  { id: "coq10", name: "CoQ10 (Heart Vitality)", monthlyCost: 30 },
  { id: "brain", name: "Brain Health & Nootropics (BDNF)", monthlyCost: 50 },
  { id: "gut", name: "Prebiotics & Gut Health Support", monthlyCost: 40 },
  { id: "longevity", name: "Longevity & Cellular Repair (AMPK/Nrf2)", monthlyCost: 65 },
  { id: "collagen", name: "Collagen", monthlyCost: 25 },
];

// TODO: apni asli pricing yahan daalo
const CANOPE_MONTHLY_PRICE = 40;
const SAVINGS_RANGE_LABEL = "$2,600 – $3,000";
const CTA_HREF = "/products/canope-extra-virgin-olive-oil";
const BOTTLE_IMAGE =
  "https://hellocanope.com/cdn/shop/files/DailyHealth_2000_x_2000_px_17.png?v=1787859726&width=600";

const formatUsd = (value: number): string =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const traditionalTotal: number = BREAKDOWN_ITEMS.reduce(
  (sum, item) => sum + item.monthlyCost,
  0
);
const yearlySavings: number = (traditionalTotal - CANOPE_MONTHLY_PRICE) * 12;

export default function OneBottle() {
  return (
    <section className="relative overflow-hidden">
      {/* split background (desktop) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden grid-cols-2 md:grid"
      >
        <div className="bg-[#0160fd]" />
        <div className="bg-[#0040b0]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:grid md:grid-cols-2">
        {/* LEFT */}
        <div className="-mx-5 bg-[#0160fd] px-5 py-16 md:mx-0 md:bg-transparent md:px-0 md:py-20 md:pr-12">
          <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white">
            Replace the clutter
          </span>

          <h2 className="mt-5 text-4xl uppercase leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            <span className="block font-light">One bottle.</span>
            <span className="block font-light">Full support.</span>
            <span className="block font-bold text-[#c9dcff]">
              Save up to {formatUsd(3000)}/yr.
            </span>
          </h2>

          <Link
            href={CTA_HREF}
            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-wide text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            Try Canope risk free
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <div className="relative mt-10 w-full max-w-sm pb-10 pr-8 sm:pr-12">
            <div className="relative aspect-square overflow-hidden rounded-sm bg-sky-300">
              <Image
                src={BOTTLE_IMAGE}
                alt="Hands holding a bottle of Canope high-polyphenol olive oil"
                fill
                sizes="(min-width: 768px) 384px, 80vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* gold badge */}
            <div className="absolute bottom-0 right-0 flex h-36 w-36 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#ecc873] to-[#c18a1f] px-3 text-center shadow-[0_10px_40px_rgba(233,180,60,0.45)] sm:h-44 sm:w-44">
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#4a0f0f] sm:text-[10px]">
                Annual savings
              </span>
              <span className="mt-1 text-lg font-extrabold leading-tight text-[#4a0f0f] sm:text-2xl">
                {SAVINGS_RANGE_LABEL}
              </span>
              <span className="mt-1 text-xs font-medium text-[#4a0f0f] sm:text-sm">
                per year
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="-mx-5 flex flex-col justify-between gap-10 bg-[#0040b0] px-5 py-16 md:mx-0 md:bg-transparent md:px-0 md:py-20 md:pl-12">
          <div>
            <h3 className="font-[family-name:var(--font-league-spartan)] text-lg font-extrabold uppercase tracking-wide text-white">
              Monthly breakdown
            </h3>

            <ul className="mt-5">
              {BREAKDOWN_ITEMS.map((item) => (
                <li
                  key={item.id}
                  className="group flex items-center justify-between gap-4 border-b border-white/10 py-4 last:border-b-0"
                >
                  <span className="text-sm font-medium tracking-wide text-white/85 transition-colors duration-300 group-hover:text-white sm:text-base">
                    {item.name}
                  </span>
                  <span className="shrink-0 text-sm font-bold text-white sm:text-base">
                    {formatUsd(item.monthlyCost)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm transition-colors duration-300 hover:bg-white/15">
            <div className="flex items-center justify-between text-sm text-white/90 sm:text-base">
              <span className="font-medium">Your Traditional Supplements</span>
              <span className="font-semibold">{formatUsd(traditionalTotal)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm text-white/90 sm:text-base">
              <span className="font-medium">Canope High-Polyphenol Olive Oil</span>
              <span className="font-semibold">{formatUsd(CANOPE_MONTHLY_PRICE)}</span>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-4">
              <span className="text-sm font-bold uppercase tracking-wide text-[#c9dcff]">
                You save per year
              </span>
              <span className="font-[family-name:var(--font-league-spartan)] text-2xl font-extrabold text-white">
                {formatUsd(yearlySavings)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}