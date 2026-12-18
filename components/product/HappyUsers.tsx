import { League_Spartan } from "next/font/google";
import { Star } from "lucide-react";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });

interface Review {
  name: string;
  title: string;
  text: string;
  isSample?: boolean;
}

// SAMPLE text sirf design ke liye hai. Asli review daalte waqt isSample hata dein.
const sampleText: [title: string, text: string][] = [
  [
    "Loved the authentic taste",
    "The taste is really fresh and natural. You can feel the quality from the very first use. Definitely worth trying."
  ],
  [
    "A lovely aroma and flavour",
    "I loved the aroma and rich flavour. It adds a beautiful touch to everyday meals without overpowering the food."
  ],
  [
    "Perfect for everyday use",
    "I've been using it regularly in my meals, especially with salads and homemade food. Great quality and a lovely experience."
  ],
  [
    "Premium quality packaging",
    "The bottle looks elegant and feels premium. Packaging is neat, secure and easy to use. Overall, a great product."
  ],
  [
    "Smooth delivery experience",
    "My order arrived safely and was properly packed. The overall ordering and delivery experience was smooth."
  ],
  [
    "Makes cooking more enjoyable",
    "I've tried using it in different dishes and really liked the flavour it brings. A wonderful addition to my kitchen."
  ],
  [
    "A thoughtful gifting choice",
    "Bought this as a gift and absolutely loved the presentation. It looks premium and makes a lovely gift for someone special."
  ],
  [
    "Definitely ordering again",
    "After trying it for the first time, I'm happy with the quality. It's become one of my favourites and I'll definitely order again."
  ],
];

const reviews: Review[] = sampleText.map(([title, text], i) => ({
  name: `Sample Customer ${i + 1}`,
  title,
  text,
  isSample: true,
}));

const hasSamples = reviews.some((review) => review.isSample);

// Har column me saare reviews hain, bas alag order me
const columns: { offset: number; direction: "normal" | "reverse"; seconds: number; visibility: string }[] = [
  { offset: 0, direction: "normal", seconds: 45, visibility: "" },
  { offset: 2, direction: "reverse", seconds: 55, visibility: "hidden sm:block" },
  { offset: 4, direction: "normal", seconds: 50, visibility: "hidden lg:block" },
  { offset: 6, direction: "reverse", seconds: 60, visibility: "hidden lg:block" },
];

function ReviewCard({ name, title, text, isSample }: Review) {
  return (
    <article className="rounded-3xl border border-slate-100 bg-white p-5 shadow-md transition duration-300 hover:border-[#0160fd] hover:shadow-xl">
      <div className="flex gap-1" role="img" aria-label="5 out of 5 stars">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className="bg-emerald-500 p-0.5">
            <Star className="h-3 w-3 fill-white text-white" />
          </span>
        ))}
      </div>
  
      <h3 className="mt-3 text-sm font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
      <div className="mt-4 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef5ff] font-bold text-[#0160fd]">
          {name.charAt(0)}
        </span>
        <span className="text-sm font-semibold text-slate-900">{name}</span>
      </div>
    </article>
  );
}

export default function HappyUsers() {
  return (
    <section className="bg-[#0160fd] px-4 py-16 md:px-24 md:py-20">
      <style>{`@keyframes review-scroll { from { transform: translateY(0); } to { transform: translateY(-50%); } }`}</style>

      <div className="text-center">
        <span className="rounded-full bg-[#eef5ff] px-4 py-1.5 text-xs font-bold uppercase text-[#0160fd]">
          {hasSamples ? "Sample layout" : "Customer reviews"}
        </span>
        <h2 className={`${spartan.className} mt-4 text-3xl text-white md:text-4xl`}>Happy Canope Users</h2>
        <p className="mt-2 text-sm text-blue-100">
          {hasSamples ? "Preview text. Real customer reviews will appear here." : "Canope customers sharing their experiences."}
        </p>
      </div>

      <div className="mt-10 grid h-[560px] gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] motion-reduce:overflow-y-auto sm:grid-cols-2 lg:grid-cols-4">
        {columns.map(({ offset, direction, seconds, visibility }) => {
          const list = [...reviews.slice(offset), ...reviews.slice(0, offset)];
          return (
            <div key={offset} className={`min-w-0 ${visibility}`}>
              <div
                className="animate-[review-scroll_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none"
                style={{ animationDuration: `${seconds}s`, animationDirection: direction }}
              >
                {/* Do copies taaki loop seamless rahe */}
                {[0, 1].map((copy) => (
                  <div key={copy} aria-hidden={copy === 1} className="flex flex-col gap-4 pb-4">
                    {list.map((review) => (
                      <ReviewCard key={review.name} {...review} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}