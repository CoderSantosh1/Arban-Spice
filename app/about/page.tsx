import type { Metadata } from "next";
import { pageTitles } from "@/app/types";
import { AboutIntro } from "@/components/about/AboutIntro";
import { Achievements } from "@/components/about/Achievements";
import { WhyChooseUs } from "@/components/about/WhyChooseUs";
import { PageBanner } from "@/components/shared/PageBanner";

export const metadata: Metadata = { title: pageTitles.about };

export default function AboutPage() {
  return (
    <>
      <PageBanner title={pageTitles.about} />
      <AboutIntro full />
      <WhyChooseUs />
      <Achievements />
    </>
  );
}
