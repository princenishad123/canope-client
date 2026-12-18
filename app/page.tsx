import type { Metadata } from "next";
import Comparison from "@/components/Comparison";
import CustomerStories from "@/components/CustomerStories";
import DailyHabit from "@/components/DailyHabit";
import ElevateMeal from "@/components/ElevateMeal";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Marquee from "@/components/hero/Marquee";
import InsideBottle from "@/components/InsiteBottle";
import QualitySource from "@/components/QualitySource";
import Spotlight from "@/components/Spotlights";
import Tablespoon from "@/components/Tablespoon";
import WhatMakesDifferent from "@/components/WhatMakeDifferent";

export const metadata: Metadata = {
  title: "Canope - High-Polyphenol Greek Olive Oil",
};

export default function Page() {
  return (
    <>
      <Hero />
      <Marquee />
      <DailyHabit />
      <WhatMakesDifferent />
      <Tablespoon />
      <Comparison />
      <Spotlight />
      <QualitySource />
      <InsideBottle />
      <CustomerStories />
      <ElevateMeal />
      <Faq />
    </>
  );
}