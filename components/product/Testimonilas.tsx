import Image from "next/image";
import { League_Spartan } from "next/font/google";
import { ArrowRight, Quote } from "lucide-react";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });

const testimonials: { name: string; age: number; image: string; quote: string }[] = [
  {
    name: "Ali Q.",
    age: 42,
    image: "https://hellocanope.com/cdn/shop/files/aliq-2.png?v=1788387069&width=800",
    quote:
      "I am such a cheap person normally, so spending $42 on olive oil felt almost criminal. BUT when I tell you I feel so much better than I normally do, it would be an understatement! I have bread and olive oil at least 3 times a week. This olive oil is by far a million times better than anything I have bought at the store. My coworker also stated this kind of olive oil is great to take essentially as a wellness shot and man was she right! My gut feels better and I do not feel as sluggish. The size for the price is a great value for the money! The bottle is also really pretty so that helps :). This stuff is amazing, tastes good, makes you feel good, and it's a pretty bottle lol. It has me hooked!",
  },
];

export default function Testimonial() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        {testimonials.map(({ name, age, image, quote }) => (
          <figure key={name} className="grid items-center gap-10 md:grid-cols-[2fr_3fr] lg:gap-16">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm -rotate-2 overflow-hidden rounded-3xl shadow-xl transition duration-500 hover:rotate-0 motion-reduce:transition-none">
              <Image
                src={image}
                alt={`${name}, Canope customer`}
                fill
                sizes="(min-width: 768px) 384px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="relative min-w-0">
              <Quote aria-hidden className="absolute -top-8 -left-2 h-16 w-16 fill-[#eef5ff] text-[#eef5ff]" />
              <blockquote className="relative text-base italic leading-relaxed text-slate-800 md:text-lg">
                “{quote}”
              </blockquote>
              <figcaption className="mt-6">
                <p className={`${spartan.className} text-xl text-[#0160fd]`}>- {name}</p>
                <p className="text-xs font-bold uppercase text-slate-500">Age {age}</p>
              </figcaption>
              <a
                href="#buy"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#0160fd] px-8 py-4 text-sm font-bold uppercase text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Try Canope risk free
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}