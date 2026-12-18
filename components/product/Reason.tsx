"use client";

import { useState } from "react";
import Image from "next/image";
import { League_Spartan } from "next/font/google";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });
const CDN = "https://hellocanope.com/cdn/shop/files/";

const reasons: { tab: string; title: string; text: string; image: string; alt: string; imageRight?: boolean }[] = [
  {
    tab: "Reason 1",
    title: "01 - It Fights Oxidative Stress",
    text: "Think of oxidative stress as “biological rusting” inside the body, caused by pollution, stress, and processed foods. The polyphenols in Canope are some of the most potent antioxidants ever discovered that fight this from the inside - helping to support joint comfort, healthy metabolic function, cardiovascular and cognitive health, as well as skin and cellular vitality.",
    image: `${CDN}DailyHealth_2000_x_2000_px_18.png?v=1787890757&width=1070`,
    alt: "A couple walking in a Greek seaside village",
  },
  {
    tab: "Reason 2",
    title: "02 - Your Body Was Designed for Real Food. Not Lab-Made Formulas.",
    text: "Your body evolved to recognize nutrients in their complex, natural state - not as isolated powders in a capsule. Unlike lab-made supplements that often lack the necessary co-factors for absorption, Canope provides a synergistic matrix of 200+ phenolic compounds that your body knows exactly how to use.",
    image: `${CDN}girl-taking_shot.png?v=1782926227&width=1070`,
    alt: "A woman holding a spoonful of olive oil",
    imageRight: true,
  },
  {
    tab: "Reason 3",
    title: "Backed by Over 5,000+ Peer-Reviewed Studies",
    text: "High-polyphenol olive oil isn't a “viral” trend; it’s one of the most researched compounds in nutritional science. From Harvard to the Mediterranean, thousands of studies link high-polyphenol intake to a healthy inflammatory response, better heart health, and a sharper mind as you age.",
    image: `${CDN}Amazon-Main-v2_1.jpg?v=1780522806&width=1070`,
    alt: "Canope high-polyphenol olive oil bottle with olives",
  },
];

export default function Reasons() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 className={`${spartan.className} text-center text-3xl text-[#0160fd] md:text-4xl`}>
          Three Reasons Why Canope Is Different From Everything You&apos;ve Tried
        </h2>

        <div role="tablist" className="relative mt-8 grid grid-cols-3 rounded-full border border-[#0160fd] p-1">
          {/* Sliding blue background */}
          <span
            aria-hidden
            className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-[#0160fd] shadow-lg shadow-blue-500/30 transition-transform duration-500 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(${active * 100}%)` }}
          />
          {reasons.map(({ tab }, i) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`relative rounded-full py-3 text-sm font-semibold transition-colors duration-300 ${
                active === i ? "text-white" : "text-[#0160fd]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Saare panels ek hi jagah stacked hain, isliye height jump nahi hoti */}
        <div className="mt-10 grid">
          {reasons.map((reason, i) => (
            <div
              key={reason.tab}
              role="tabpanel"
              className={`col-start-1 row-start-1 grid min-w-0 items-center gap-8 transition-all duration-500 motion-reduce:transition-none md:grid-cols-2 md:gap-12 ${
                active === i ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0"
              }`}
            >
              <div
                className={`relative mx-auto aspect-square w-full max-w-lg overflow-hidden rounded-3xl shadow-xl ${
                  reason.imageRight ? "md:order-2" : ""
                }`}
              >
                <Image src={reason.image} alt={reason.alt} fill sizes="(min-width: 768px) 512px, 100vw" className="object-cover" />
              </div>
              <div className="text-center">
                <h3 className={`${spartan.className} text-2xl text-[#0160fd] md:text-3xl`}>{reason.title}</h3>
                <p className="mt-4 leading-loose text-slate-700">{reason.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}