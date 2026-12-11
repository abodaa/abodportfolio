import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug, parseMarkdownSections } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const sections = parseMarkdownSections(post.markdown);

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-emerald-700 dark:hover:text-lime-300 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Blog
      </Link>

      <header className="space-y-4 border-b border-stone-300 dark:border-zinc-800 pb-8">
        <div className="flex items-center gap-3 text-xs font-mono text-zinc-500">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readingTime}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-stone-50 leading-tight">
          {post.title}
        </h1>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-md bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-800 dark:text-lime-300 text-xs font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="space-y-8">
        {sections.map((section, idx) => (
          <section key={idx} className="space-y-4">
            {section.heading && (
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-stone-50">
                {section.heading}
              </h2>
            )}
            {section.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed"
              >
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc pl-6 space-y-2 text-base text-zinc-700 dark:text-zinc-300">
                {section.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
