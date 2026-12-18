import Image from "next/image";
import { League_Spartan } from "next/font/google";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });

const CDN = "https://hellocanope.com/cdn/shop/files/";

type Item =
  | { type: "photo"; image: string }
  | { type: "review"; name: string; text: string };

// Order = grid position, left to right
const ITEMS: Item[] = [
  { type: "photo", image: "girl3-website.jpg?v=1778015063&width=800" },
  {
    type: "review",
    name: "SARAH J.",
    text: "This is a top-tier Greek olive oil. You can immediately taste the freshness, and it has the bold, peppery finish typical of a high-quality Koroneiki early harvest. I appreciate the transparency of the HPLC lab verification—it’s rare to find that level of detail on the label. The bottle is well-made and keeps the oil fresh and arrived securely packaged. Definitely worth the price for the quality you get.",
  },
  { type: "photo", image: "girl1-website.jpg?v=1778013258&width=800" },
  {
    type: "review",
    name: "NICOLE",
    text: "First, fantastic packaging. Second, very large bottle. Third, nice aroma, flavor is perfect...even better when you add garlic. This a high quality oil that is good for you and makes cooking easier. I would recommend",
  },
  { type: "photo", image: "girl4-website.jpg?v=1778015895&width=800" },
  {
    type: "review",
    name: "JULIAN H.",
    text: "I have been cooking with this for about a week. It is absolutely amazing quality. My food flavors are excellent. Yes, the oil is fresh which makes the food taste better.",
  },
];

export default function CustomerStories() {
  return (
    <section className="bg-white px-5 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[11px] font-bold tracking-widest text-[#0160fd]">
            <span className="h-2 w-2 rounded-full bg-[#0160fd]" />
            REAL CUSTOMER STORIES
          </p>
          <h2 className={`${display.className} mt-4 text-3xl text-[#0160fd] md:text-5xl`}>Loved By Customers</h2>
          <p className="mt-4 tracking-wide text-slate-500">See how people enjoy Canope every day.</p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item) =>
            item.type === "photo" ? (
              <li key={item.image} className="relative min-h-[320px] overflow-hidden rounded-3xl bg-stone-200 shadow-lg">
                <Image src={CDN + item.image} alt="A customer with a bottle of Canope olive oil" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </li>
            ) : (
              <li key={item.name} className="rounded-3xl border border-slate-100 bg-slate-50 p-7 shadow-sm">
                <p className="text-xl tracking-wider text-amber-400" aria-label="5 out of 5 stars">★★★★★</p>
                <blockquote className="mt-4 text-sm italic leading-relaxed tracking-wide text-slate-700">“{item.text}”</blockquote>
                <p className="mt-5 text-xs font-extrabold tracking-wider text-[#0160fd]">— {item.name}</p>
              </li>
            )
          )}
        </ul>
      </div>
    </section>
  );
}