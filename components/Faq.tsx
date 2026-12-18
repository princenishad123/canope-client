"use client";

import { useState } from "react";
import Link from "next/link";
import { League_Spartan } from "next/font/google";
import { Plus } from "lucide-react";

const display = League_Spartan({ subsets: ["latin"], weight: "800" });

// Apne answers yahan likho
const FAQS = [
  { question: "What exactly are polyphenols?", answer: "Polyphenols are natural plant compounds that act as the olive tree's own defense system. When you consume them, they perform the same protective role in your body - supporting a healthy inflammatory response, neutralizing free radicals, and supporting cellular repair. Think of them as little fire extinguishers for your cells. Canope contains 578+ mg/kg of these compounds, verified by independent third-party testing." },

  { question: "How is Canope different from the olive oil I already use?", answer: "Most grocery store olive oils contain between 50–100 mg/kg of polyphenols - and most don't disclose this number at all. Canope is made from 100% Koroneiki olives, harvested early (when polyphenol content peaks), cold-pressed within hours, and independently tested at 578+ mg/kg. That's 10x more potent than what's likely sitting in your kitchen right now. If your current oil doesn't tingle in the back of your throat, it's missing most of the good stuff." },


  { question: "What does it taste like?", 
    answer: "Rich, vibrant, and peppery. You'll notice a distinctive throat tingle if you take it straight - that's the Oleocanthal, a powerful anti-inflammatory compound, letting you know it's there. It's bold enough to enjoy as a daily shot, and delicious enough to dip bread in, drizzle over salads, or pour over eggs, meats or grilled veggies. It tastes like real, fresh olive oil should." },

  { question: "How quickly will I notice a difference?", answer: "Most customers report feeling more energy and mental clarity within the first 1–2 weeks. Deeper benefits like reduced joint stiffness, improved skin quality, and better digestion typically emerge within 30–60 days of consistent daily use. The polyphenols work cumulatively - the longer you use it, the more your body benefits." },
  { question: "How much should I take per day?", answer: "One tablespoon daily is the recommended serving. You can take it straight as a shot, or use it as a finishing oil on any meal. Some customers prefer it in the morning on an empty stomach; others drizzle it over lunch or dinner. There's no wrong way -  consistency is what matters." },
  { question: "Is it safe to take with medications?", answer: "Yes! Canope is a whole food - 100% extra virgin olive oil. It's not a supplement or pharmaceutical. That said, if you're on blood thinners or any medication where dietary fat intake is a concern, we recommend consulting your doctor before adding it to your routine." },
  { question: "Is there a money-back guarantee?", answer: "Yes. We offer a 30-day satisfaction guarantee. If you don't simply love it, contact us for a full refund. No questions asked." },
  { question: "Is Canope pure & clean?", answer: "100%. Canope is a single-ingredient product: pure, early-harvest, high-polyphenol extra virgin olive oil. No additives, no fillers, no preservatives. It's naturally vegan, gluten-free, dairy-free, soy-free, and nut-free. Just olives." },
];

export default function Faq() {
  // Only one index is stored, so opening one closes the other
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-gradient-to-b from-white to-[#eef5ff] px-5 py-16 md:py-20">
      <div className="mx-auto max-w-5xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[11px] font-bold tracking-widest text-[#0160fd]">
          <span className="h-2 w-2 rounded-full bg-[#0160fd]" />
          KNOWLEDGE BASE
        </p>
        <h2 className={`${display.className} mt-4 text-3xl text-[#0160fd] md:text-5xl`}>Any Last Questions?</h2>

        <ul className="mt-12 grid items-start gap-4 text-left md:grid-cols-2 md:gap-x-6">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <li key={faq.question} className={`rounded-2xl border bg-white shadow-sm transition-colors ${isOpen ? "border-[#0160fd]" : "border-slate-100"}`}>
                <h3>
                  <button
                    id={`faq-button-${i}`}
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold text-slate-900"
                  >
                    {faq.question}
                    <Plus className={`h-5 w-5 shrink-0 text-[#0160fd] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                  </button>
                </h3>
                {/* 0fr → 1fr gives a smooth height animation */}
                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  className={`grid transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                    isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <Link href="/shop" className="mt-10 inline-block rounded-full bg-[#0160fd] px-9 py-4 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-1">
          Shop Now
        </Link>
      </div>
    </section>
  );
}