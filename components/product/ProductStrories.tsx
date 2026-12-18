"use client";

import { useState, type SyntheticEvent } from "react";
import { League_Spartan } from "next/font/google";
import { Plus } from "lucide-react";
import { customerVideos, productFaqs } from "@/lib/productData";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });

// Ek video play ho to baaki pause ho jaate hain
function pauseOthers(event: SyntheticEvent<HTMLVideoElement>) {
  const current = event.currentTarget;
  current
    .closest("[data-videos]")
    ?.querySelectorAll("video")
    .forEach((video) => {
      if (video !== current) video.pause();
    });
}

export default function ProductStories() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="mx-auto max-w-6xl px-5 ">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="min-w-0">
          <h2 className={`${spartan.className} text-3xl leading-tight text-[#0160fd] md:text-4xl`}>
            What Customers Just Like You Are Saying
          </h2>
          <div
            data-videos
            className="mt-6 flex snap-x gap-3 overflow-x-auto [scrollbar-width:none] sm:grid sm:grid-cols-3 [&::-webkit-scrollbar]:hidden"
          >
            {customerVideos.map((video:any, i:any) => (
              <video
                key={video.src}
                src={video.src}
                poster={video.poster}
                aria-label={`Customer video ${i + 1}`}
                controls
                playsInline
                preload="metadata"
                onPlay={pauseOthers}
                className="aspect-[9/16] w-[65%] shrink-0 snap-start rounded-3xl bg-slate-900 object-cover shadow-lg sm:w-full"
              />
            ))}
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          {productFaqs.map((faq:any, i:any) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition ${
                  isOpen ? "border-[#0160fd] bg-[#eef5ff]" : "border-slate-200 hover:shadow-md"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold text-slate-900"
                  >
                    {faq.question}
                    <Plus
                      className={`h-5 w-5 shrink-0 text-[#0160fd] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="whitespace-pre-line px-5 pb-5 text-sm leading-relaxed text-slate-600">
                      {faq.answer || "Answer coming soon."}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}