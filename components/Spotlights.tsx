"use client";

import { useRef } from "react";
import Image from "next/image";
import { League_Spartan } from "next/font/google";
import { ChevronLeft, ChevronRight } from "lucide-react";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });

const CDN = "https://hellocanope.com/cdn/shop/files/";

const IMAGES = [
  "Screenshot_2026-05-16_at_1.11.02_PM_400x400_crop_center.png?v=1778962284",
  "Mark-Hyman_400x400_crop_center.png?v=1780677746",
  "dr_400x400_crop_center.jpg?v=1780672256",
  "Screenshot_2026-05-16_at_1.18.27_PM_400x400_crop_center.png?v=1778962720",
  "Screenshot_2026-05-16_at_1.21.28_PM_400x400_crop_center.png?v=1778962907",
  "Simon_Poole_400x400_crop_center.png?v=1780677922",
  "Screenshot_2026-05-16_at_1.25.56_PM_400x400_crop_center.png?v=1778963168",
  "RhondaPatrick_400x400_crop_center.png?v=1780683422",
];

// Add only verified quotes that you have permission to use
const QUOTES = IMAGES.map((file, i) => ({
  name: `Name ${i + 1}`,
  quote: "A shot of olive oil and lemon. That has been in my morning must without fail for, like, the last few months. It helps coat the gut. I think it's a good detox. It really kind of just tastes like a big gulp of salad dressing.",
  image: CDN + file,
}));

export default function Spotlight() {
  const track = useRef<HTMLUListElement>(null);

  const slide = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null | undefined;
    if (!el || !card) return;
    const step = card.offsetWidth + 24;
    const max = el.scrollWidth - el.clientWidth;
    let left = el.scrollLeft + dir * step;
    // Loop back around at either end
    if (dir > 0 && el.scrollLeft >= max - 5) left = 0;
    if (dir < 0 && el.scrollLeft <= 5) left = max;
    el.scrollTo({ left, behavior: "smooth" });
  };

  const arrow = "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0160fd] shadow-lg transition hover:scale-110";

  return (
    <section className="bg-[#0160fd] py-16 text-center text-white md:py-20">
      <div className="mx-auto max-w-xl px-5">
        <p className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[11px] font-extrabold tracking-widest text-[#0160fd]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0160fd]" />
          TRUSTED WELLNESS NOTES
        </p>
        <h2 className={`${display.className} mt-5 text-3xl md:text-5xl`}>In The Spotlight</h2>
        <p className="mt-5 text-sm leading-relaxed tracking-wide text-white/90 md:text-base">
          See what doctors, wellness experts, biohackers and celebrities all say about using high-polyphenol olive
          oil daily *Not a direct endorsement for Canope
        </p>
      </div>

      <div className="relative mt-12">
        <ul ref={track} className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {QUOTES.map((q) => (
            <li key={q.image} className="flex min-h-[460px] w-[80vw] max-w-[340px] shrink-0 snap-center flex-col items-center rounded-3xl bg-[#f5faff] p-7 text-[#0160fd]">
              <Image src={q.image} alt={q.name} width={112} height={112} className="h-28 w-28 rounded-full border-4 border-[#0160fd] object-cover" />
              <blockquote className="mt-8 text-sm italic leading-7 tracking-wide">“{q.quote}”</blockquote>
              <p className={`${display.className} mt-auto pt-6 text-xl`}>–{q.name}</p>
            </li>
          ))}
        </ul>
        <button onClick={() => slide(-1)} aria-label="Previous" className={`${arrow} left-3`}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button onClick={() => slide(1)} aria-label="Next" className={`${arrow} right-3`}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}