import fs from "fs/promises";
import path from "path";

export interface StoredBlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
  status: "published" | "draft";
  createdAt: string;
  markdown: string;
}

export interface ParsedSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

const DATA_FILE = path.join(process.cwd(), "data", "blog-posts.json");

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function estimateReadingTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 180));
  return `${minutes} min read`;
}

export function formatDisplayDate(date = new Date()): string {
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function parseMarkdownSections(markdown: string): ParsedSection[] {
  const lines = markdown.split(/\r?\n/);
  const sections: ParsedSection[] = [];
  let current: ParsedSection = { paragraphs: [] };

  const pushCurrent = () => {
    if (
      current.heading ||
      current.paragraphs.length > 0 ||
      (current.bullets && current.bullets.length > 0)
    ) {
      sections.push(current);
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (line.startsWith("## ") || line.startsWith("# ")) {
      pushCurrent();
      current = {
        heading: line.replace(/^#{1,2}\s+/, ""),
        paragraphs: [],
      };
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      if (!current.bullets) current.bullets = [];
      current.bullets.push(line.slice(2).trim());
    } else {
      current.paragraphs.push(line);
    }
  }

  pushCurrent();
  return sections;
}

async function readStore(): Promise<StoredBlogPost[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as StoredBlogPost[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeStore(posts: StoredBlogPost[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(posts, null, 2), "utf-8");
}

export async function getAllPosts(): Promise<StoredBlogPost[]> {
  const posts = await readStore();
  return posts.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getPublishedPosts(): Promise<StoredBlogPost[]> {
  const posts = await getAllPosts();
  return posts.filter((p) => p.status === "published");
}

export async function getPostBySlug(
  slug: string,
  includeDrafts = false
): Promise<StoredBlogPost | null> {
  const posts = await getAllPosts();
  const found = posts.find((p) => p.slug === slug);
  if (!found) return null;
  if (!includeDrafts && found.status !== "published") return null;
  return found;
}

export async function createPost(input: {
  title: string;
  slug?: string;
  excerpt: string;
  tags: string[];
  markdown: string;
  status: "published" | "draft";
}): Promise<StoredBlogPost> {
  const posts = await readStore();
  const baseSlug = slugify(input.slug || input.title) || `post-${Date.now()}`;
  let uniqueSlug = baseSlug;
  let counter = 2;
  while (posts.some((p) => p.slug === uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter++}`;
  }

  const newPost: StoredBlogPost = {
    slug: uniqueSlug,
    title: input.title.trim(),
    excerpt: input.excerpt.trim(),
    date: formatDisplayDate(new Date()),
    readingTime: estimateReadingTime(input.markdown),
    tags: input.tags.length > 0 ? input.tags : ["Engineering"],
    status: input.status,
    createdAt: new Date().toISOString(),
    markdown: input.markdown.trim(),
  };

  posts.unshift(newPost);
  await writeStore(posts);
  return newPost;
}

export async function updatePost(
  slug: string,
  updates: Partial<{
    title: string;
    excerpt: string;
    tags: string[];
    markdown: string;
    status: "published" | "draft";
  }>
): Promise<StoredBlogPost | null> {
  const posts = await readStore();
  const idx = posts.findIndex((p) => p.slug === slug);
  if (idx === -1) return null;

  const existing = posts[idx];
  const nextMarkdown =
    updates.markdown !== undefined ? updates.markdown.trim() : existing.markdown;

  const updated: StoredBlogPost = {
    ...existing,
    title: updates.title !== undefined ? updates.title.trim() : existing.title,
    excerpt: updates.excerpt !== undefined ? updates.excerpt.trim() : existing.excerpt,
    tags: updates.tags !== undefined ? updates.tags : existing.tags,
    markdown: nextMarkdown,
    readingTime: estimateReadingTime(nextMarkdown),
    status: updates.status !== undefined ? updates.status : existing.status,
  };

  posts[idx] = updated;
  await writeStore(posts);
  return updated;
}

export async function deletePost(slug: string): Promise<boolean> {
  const posts = await readStore();
  const filtered = posts.filter((p) => p.slug !== slug);
  if (filtered.length === posts.length) return false;
  await writeStore(filtered);
  return true;
}
