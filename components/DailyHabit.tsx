import Image from "next/image";
import { League_Spartan } from "next/font/google";
import { Sparkle } from "lucide-react";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });

const CARDS = [
  {
    title: ["Longevity", "Researchers"],
    image: "https://hellocanope.com/cdn/shop/files/dr.jpg?v=1780672256&width=240",
    text: "High-polyphenol olive oil is one of the most evidence-backed daily interventions for cardiovascular and cognitive health.",
    tag: "5,000+ Published Studies",
  },
  {
    title: ["Blue Zone", "Centenarians"],
    image: "https://hellocanope.com/cdn/shop/files/Screenshot_2026-06-11_165119.png?v=1781176902&width=240",
    text: "The world’s longest-living populations share one non-negotiable habit - using high-polyphenol olive oil daily.",
    tag: "The Ancient Longevity Secret",
  },
  {
    title: ["Wellness", "Leaders"],
    image: "https://hellocanope.com/cdn/shop/files/guy2-website_1_cropped.jpg?v=1781117124&width=240",
    text: "Celebrities and biohackers are adopting high-polyphenol olive oil as the foundation of their daily health routines.",
    tag: "The Fastest-Growing Wellness Trend",
  },
];

export default function DailyHabit() {
  return (
    <section className="bg-[#eef5ff] px-5 py-16 md:py-20">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className={`${display.className} mx-auto max-w-4xl text-3xl leading-tight text-[#0160fd] md:text-5xl`}>
          The Daily Habit of the World’s Healthiest People
        </h2>
        <p className="mt-6 tracking-wide text-slate-500 md:text-lg">One ingredient. Thousands of years of proof.</p>
        <div className="mt-8 flex items-center justify-center gap-5 text-[#0160fd]">
          <span className="h-px w-20 bg-blue-200" />
          <Sparkle className="h-4 w-4 fill-current" />
          <span className="h-px w-20 bg-blue-200" />
        </div>

        <ul className="relative z-10 mt-12 grid gap-6 md:grid-cols-3 md:px-8">
          {CARDS.map((card) => (
            <li key={card.tag} className="flex flex-col items-center rounded-3xl border border-[#0160fd] bg-white/95 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center gap-3">
                <Image src={card.image} alt="" width={64} height={64} className="h-16 w-16 rounded-full border-2 border-[#0160fd] object-cover" />
                <h3 className="text-left text-lg font-extrabold leading-tight text-[#0160fd]">
                  {card.title[0]}
                  <br />
                  {card.title[1]}
                </h3>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-700">{card.text}</p>
              <div className="mt-auto pt-5">
                <span className="mx-auto block h-px w-12 bg-blue-300" />
                <p className="mt-4 text-xs font-bold text-[#0160fd]">{card.tag}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-3xl bg-stone-200 md:-mt-44 md:aspect-[25/9]">
          <Image src="https://hellocanope.com/cdn/shop/files/midsection-man-working-field_1.webp?v=1780984652&width=2200" alt="Hand picking green olives from a branch" fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover object-bottom" />
        </div>
      </div>
    </section>
  );
}