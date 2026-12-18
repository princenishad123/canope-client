import Image from "next/image";
import { League_Spartan } from "next/font/google";
import { Quote } from "lucide-react";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });
const CDN = "https://hellocanope.com/cdn/shop/files/";

interface Expert {
  name: string;
  role: string;
  text: string;
  image: string;
  isQuote: boolean; // false = study ka summary, quote marks nahi lagte
  source?: string;
}

const experts: Expert[] = [
  {
    name: "Harvard cohort study (JACC, 2022)",
    role: "92,000+ participants, up to 28 years, observational",
    text: "Higher olive oil consumption is linked with lower risk of premature death, including death from cardiovascular disease, cancer, neurodegenerative disease, and respiratory disease.",
    image: `${CDN}dr.jpg?v=1780672256&width=150`,
    isQuote: false,
    source: "https://pubmed.ncbi.nlm.nih.gov/35027106/",
  },
  {
    name: "Dr. Mark Hyman, MD",
    role: "Founder of the Cleveland Clinic Center for Functional Medicine, NYT bestselling author",
    text: "Replacing just 5 grams of margarine or mayonnaise with olive oil was associated with an 8-14% lower risk of dementia mortality. Why is olive oil so protective? It's packed with monounsaturated fats, polyphenols, and vitamin E, which have been shown to protect brain cells.",
    image: `${CDN}Mark-Hyman.png?v=1780677746&width=150`,
    isQuote: true,
  },
  {
    name: "Dr. Simon Poole, MD",
    role: "Cambridge physician, author of “The Olive Oil Diet”",
    text: "Two tablespoons of olive oil each day correlates with a 44% reduction in rates of heart disease.",
    image: `${CDN}Simon_Poole.png?v=1780677922&width=150`,
    isQuote: true,
  },
  {
    name: "Dr. Rhonda Patrick, PhD",
    role: "Biomedical scientist, PhD in biochemistry, founder of FoundMyFitness",
    text: "Olive oil components, such as polyphenols, beneficially affect stem cell integrity and differentiation, upregulate AMPK and sirtuins, and exert senolytic effects.",
    image: `${CDN}RhondaPatrick.png?v=1780683422&width=150`,
    isQuote: true,
  },
];

export default function Experts() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#eef5ff] px-4 py-1.5 text-xs font-bold uppercase text-[#0160fd]">
            5,000+ peer reviewed studies. Centuries of Mediterranean tradition.
          </span>
          <h2 className={`${spartan.className} mt-4 text-3xl text-[#0160fd] md:text-4xl`}>
            What The Experts Are Saying
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {experts.map(({ name, role, text, image, isQuote, source }) => (
            <figure
              key={name}
              className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-white p-6 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8"
            >
              <Quote
                aria-hidden
                className="absolute right-5 top-5 h-16 w-16 fill-[#eef5ff] text-[#eef5ff] transition duration-500 group-hover:scale-110"
              />
              <blockquote className="relative text-sm leading-relaxed text-slate-700 md:text-base">
                {isQuote ? `“${text}”` : text}
              </blockquote>
              <figcaption className="flex items-center gap-4 border-t border-slate-100 pt-5">
                <Image
                  src={image}
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-transparent transition group-hover:ring-[#0160fd]"
                />
                <div className="min-w-0">
                  <p className={`${spartan.className} text-slate-900`}>{name}</p>
                  <p className="text-xs font-semibold uppercase text-[#0160fd]">{role}</p>
                  {source && (
                    <a href={source} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-500 underline">
                      View study
                    </a>
                  )}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          These statements are about olive oil in general, not Canope specifically, and are not product endorsements.
        </p>
      </div>
    </section>
  );
}