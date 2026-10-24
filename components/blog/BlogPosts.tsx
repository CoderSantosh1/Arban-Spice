"use client";

import { useRef, useState } from "react";
import { posts } from "@/app/types";
import { BlogCard } from "@/components/blog/BlogCard";
import Pagination from "@/components/shared/Pagination";

const PAGE_SIZE = 6;
const PAGE_COUNT = Math.ceil(posts.length / PAGE_SIZE);

export default function BlogPosts() {
  const [page, setPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);
  const pagePosts = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Bring the top of the list back into view; otherwise a shorter page leaves the visitor staring at the footer.
  const changePage = (next: number) => {
    setPage(next);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div ref={gridRef} className="mt-12 grid scroll-mt-32 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {pagePosts.map((post, index) => (
          // Plain CSS entrance (not scroll-triggered Reveal) so every page's cards always become visible.
          <div
            key={`${page}-${post.title}`}
            className="h-full animate-[heroIn_0.7s_cubic-bezier(0.2,0.7,0.2,1)_both]"
            style={{ animationDelay: `${(index % 3) * 120}ms`, opacity: 0, transform: "translateY(30px)" }}
          >
            <BlogCard {...post} />
          </div>
        ))}
      </div>
      {PAGE_COUNT > 1 && <Pagination pages={PAGE_COUNT} page={page} onPageChange={changePage} className="mt-12" />}
    </>
  );
}
