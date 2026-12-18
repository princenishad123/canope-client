import Image from "next/image";
import Link from "next/link";
import { League_Spartan } from "next/font/google";
import { Brain, HeartPulse, PersonStanding, Sparkles } from "lucide-react";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });

const BENEFITS = [
  { icon: Brain, title: "Brain Health", text: "Helps support focus & mental clarity" },
  { icon: HeartPulse, title: "Heart Health", text: "Helps support cardiovascular health" },
  { icon: Sparkles, title: "Skin & Hair", text: "Helps support skin and hair from the inside" },
  { icon: PersonStanding, title: "Longevity", text: "Supports cellular vitality" },
];

export default function Tablespoon() {
  return (
    <section className="bg-linear-to-r from-[#eef3ff] to-white px-5 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[4fr_5fr]">
        <div className="relative mx-auto aspect-[7/10] w-full max-w-md overflow-hidden rounded-3xl bg-stone-200 shadow-xl">
          <Image src="https://hellocanope.com/cdn/shop/files/guy2-website_1_cropped2.jpg?v=1781117224&width=1400" alt="Man pointing at a bottle of Canope olive oil in a kitchen" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>

        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-5 py-2.5 text-xs font-bold tracking-widest text-[#0160fd]">
            <span className="h-2 w-2 rounded-full bg-[#0160fd]" />
            NATURE’S TRUE SUPERFOOD
          </p>
          <h2 className={`${display.className} mt-6 text-3xl leading-tight text-[#0160fd] md:text-5xl`}>
            A Tablespoon a Day Does So Much More Than You Think
          </h2>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0160fd] text-white">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0160fd]">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed tracking-wide text-slate-600">{text}</p>
              </li>
            ))}
          </ul>

          <Link href="/shop" className="mt-10 inline-block rounded-full bg-[#0160fd] px-10 py-5 text-sm font-extrabold tracking-wide text-white shadow-lg transition hover:-translate-y-1">
            SHOP NOW
          </Link>
        </div>
      </div>
    </section>
  );
}