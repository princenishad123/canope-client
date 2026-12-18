import Image from "next/image";
import Link from "next/link";
import { League_Spartan } from "next/font/google";
import { ArrowRight, Check } from "lucide-react";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });

const CDN = "https://hellocanope.com/cdn/shop/files/";

const COMPOUNDS = [
  {
    name: "Oleocanthal",
    summary: "Rare compound found only in premium early-harvest olive oil",
    points: ["Supports cellular repair", "Helps protect against premature aging"],
    image: "polyphenols.png?v=1777507181&width=240",
  },
  {
    name: "Oleacein",
    summary: "A rare polyphenol studied for its antioxidant properties",
    points: ["Help protect against oxidative stress", "Promotes cardiovascular health"],
    image: "Screenshot_2026-04-29_at_4.54.34_PM.png?v=1777507202&width=240",
  },
  {
    name: "Hydroxytyrosol",
    summary: "One Of Nature's most powerful antioxidants",
    points: ["Helps to protect cells from daily damage", "Helps to boost natural energy"],
    image: "Screenshot_2026-04-29_at_4.54.46_PM.png?v=1777507216&width=240",
  },
  {
    name: "Squalene",
    summary: "The Compound That Helps To Promote Healthy Skin",
    points: ["Helps skin elasticity & glow", "Helps promote skin hydration"],
    image: "Screenshot_2026-04-29_at_4.54.20_PM.png?v=1777507230&width=240",
  },
];

export default function InsideBottle() {
  return (
    <section className="bg-gradient-to-b from-[#dfe9ff] to-white px-5 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-100/60 px-4 py-2 text-[11px] font-bold tracking-widest text-[#0160fd]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#0160fd]" />
              4 CLINICALLY-STUDIED COMPOUNDS DOING DIFFERENT JOBS
            </p>
            <h2 className={`${display.className} mt-4 text-3xl text-[#0160fd] md:text-5xl`}>
              What’s Inside Your Bottle
            </h2>
          </div>
          <ul className="flex flex-wrap gap-3">
            {["Third-party lab tested", "Early harvest quality"].map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-lg bg-white/80 px-4 py-2.5 text-xs font-bold text-slate-800 shadow-sm">
                <Check className="h-4 w-4 text-[#0160fd]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-2">
          {COMPOUNDS.map((c, i) => (
            <li key={c.name} className="rounded-3xl bg-white p-6 shadow-[0_10px_40px_rgba(1,96,253,0.08)] md:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <span className={`${display.className} grid h-9 w-9 place-items-center rounded-lg bg-[#0160fd] text-white`}>
                    {i + 1}
                  </span>
                  <h3 className={`${display.className} mt-5 text-xl text-[#0160fd]`}>{c.name}</h3>
                  <p className="mt-2 max-w-sm text-sm font-bold text-slate-800">{c.summary}</p>
                </div>
                <Image src={CDN + c.image} alt="" width={112} height={112} className="h-20 w-20 shrink-0 rounded-2xl object-cover shadow-lg sm:h-28 sm:w-28" />
              </div>
              <ul className="mt-5 space-y-3">
                {c.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm tracking-wide text-slate-600">
                    <span className="h-3.5 w-3.5 shrink-0 rounded-full border-4 border-[#0160fd]" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <Link href="/shop" className="inline-flex items-center gap-3 rounded-full bg-[#0160fd] px-9 py-4 text-sm font-extrabold tracking-wide text-white shadow-lg transition hover:-translate-y-1">
            SHOP NOW <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}