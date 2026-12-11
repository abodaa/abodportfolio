import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { deletePost, getPostBySlug, updatePost } from "@/lib/blog-store";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const authed = await isAdminAuthenticated();
  const post = await getPostBySlug(slug, authed);
  if (!post) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ post });
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  try {
    const body = (await req.json()) as {
      title?: string;
      excerpt?: string;
      tags?: string[] | string;
      markdown?: string;
      status?: "published" | "draft";
    };

    const parsedTags =
      body.tags === undefined
        ? undefined
        : Array.isArray(body.tags)
          ? body.tags.map((t) => t.trim()).filter(Boolean)
          : body.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean);

    const updated = await updatePost(slug, {
      title: body.title,
      excerpt: body.excerpt,
      tags: parsedTags,
      markdown: body.markdown,
      status: body.status,
    });

    if (!updated) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);

    return NextResponse.json({ post: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update post." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  const deleted = await deletePost(slug);
  if (!deleted) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);

  return NextResponse.json({ deleted: true });
}
