"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Lock,
  Plus,
  Edit3,
  Trash2,
  Eye,
  LogOut,
  CheckCircle2,
  AlertCircle,
  FileText,
  Globe,
  ExternalLink,
} from "lucide-react";

interface AdminPost {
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

export default function AdminPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);

  // Editor state
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [status, setStatus] = useState<"published" | "draft">("published");
  const [markdown, setMarkdown] = useState("");
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadPosts = async () => {
    setLoadingPosts(true);
    try {
      const res = await fetch("/api/posts?all=1");
      if (res.ok) {
        const data = await res.json();
        setPosts(data.posts || []);
      }
    } finally {
      setLoadingPosts(false);
    }
  };

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((data) => {
        if (data.authenticated) {
          setAuthenticated(true);
          loadPosts();
        }
      })
      .finally(() => setCheckingAuth(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setAuthError("Invalid password. Please try again.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      await loadPosts();
    } catch {
      setAuthError("Unable to sign in right now.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setPosts([]);
  };

  const resetEditor = () => {
    setEditingSlug(null);
    setTitle("");
    setSlug("");
    setExcerpt("");
    setTagsText("");
    setStatus("published");
    setMarkdown("");
    setPreviewMode(false);
    setFeedback(null);
  };

  const startEdit = (post: AdminPost) => {
    setEditingSlug(post.slug);
    setTitle(post.title);
    setSlug(post.slug);
    setExcerpt(post.excerpt);
    setTagsText(post.tags.join(", "));
    setStatus(post.status);
    setMarkdown(post.markdown);
    setPreviewMode(false);
    setFeedback(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const url = editingSlug ? `/api/posts/${editingSlug}` : "/api/posts";
      const method = editingSlug ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug: slug || undefined,
          excerpt,
          tags: tagsText,
          status,
          markdown,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "Failed to save post." });
        return;
      }

      await loadPosts();
      if (!editingSlug && data.post) {
        setEditingSlug(data.post.slug);
        setSlug(data.post.slug);
      }
      setFeedback({
        type: "success",
        text: editingSlug
          ? "Article updated successfully."
          : status === "published"
            ? "Article published to your blog!"
            : "Draft saved.",
      });
    } catch {
      setFeedback({ type: "error", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (post: AdminPost) => {
    const nextStatus = post.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/posts/${post.slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      await loadPosts();
      if (editingSlug === post.slug) setStatus(nextStatus);
    }
  };

  const handleDelete = async (targetSlug: string) => {
    if (!window.confirm("Delete this blog post permanently?")) return;
    const res = await fetch(`/api/posts/${targetSlug}`, { method: "DELETE" });
    if (res.ok) {
      await loadPosts();
      if (editingSlug === targetSlug) resetEditor();
    }
  };

  const renderPreview = (text: string) => {
    return text
      .split(/\r?\n/)
      .filter((l) => l.trim().length > 0)
      .map((line, i) => {
        const t = line.trim();
        if (t.startsWith("## ") || t.startsWith("# ")) {
          return (
            <h3
              key={i}
              className="text-xl font-bold text-zinc-900 dark:text-stone-50 mt-5 mb-2"
            >
              {t.replace(/^#{1,2}\s+/, "")}
            </h3>
          );
        }
        if (t.startsWith("- ") || t.startsWith("* ")) {
          return (
            <li key={i} className="ml-5 list-disc text-zinc-700 dark:text-zinc-300">
              {t.slice(2)}
            </li>
          );
        }
        return (
          <p key={i} className="text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
            {t}
          </p>
        );
      });
  };

  if (checkingAuth) {
    return (
      <div className="max-w-md mx-auto px-4 py-28 text-center text-sm font-mono text-zinc-500">
        Checking admin session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 sm:py-28">
        <div className="rounded-3xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-8 space-y-6">
          <div className="w-11 h-11 rounded-xl bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-700 dark:text-lime-300 flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-lime-300">
              Blog Admin
            </p>
            <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-stone-50 mt-1">
              Sign in to Publish
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Enter your admin password to create, edit, and publish blog articles.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                Admin Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-stone-100 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300"
              />
            </div>

            {authError && (
              <p className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-lime-300 dark:hover:bg-lime-200 text-stone-50 dark:text-zinc-950 font-semibold text-sm transition-colors cursor-pointer"
            >
              {loggingIn ? "Signing in..." : "Unlock Studio"}
            </button>
          </form>

          <p className="text-[11px] font-mono text-zinc-500 pt-2 border-t border-stone-200 dark:border-zinc-800">
            Configure <code className="text-zinc-800 dark:text-zinc-200">ADMIN_PASSWORD</code> in{" "}
            <code className="text-zinc-800 dark:text-zinc-200">.env.local</code> (default:{" "}
            <code className="text-zinc-800 dark:text-zinc-200">abod-admin-2026</code>).
          </p>
        </div>
      </div>
    );
  }

  const publishedCount = posts.filter((p) => p.status === "published").length;
  const draftCount = posts.length - publishedCount;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
      {/* Studio Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-300 dark:border-zinc-800">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-700 dark:text-lime-300">
            Admin Studio
          </p>
          <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-stone-50 mt-1">
            Blog Publisher
          </h1>
          <div className="flex items-center gap-4 mt-2 text-xs font-mono text-zinc-500">
            <span>{posts.length} Total</span>
            <span>•</span>
            <span className="text-emerald-700 dark:text-lime-300">{publishedCount} Published</span>
            <span>•</span>
            <span>{draftCount} Drafts</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={resetEditor}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-lime-300 dark:hover:bg-lime-200 text-stone-50 dark:text-zinc-950 font-semibold text-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Article
          </button>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-stone-300 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-900 dark:hover:border-lime-300"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Blog
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-300 dark:border-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-rose-600"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Post List */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
            All Articles
          </h2>
          {loadingPosts ? (
            <p className="text-sm text-zinc-500">Loading posts...</p>
          ) : posts.length === 0 ? (
            <div className="rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 text-sm text-zinc-500">
              No articles yet. Create your first post on the right.
            </div>
          ) : (
            posts.map((post) => (
              <div
                key={post.slug}
                className={`rounded-2xl border p-4 transition-colors ${
                  editingSlug === post.slug
                    ? "border-emerald-700 dark:border-lime-300 bg-white dark:bg-[#121216]"
                    : "border-stone-300 dark:border-zinc-800 bg-white/80 dark:bg-[#121216]/80"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono ${
                      post.status === "published"
                        ? "bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-800 dark:text-lime-300"
                        : "bg-amber-500/10 text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    {post.status === "published" ? (
                      <Globe className="w-3 h-3" />
                    ) : (
                      <FileText className="w-3 h-3" />
                    )}
                    {post.status}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {post.date}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-zinc-900 dark:text-stone-50">
                  {post.title}
                </h3>
                <p className="text-xs text-zinc-500 line-clamp-2 mt-1">
                  {post.excerpt}
                </p>

                <div className="mt-3 pt-3 border-t border-stone-200 dark:border-zinc-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => startEdit(post)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-lime-300 hover:underline"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleToggleStatus(post)}
                      className="text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-stone-100"
                    >
                      {post.status === "published" ? "Move to Draft" : "Publish"}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {post.status === "published" && (
                      <Link
                        href={`/blog/${post.slug}`}
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-lime-300"
                        aria-label="View post"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    <button
                      onClick={() => handleDelete(post.slug)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-600"
                      aria-label="Delete post"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Editor / Preview */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSave}
            className="rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-stone-50">
                {editingSlug ? "Edit Article" : "Write New Article"}
              </h2>
              <div className="inline-flex rounded-lg border border-stone-300 dark:border-zinc-800 p-0.5">
                <button
                  type="button"
                  onClick={() => setPreviewMode(false)}
                  className={`px-3 py-1 rounded-md text-xs font-mono ${
                    !previewMode
                      ? "bg-zinc-900 text-stone-50 dark:bg-lime-300 dark:text-zinc-950 font-semibold"
                      : "text-zinc-500"
                  }`}
                >
                  Write
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode(true)}
                  className={`px-3 py-1 rounded-md text-xs font-mono ${
                    previewMode
                      ? "bg-zinc-900 text-stone-50 dark:bg-lime-300 dark:text-zinc-950 font-semibold"
                      : "text-zinc-500"
                  }`}
                >
                  Preview
                </button>
              </div>
            </div>

            {previewMode ? (
              <div className="min-h-[360px] rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900/50 p-6">
                <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-stone-50 mb-2">
                  {title || "Untitled Article"}
                </h1>
                <p className="text-sm text-zinc-500 mb-6">{excerpt}</p>
                <div>{renderPreview(markdown)}</div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                      Title
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                      placeholder="e.g., Automating Mobile Banking Regression with Playwright"
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-stone-100 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                      Custom Slug (optional)
                    </label>
                    <input
                      type="text"
                      value={slug}
                      disabled={Boolean(editingSlug)}
                      onChange={(e) => setSlug(e.target.value)}
                      placeholder="auto-generated-from-title"
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm font-mono text-zinc-900 dark:text-stone-100 disabled:opacity-60 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                      Status
                    </label>
                    <select
                      value={status}
                      onChange={(e) =>
                        setStatus(e.target.value as "published" | "draft")
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-stone-100 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300"
                    >
                      <option value="published">Published (Live on Blog)</option>
                      <option value="draft">Draft (Hidden)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={tagsText}
                    onChange={(e) => setTagsText(e.target.value)}
                    placeholder="QA Engineering, Playwright, Fintech"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-stone-100 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                    Excerpt / Summary
                  </label>
                  <textarea
                    rows={2}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    required
                    placeholder="A concise 1-2 sentence summary shown on the blog list..."
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-stone-100 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300 resize-y"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500">
                      Article Content
                    </label>
                    <span className="text-[11px] font-mono text-zinc-400">
                      Supports ## Headings &amp; - Bullet lists
                    </span>
                  </div>
                  <textarea
                    rows={12}
                    value={markdown}
                    onChange={(e) => setMarkdown(e.target.value)}
                    required
                    placeholder={"Write your article here...\n\n## Section Heading\n\nParagraph text...\n\n- Bullet point 1\n- Bullet point 2"}
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm font-mono text-zinc-900 dark:text-stone-100 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300 resize-y"
                  />
                </div>
              </>
            )}

            {feedback && (
              <div
                className={`flex items-center gap-2 p-3 rounded-xl text-sm border ${
                  feedback.type === "success"
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-lime-300"
                    : "bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-lime-300 dark:hover:bg-lime-200 disabled:opacity-60 text-stone-50 dark:text-zinc-950 font-semibold text-sm transition-colors cursor-pointer"
              >
                {saving
                  ? "Saving..."
                  : editingSlug
                    ? "Update Article"
                    : status === "published"
                      ? "Publish Article"
                      : "Save Draft"}
              </button>
              {editingSlug && (
                <button
                  type="button"
                  onClick={resetEditor}
                  className="px-4 py-2.5 rounded-xl border border-stone-300 dark:border-zinc-700 text-sm text-zinc-600 dark:text-zinc-300 hover:border-zinc-900"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
