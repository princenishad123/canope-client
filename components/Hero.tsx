import Image from "next/image";
import Link from "next/link";
import { League_Spartan } from "next/font/google";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#8ea3d6_22%,#0033a8_58%,#00237a_100%)] px-5 py-14 text-white md:px-10 lg:py-20 xl:px-[75px]">
      <span aria-hidden className={`${display.className} pointer-events-none absolute left-[8%] top-1/3 -z-10 select-none text-[28vw] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)]`}>
        CANOPE
      </span>

      <div className="mx-auto grid max-w-[1750px] items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="inline-flex items-center gap-3 rounded-full border border-cyan-300/50 bg-sky-300/30 px-6 py-3.5 text-xs font-bold tracking-widest text-[#0052e0] sm:text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#0160fd]" />
            LIMITED SUPPLY AVAILABLE
          </p>

          <h1 className={`${display.className} mt-8 text-[clamp(2.4rem,9.5vw,4.5rem)] leading-[1.08] tracking-tight drop-shadow-lg lg:text-[clamp(2.75rem,4.9vw,5.9rem)]`}>
            Upgrade Your Health.
            <br />
            Elevate Every Meal.
          </h1>

          <p className="mt-8 max-w-[760px] text-base leading-relaxed tracking-wide text-white/85 md:text-xl xl:text-[22px]">
            Canope is a high-polyphenol extra virgin olive oil from the sun-drenched groves of Greece. Our
            fourth-generation family estate sits near the sandy shores of the Mediterranean, where salty sea air and
            mineral-rich soil produce some of the most flavorful, nutrient-dense olive oil in the world.
          </p>

          <Link href="/shop" className="mt-12 inline-block rounded-full bg-[#0057ff] px-11 py-6 font-extrabold tracking-wide shadow-[0_10px_35px_rgba(0,140,255,0.35)] transition hover:-translate-y-1">
            TRY IT TODAY!
          </Link>

          <div className="mt-12 flex flex-wrap items-center gap-4 font-bold tracking-wide">
            <span className="text-yellow-400" aria-label="5 out of 5 stars">★★★★★</span>
            <span className="text-white/90">Join Thousands Of Happy Customers</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[838px]">
          <div className="relative aspect-square overflow-hidden rounded-[32px] border border-black/60 bg-stone-200 shadow-2xl md:rounded-[44px]">
            <Image src="/hero.webp" alt="Canope olive oil bottle beside bread dipped in oil" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>

          <span className="absolute -left-2 top-16 rounded-full bg-white px-5 py-3 text-xs font-extrabold text-slate-900 shadow-xl md:-left-6 md:px-7 md:py-5 md:text-base">
            🔥 TRENDING
          </span>
          <span className="absolute -right-2 bottom-16 rounded-full bg-cyan-400 px-5 py-3 text-xs font-extrabold text-slate-900 shadow-xl md:-right-6 md:px-6 md:py-5 md:text-base">
            PREMIUM QUALITY
          </span>

          {/* Rotating seal */}
          <div className="absolute -right-2 -top-6 h-24 w-24 md:-right-8 md:h-[150px] md:w-[150px]">
            <svg viewBox="0 0 150 150" aria-hidden className="h-full w-full animate-[spin_12s_linear_infinite] motion-reduce:animate-none">
              <circle cx="75" cy="75" r="75" fill="#0160fd" />
              <path id="seal" d="M75 75 m-57 0 a57 57 0 1 1 114 0 a57 57 0 1 1 -114 0" fill="none" />
              <text fill="#fff" fontSize="14" fontWeight="800">
                <textPath href="#seal" textLength="352">HIGH-POLYPHENOL • GREEK •</textPath>
              </text>
              <circle cx="75" cy="75" r="38" fill="#fff" />
            </svg>
            <span aria-hidden className="absolute inset-0 m-auto h-[10%] w-[48%] bg-[#0160fd] [mask:url(/canope-logo.png)_center/contain_no-repeat]" />
          </div>
        </div>
      </div>
    </section>
  );
}