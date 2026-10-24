import type { Metadata } from "next";
import { pageTitles } from "@/app/types";
import { PageBanner } from "@/components/shared/PageBanner";
import TestimonialsContent from "@/components/testimonials/TestimonialsContent";

export const metadata: Metadata = { title: pageTitles.testimonial };

export default function TestimonialPage() {
  return (
    <>
      <PageBanner title={pageTitles.testimonial} />
      <TestimonialsContent />
    </>
  );
}
