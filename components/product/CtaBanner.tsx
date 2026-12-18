import { League_Spartan } from "next/font/google";
import { ArrowRight } from "lucide-react";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });

export default function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-5 ">
      <div className="relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl bg-[#0160fd] p-8 text-center text-white shadow-xl shadow-blue-500/30 md:flex-row md:p-10 md:text-left">
        {/* halki diagonal stripes */}
        <span
          aria-hidden
          className="absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0_18px,rgba(255,255,255,0.05)_18px_36px)]"
        />
        <div className="relative">
          <h2 className={`${spartan.className} text-2xl md:text-3xl`}>Upgrade Your Daily Ritual</h2>
          <p className="mt-2 text-sm text-blue-100">Experience a true early-harvest Greek EVOO.</p>
        </div>
        <a
          href="#buy"
          className="group relative inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold uppercase text-[#0160fd] transition hover:-translate-y-0.5 hover:shadow-xl"
        >
          Try Canope risk free
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}