"use client";

import { useEffect, useRef, useState } from "react";
import { League_Spartan } from "next/font/google";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });

const stats: { value: number; suffix: string; label: string }[] = [
  { value: 578, suffix: "+ mg/kg", label: "Polyphenols" },
  { value: 100, suffix: "%", label: "Bioavailable" },
  { value: 100, suffix: "%", label: "Pure & unrefined" },
  { value: 5000, suffix: "+", label: "Research backed studies" },
];

const DURATION = 1600;

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  // Section screen par aate hi numbers ek baar count hote hain
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(Math.max((now - start) / DURATION, 0), 1);
          setProgress(1 - Math.pow(1 - t, 3));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
      <div ref={ref} className="rounded-3xl bg-[#0160fd] px-5 py-12 text-center text-white shadow-xl md:py-16">
        <h2 className={`${spartan.className} text-2xl md:text-3xl`}>Blue Zone Proven</h2>
        <dl className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map(({ value, suffix, label }) => (
            <div key={label} className="flex min-w-0 flex-col-reverse">
              <dt className="mt-1 text-xs font-bold uppercase text-blue-100">{label}</dt>
              <dd className="text-3xl tabular-nums md:text-5xl">
                {Math.round(value * progress).toLocaleString("en-US")}
                <span className={suffix.length > 2 ? "text-lg md:text-2xl" : ""}>{suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}