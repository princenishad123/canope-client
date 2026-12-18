import Image from "next/image";
import { League_Spartan } from "next/font/google";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });

const CDN = "https://hellocanope.com/cdn/shop/files/";

const STEPS = [
  {
    title: "Early Harvested by Hand",
    text: "We harvest early in the season, while the olives are still green and bursting with polyphenols.",
    image: "IMG_0042.jpg?v=1785523520&width=900",
  },
  {
    title: "Cold-Pressed Fresh",
    text: "Pressed within hours of harvest to lock in powerful nutrients and bold flavor.",
    image: "Screenshot_2026-09-25_at_1.37.45_PM.png?v=1790368703&width=900",
  },
  {
    title: "Lab Tested Quality",
    text: "Third-party verified for purity and potency - including polyphenols - Oleocanthal and Hydroxytyrosol.",
    image: "neal-markham-etcHtCsL3Os-unsplash_1.webp?v=1780984665&width=900",
  },
];

export default function QualitySource() {
  return (
    <section className="bg-gradient-to-br from-[#eaf1ff] via-white to-[#f1f3f8] px-5 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-[11px] font-bold tracking-widest text-[#0160fd]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#0160fd]" />
          FROM THE SUN DRENCHED GROVES OF GREECE
        </p>
        <h2 className={`${display.className} mt-5 text-3xl text-[#0160fd] md:text-5xl`}>
          Quality Starts At The Source
        </h2>
        <p className="mt-5 max-w-xl leading-relaxed tracking-wide text-slate-800">
          Canope is sourced from ancient Greek groves, where the Mediterranean sun and salty coastal air produce the
          world’s healthiest, most flavorful olive oil.
        </p>

        <ol className="mt-12 grid gap-7 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-3xl bg-white p-5 shadow-[0_10px_40px_rgba(1,96,253,0.1)] transition hover:-translate-y-1">
              <div className="relative aspect-[9/8] overflow-hidden rounded-2xl bg-stone-200">
                <Image src={CDN + step.image} alt={step.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                <span className={`${display.className} absolute left-3 top-3 grid h-11 w-11 place-items-center rounded-xl bg-[#0160fd] text-white`}>
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-extrabold text-slate-900">{step.title}</h3>
              <p className="mt-2 pb-2 text-sm leading-relaxed tracking-wide text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}