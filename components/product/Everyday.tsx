import Image from "next/image";
import { League_Spartan } from "next/font/google";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });
const CDN = "https://hellocanope.com/cdn/shop/files/";

const uses: { title: string; text: string; image: string }[] = [
  {
    title: "A Spoonful A Day",
    text: "Take one tablespoon every morning to maximize polyphenol absorption and kickstart your day.",
    image: `${CDN}hf_20260711_202616_c3e1869c-e950-4083-b5fe-63be1a1abdb6.png?v=1783802578&width=900`,
  },
  {
    title: "Drizzle & Finish",
    text: "Elevate salads, roasted vegetables, meats and warm bread with a bold, peppery flavor that enhances any dish.",
    image: `${CDN}Update_Bottle_Label_Lighting_Match_1.png?v=1781119804&width=900`,
  },
  {
    title: "Feel The Difference",
    text: "Customers report more energy, smoother digestion, and a visible glow within weeks of daily use.",
    image: `${CDN}ChatGPT_Image_Jun_6_2026_07_53_22_AM.png?v=1780712635&width=900`,
  },
];

export default function Everyday() {
  return (
    <section className="bg-gradient-to-br from-[#eef5ff] via-white to-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="mx-auto max-w-xl text-center">
          <h2 className={`${spartan.className} text-3xl text-[#0160fd] md:text-4xl`}>Elevate Your Everyday</h2>
          <p className="mt-3 text-sm text-slate-500">
            With a bold flavor and incredible benefits, there are endless ways to make Canope part of your life.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {uses.map(({ title, text, image }, i) => (
            <article
              key={title}
              className="group rounded-3xl bg-white p-3 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(min-width: 768px) 360px, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-110 motion-reduce:transition-none"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-[#0160fd]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-3">
                <h3 className={`${spartan.className} mt-2 text-xl uppercase text-[#0160fd]`}>{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}