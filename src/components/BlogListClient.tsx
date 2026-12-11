"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StoredBlogPost } from "@/lib/blog-store";
import { FadeIn, SectionHeader } from "@/components/MotionPrimitives";

export function BlogListClient({ posts }: { posts: StoredBlogPost[] }) {
  const allTags = ["All", ...Array.from(new Set(posts.flatMap((p) => p.tags)))];
  const [activeTag, setActiveTag] = useState("All");

  const filtered =
    activeTag === "All"
      ? posts
      : posts.filter((p) => p.tags.includes(activeTag));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-12">
      <FadeIn>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeader
            eyebrow="06 / Field Notes"
            title="Writing on QA & Web Engineering"
            description="Practical notes on fintech quality assurance, Playwright/Postman automation, and modernizing web applications."
          />
          <Link
            href="/admin"
            className="text-xs font-mono text-zinc-500 hover:text-emerald-700 dark:hover:text-lime-300 shrink-0"
          >
            Admin Studio →
          </Link>
        </div>
      </FadeIn>

      <div className="flex flex-wrap gap-2">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors ${
              activeTag === tag
                ? "bg-zinc-900 text-stone-50 dark:bg-lime-300 dark:text-zinc-950 font-semibold"
                : "border border-stone-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-900 dark:hover:border-lime-300"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-10 text-center text-sm text-zinc-500">
          No published posts yet.
        </div>
      ) : (
        <div className="space-y-6">
          {filtered.map((post, idx) => (
            <FadeIn key={post.slug} delay={idx * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-8 hover:border-zinc-900 dark:hover:border-lime-300/60 transition-colors"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-500 mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-stone-50 group-hover:text-emerald-700 dark:group-hover:text-lime-300 transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-lime-300">
                    Read article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      )}
    </div>
  );
}
