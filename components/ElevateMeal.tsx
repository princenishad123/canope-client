import Image from "next/image";
import { League_Spartan } from "next/font/google";
import { Droplet, Heart, Utensils } from "lucide-react";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });

const USES = [
  { icon: Utensils, title: "Take it straight", text: "Just 1 tablespoon a day for powerful antioxidant support" },
  { icon: Droplet, title: "Drizzled on Fresh Foods", text: "Elevates salads, fresh breads, veggies, and meats with bold flavor" },
  { icon: Heart, title: "Enhance Your Cooking", text: "Perfect for Mediterranean, keto, and clean eating lifestyles" },
];

export default function ElevateMeal() {
  return (
    <section className="bg-[#eef5ff] px-5 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-[#0160fd] bg-white px-4 py-2 text-[11px] font-bold tracking-widest text-[#0160fd]">
            <span className="h-2 w-2 rounded-full bg-[#0160fd]" />
            HOW TO USE DAILY
          </p>
          <h2 className={`${display.className} mt-5 text-3xl text-[#0160fd] md:text-5xl`}>Elevate Every Meal.</h2>
          <p className="mt-7 font-extrabold tracking-wide text-[#0160fd]">Rich, Robust, And Perfectly Balanced.</p>
          <p className="mt-4 leading-relaxed tracking-wide text-slate-700">
            Canope captures the authentic flavor of a Mediterranean kitchen - where the finest olive oil transforms
            simple ingredients into extraordinary meals. When it tastes this good, eating healthy becomes effortless.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {USES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3 rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-[#0160fd]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-extrabold leading-tight text-[#0160fd]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-lg overflow-hidden rounded-3xl bg-stone-200 shadow-xl">
          <Image
            src="https://hellocanope.com/cdn/shop/files/Canope-over-food-mockup.png?v=1781098272&width=1400"
            alt="Canope olive oil being poured over a Greek salad"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}