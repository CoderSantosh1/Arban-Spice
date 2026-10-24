import type { Metadata } from "next";
import { pageTitles } from "@/app/types";
import ChefsContent from "@/components/chefs/ChefsContent";
import { PageBanner } from "@/components/shared/PageBanner";

export const metadata: Metadata = { title: pageTitles.chefs };

export default function ChefsPage() {
  return (
    <>
      <PageBanner title={pageTitles.chefs} />
      <ChefsContent />
    </>
  );
}
