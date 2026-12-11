import type { Metadata } from "next";
import { getPublishedPosts } from "@/lib/blog-store";
import { BlogListClient } from "@/components/BlogListClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog & Notes",
  description:
    "Field notes on fintech QA engineering, Playwright & Postman automation, and full-stack web development.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  return <BlogListClient posts={posts} />;
}
