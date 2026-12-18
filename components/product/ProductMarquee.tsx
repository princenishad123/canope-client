import { Check } from "lucide-react";

const marqueeItems: { label: string }[] = [
  { label: "Lab-Tested Quality" },
  { label: "Single Origin Greece" },
  { label: "Cold-Pressed" },
  { label: "Early-Harvest" },
  { label: "High-Polyphenol" },
  { label: "30-Day Money-Back Guarantee" },
];

export default function ProductMarquee() {
  return (
    <section aria-label="Product highlights" className="overflow-hidden bg-[#eef5ff] py-4 my-8">
      <style>{`@keyframes product-marquee { to { transform: translateX(-50%); } }`}</style>
      <div className="flex w-max animate-[product-marquee_30s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
        {/* List do baar hai taaki loop bina jump ke chale */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {marqueeItems.map(({ label }) => (
              <li
                key={label}
                className="flex items-center gap-2 whitespace-nowrap px-6 text-sm font-bold uppercase text-slate-900"
              >
                <Check className="h-4 w-4 rounded bg-emerald-500 p-0.5 text-white" strokeWidth={4} />
                {label}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}