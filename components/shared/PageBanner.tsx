import Image from "next/image";
import Link from "next/link";
import { CrossMark } from "@/components/shared/Decor";
import { assets, uiText } from "@/app/types";

type Crumb = { label: string; href: string };

export function PageBanner({ title, crumb, parent }: { title: string; crumb?: string; parent?: Crumb }) {
  const words = title.split(" ");
  // Long titles (blog posts) get a smaller size and a faster letter cascade.
  const long = title.length > 24;
  const step = long ? 0.025 : 0.05;
  // Index of each word's first letter, so the cascade continues across words.
  const starts = words.map((_, w) => words.slice(0, w).join("").length);
  return (
    <section className="relative isolate flex h-[250px] items-center justify-center overflow-hidden sm:h-[320px]">
      <Image src={assets.pageBanner} alt="" fill priority sizes="100vw" className="-z-20 animate-kenburns object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/55 via-black/35 to-navy/60" />
      <div className="text-center text-white">
        <h1 className={`flex items-center justify-center gap-4 font-display tracking-[0.04em] uppercase sm:gap-6 ${long ? "px-4 text-[26px] sm:text-[44px]" : "text-[38px] sm:text-6xl"}`}>
          <CrossMark className="hidden h-4 w-8 animate-[fadeIn_1s_1.2s_both] text-gold-2 sm:block" />
          <span aria-label={title} className={long ? "max-w-[900px] leading-[1.15]" : undefined}>
            {words.map((word, w) => (
              <span key={w} aria-hidden className="inline-block whitespace-nowrap">
                {word.split("").map((ch, k) => (
                  <span key={k} className="letter" style={{ animationDelay: `${0.25 + (starts[w] + k) * step}s` }}>
                    {ch}
                  </span>
                ))}
                {w < words.length - 1 && "\u00A0"}
              </span>
            ))}
          </span>
          <CrossMark className="hidden h-4 w-8 animate-[fadeIn_1s_1.2s_both] text-gold-2 sm:block" />
        </h1>
        <nav aria-label="Breadcrumb" className="mt-14 animate-[fadeIn_1s_0.9s_both] text-[13px] [text-shadow:0_1px_8px_rgba(0,0,0,.7)] font-medium tracking-[0.16em] uppercase sm:mt-20">
          <Link href="/" className="transition-colors hover:text-gold-2">{uiText.breadcrumbHome}</Link>
          <span className="mx-2">/</span>
          {parent && (
            <>
              <Link href={parent.href} className="transition-colors hover:text-gold-2">{parent.label}</Link>
              <span className="mx-2">/</span>
            </>
          )}
          <span className="text-white">{crumb ?? title}</span>
        </nav>
      </div>
    </section>
  );
}

