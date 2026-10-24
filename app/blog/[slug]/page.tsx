
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
  assets,
  blogDetailContent,
  getPostBySlug,
  pageTitles,
  postSlug,
  posts,
} from "@/app/types";

import {
  Calendar,
  Check,
  ChevronRight,
  CrossedUtensils,
  Folder,
  Quote,
  User,
} from "@/components/shared/Icons";

import Reveal from "@/components/shared/Reveal";
import { PageBanner } from "@/components/shared/PageBanner";

type Props = {
  params: Promise<{ slug: string }>;
};

const copy = blogDetailContent.copy;

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: postSlug(post.title),
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);

  return post
    ? {
        title: post.title,
        description: post.text,
      }
    : {};
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <Reveal
      as="h2"
      className="mt-12 font-serif text-[28px] font-medium leading-tight text-ink sm:text-[36px]"
    >
      {children}
      <span className="grow-line mt-4 block h-[2px] w-16 origin-left bg-gold" />
    </Reveal>
  );
}

export default function BlogPostPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="h-[250px] animate-pulse bg-navy sm:h-[320px]" />
      }
    >
      <BlogPost params={params} />
    </Suspense>
  );
}

async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const titleWords = post.title.split(" ");
  const titleStart = titleWords.slice(0, -2).join(" ");
  const titleHighlight = titleWords.slice(-2).join(" ");

  return (
    <>
      <PageBanner
        title={post.title}
        parent={{
          label: pageTitles.blog,
          href: "/blog",
        }}
      />

      <section className="relative overflow-hidden bg-[#fbf7f0] py-12 sm:py-16 lg:py-20">
        {/* Subtle background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-40 h-80 w-80 rounded-full bg-[#ead5b4]/15 blur-3xl"
        />

        <div className="container-x relative">
          {/* Full-width article */}
          <article className="mx-auto w-full max-w-none">
            {/* Featured image */}
            <Reveal
              variant="clip"
              className="zoom-img relative aspect-[820/480] w-full overflow-hidden border border-[#ead7bd] bg-[#eee1cf] sm:aspect-[16/7] lg:aspect-[16/6.5]"
            >
              <Image
                src={post.img}
                alt={post.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </Reveal>

            {/* Post information */}
            <Reveal className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#e9d9c2] bg-white/70 px-4 py-4 text-[13px] text-muted sm:px-6 sm:text-sm">
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4 shrink-0 text-gold" />
                {post.date}
              </span>

              <span className="flex items-center gap-2">
                <User className="h-4 w-4 shrink-0 text-gold" />
                {copy.author}
              </span>

              <span className="flex items-center gap-2">
                <Folder className="h-4 w-4 shrink-0 text-gold" />
                {post.cat}
              </span>
            </Reveal>

            {/* Article title */}
            <Reveal
              as="h1"
              className="mt-8 font-serif text-[35px] leading-[1.12] font-medium text-ink sm:text-[48px] lg:text-[58px]"
            >
              {titleStart ? `${titleStart} ` : ""}
              <span className="text-gold">{titleHighlight}</span>
            </Reveal>

            {/* Introduction */}
            <Reveal
              as="p"
              className="mt-5 max-w-5xl text-[16px] leading-[1.9] text-muted sm:text-[18px]"
            >
              {post.text} {copy.intro}
            </Reveal>

            {/* Decorative separator */}
            <Reveal
              variant="zoom"
              className="my-9 flex items-center gap-5 text-gold"
            >
              <span className="h-px flex-1 bg-gold-2" />
              <CrossedUtensils className="h-7 w-7 animate-sway" />
              <span className="h-px flex-1 bg-gold-2" />
            </Reveal>

            {/* Section one */}
            <H2>{copy.firstSectionTitle}</H2>

            <Reveal
              as="p"
              className="mt-5 max-w-6xl text-[16px] leading-[1.9] text-muted sm:text-[18px]"
            >
              {copy.firstSectionText}
            </Reveal>

            <Reveal
              variant="clip"
              className="zoom-img relative mt-8 aspect-[815/345] w-full overflow-hidden border border-[#ead7bd]"
            >
              <Image
                src={assets.blogBowl}
                alt="A beautifully prepared restaurant dish"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </Reveal>

            {/* Section two */}
            <H2>{copy.secondSectionTitle}</H2>

            <Reveal
              as="p"
              className="mt-5 max-w-6xl text-[16px] leading-[1.9] text-muted sm:text-[18px]"
            >
              {copy.secondSectionText}
            </Reveal>

            {/* Benefits */}
            <ul className="mt-7 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {blogDetailContent.benefits.map((benefit, index) => (
                <Reveal
                  as="li"
                  key={benefit}
                  delay={index * 60}
                  variant="left"
                  className="flex items-start gap-3 text-[15px] leading-7 text-ink sm:text-[16px]"
                >
                  <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold text-white">
                    <Check className="h-4 w-4" />
                  </span>

                  <span>{benefit}</span>
                </Reveal>
              ))}
            </ul>

            {/* Section three */}
            <H2>{copy.thirdSectionTitle}</H2>

            <Reveal
              as="p"
              className="mt-5 max-w-6xl text-[16px] leading-[1.9] text-muted sm:text-[18px]"
            >
              {copy.thirdSectionText}
            </Reveal>

            {/* Quote */}
            <Reveal
              as="blockquote"
              variant="right"
              className="mt-8 flex gap-4 border-l-4 border-gold bg-beige/60 px-5 py-6 sm:gap-5 sm:px-8 sm:py-8"
            >
              <Quote className="h-8 w-8 shrink-0 text-gold sm:h-9 sm:w-9" />

              <div>
                <p className="font-serif text-[20px] leading-relaxed text-ink italic sm:text-[24px]">
                  {copy.quote}
                </p>

                <footer className="mt-4 text-muted">
                  {copy.quoteAuthor}
                </footer>
              </div>
            </Reveal>

            {/* Back to blog */}
            <div className="mt-10 border-t border-[#e9d9c2] pt-6">
              <Link
                href="/blog"
                className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-gold-dark transition-colors hover:text-navy"
              >
                <ChevronRight className="h-4 w-4 rotate-180" />
                Back to All Articles
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
