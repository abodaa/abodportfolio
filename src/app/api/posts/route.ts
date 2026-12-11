import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createPost, getAllPosts, getPublishedPosts } from "@/lib/blog-store";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const includeDrafts = searchParams.get("all") === "1";

  if (includeDrafts) {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const posts = await getAllPosts();
    return NextResponse.json({ posts });
  }

  const posts = await getPublishedPosts();
  return NextResponse.json({ posts });
}

export async function POST(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      title?: string;
      slug?: string;
      excerpt?: string;
      tags?: string[] | string;
      markdown?: string;
      status?: "published" | "draft";
    };

    if (!body.title?.trim() || !body.excerpt?.trim() || !body.markdown?.trim()) {
      return NextResponse.json(
        { error: "Title, excerpt, and article content are required." },
        { status: 400 }
      );
    }

    const tags = Array.isArray(body.tags)
      ? body.tags.map((t) => t.trim()).filter(Boolean)
      : (body.tags || "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);

    const post = await createPost({
      title: body.title,
      slug: body.slug,
      excerpt: body.excerpt,
      tags,
      markdown: body.markdown,
      status: body.status === "draft" ? "draft" : "published",
    });

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${post.slug}`);

    return NextResponse.json({ post }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create post." },
      { status: 500 }
    );
  }
}
