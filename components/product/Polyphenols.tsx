import Image from "next/image";
import { League_Spartan } from "next/font/google";
import { Check } from "lucide-react";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });

const IMAGE =
  "https://hellocanope.com/cdn/shop/files/DailyHealth_2000_x_2000_px_Instagram_Post_45.png?v=1787853881&width=1400";

const polyphenolPoints: { title: string }[] = [
  { title: "Supports a healthy inflammatory response*" },
  { title: "Helps protect cells from oxidative stress*" },
  { title: "Brain support*" },
  { title: "Contributes to heart health*" },
];

export default function Polyphenols() {
  return (
    <section className="bg-[#eef5ff]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:py-20 lg:grid-cols-2">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-4 py-1.5 text-xs font-bold uppercase text-amber-700">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Support whole-body wellness
          </span>

          <h2 className={`${spartan.className} mt-4 text-3xl leading-tight text-[#0160fd] md:text-4xl`}>
            The Power of Polyphenols - Now in Your Hands
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            <strong className="text-[#0160fd]">Polyphenols are nature&apos;s most powerful plant compounds</strong>{" "}
            - a natural shield that helps protect your cells from everyday oxidative stress. The problem is that most
            olive oil barely has any left...
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            Bottles on the grocery store shelf are blended, over-processed, and even years old by the time they reach
            you - <strong className="italic text-[#0160fd]">Canope</strong> is different. It is fresh, pure &amp;
            packed with over 578+ mg/kg lab-verified polyphenols to help support heart, skin, brain, and longevity. You
            will taste the difference from the first drop - bright, peppery, and unmistakably fresh. The way real olive
            oil is supposed to taste.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {polyphenolPoints.map(({ title }) => (
              <li
                key={title}
                className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef5ff]">
                  <Check className="h-4 w-4 text-[#0160fd]" strokeWidth={3} />
                </span>
                <span className="text-sm font-bold text-[#0160fd]">{title}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-square min-w-0 overflow-hidden rounded-3xl shadow-xl">
          <Image
            src={IMAGE}
            alt="Canope bottle, green olives and golden olive oil"
            fill
            sizes="(min-width: 1024px) 550px, 100vw"
            className="object-cover transition duration-700 hover:scale-105 motion-reduce:transition-none"
          />
        </div>
      </div>
    </section>
  );
}