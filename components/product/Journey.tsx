import { League_Spartan } from "next/font/google";
import { Check } from "lucide-react";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });

const highlights: { value: string; label: string }[] = [
  { value: "578+", label: "mg/kg polyphenols" },
  { value: "One", label: "simple daily wellness habit" },
];

const steps: { title: string; points: string[] }[] = [
  {
    title: "Week 1: Early Shifts",
    points: ["Digestion starts to feel lighter*", "Bloating begins to settle*", "Mornings feel a little easier*"],
  },
  {
    title: "Month 1: Energy Returns",
    points: [
      "Steadier daily energy*",
      "Less brain fog and afternoon fatigue*",
      "Your immune system feels more resilient*",
    ],
  },
  {
    title: "Month 2: Gut + Immune Sync",
    points: [
      "Improved regularity and gut comfort*",
      "Your body feels like it's finally in balance*",
      "You feel more “in control” of your health*",
    ],
  },
  {
    title: "Month 3+: Long-Term Balance",
    points: [
      "Steady energy becomes your new normal*",
      "Cravings and crashes feel like they're in the past*",
      "Your gut, immune, and metabolic systems running like they should*",
      "Canope becomes part of who you are, not just what you take*",
    ],
  },
];

export default function Journey() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:py-20 lg:grid-cols-2">
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <span className="rounded-full bg-[#eef5ff] px-4 py-1.5 text-xs font-bold uppercase text-[#96691c]">
            What to expect
          </span>
          <h2 className={`${spartan.className} mt-4 text-3xl leading-tight text-[#0160fd] md:text-4xl`}>
            Your Wellness Journey Starts with Canope.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
            Canope is built for daily use, not quick fixes. Here&apos;s how things tend to shift once it&apos;s part of
            your morning ritual.
          </p>
          <div className="mt-6 grid max-w-md grid-cols-2 gap-3">
            {highlights.map(({ value, label }) => (
              <div key={label} className="rounded-2xl bg-white p-4 shadow-sm">
                <p className={`${spartan.className} text-2xl text-[#96691c]`}>{value}</p>
                <p className="text-xs font-bold text-slate-700">{label}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-md text-xs text-slate-500">
            *Individual results vary. These statements have not been evaluated by the Food and Drug Administration.
          </p>
        </div>

        <ol className="min-w-0">
          {steps.map(({ title, points }, i) => (
            <li key={title} className="group relative flex gap-4 pb-6 last:pb-0 md:gap-6">
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute bottom-0 left-6 top-12 w-px bg-[#b8862f]/30" />
              )}
              <span
                className={`${spartan.className} flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#b8862f] text-lg text-white shadow-lg transition group-hover:scale-110`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1 rounded-3xl bg-white p-6 shadow-md transition duration-300 group-hover:translate-x-1 group-hover:shadow-xl">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef5ff]">
                  <Check className="h-4 w-4 text-[#96691c]" strokeWidth={3} />
                </span>
                <h3 className={`${spartan.className} mt-4 text-lg text-[#0160fd]`}>{title}</h3>
                <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-slate-600">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}