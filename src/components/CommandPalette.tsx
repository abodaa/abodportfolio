"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Search,
  Home,
  User,
  Briefcase,
  FolderGit2,
  Layers,
  BookOpen,
  Mail,
  FileText,
  Sun,
  Moon,
  X,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/data/portfolio";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const go = (path: string) => {
    router.push(path);
    onClose();
  };

  const items: CommandItem[] = [
    { id: "home", label: "Home", hint: "/", icon: <Home className="w-4 h-4" />, action: () => go("/") },
    { id: "about", label: "About Me", hint: "/about", icon: <User className="w-4 h-4" />, action: () => go("/about") },
    { id: "experience", label: "Experience & Skills", hint: "/experience", icon: <Briefcase className="w-4 h-4" />, action: () => go("/experience") },
    { id: "projects", label: "Projects & Case Studies", hint: "/projects", icon: <FolderGit2 className="w-4 h-4" />, action: () => go("/projects") },
    { id: "services", label: "Services", hint: "/services", icon: <Layers className="w-4 h-4" />, action: () => go("/services") },
    { id: "blog", label: "Blog & Notes", hint: "/blog", icon: <BookOpen className="w-4 h-4" />, action: () => go("/blog") },
    { id: "admin", label: "Admin Blog Studio", hint: "/admin", icon: <FileText className="w-4 h-4" />, action: () => go("/admin") },
    { id: "contact", label: "Contact", hint: "/contact", icon: <Mail className="w-4 h-4" />, action: () => go("/contact") },
    {
      id: "resume",
      label: "Open Resume (Google Drive)",
      hint: "External",
      icon: <FileText className="w-4 h-4" />,
      action: () => {
        window.open(siteConfig.resumeUrl, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "theme",
      label: resolvedTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
      hint: "Theme",
      icon: resolvedTheme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
      action: () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
        onClose();
      },
    },
  ];

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.hint.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-zinc-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-stone-300 dark:border-zinc-800 bg-[#f5f3ed] dark:bg-[#121216] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-stone-300 dark:border-zinc-800">
          <Search className="w-4 h-4 text-zinc-400 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page or action..."
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-stone-100 placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 rounded-md text-zinc-400 hover:text-zinc-800 dark:hover:text-stone-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-500">No matching commands.</p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={item.action}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm text-zinc-800 dark:text-stone-200 hover:bg-stone-200/70 dark:hover:bg-zinc-800/80 transition-colors group"
              >
                <span className="flex items-center gap-3">
                  <span className="text-emerald-700 dark:text-lime-300">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </span>
                <span className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  {item.hint}
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              </button>
            ))
          )}
        </div>
        <div className="px-4 py-2.5 border-t border-stone-300 dark:border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span>Quick Navigation</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
