"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, X, Sun, Moon, Command, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { CommandPalette } from "./CommandPalette";

const navLinks = [
  { href: "/", label: "Home", index: "01" },
  { href: "/about", label: "About", index: "02" },
  { href: "/experience", label: "Experience", index: "03" },
  { href: "/projects", label: "Projects", index: "04" },
  { href: "/services", label: "Services", index: "05" },
  { href: "/blog", label: "Blog", index: "06" },
  { href: "/contact", label: "Contact", index: "07" },
];

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-stone-300/80 dark:border-zinc-800 bg-[#f5f3ed]/85 dark:bg-[#09090b]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-extrabold text-base tracking-tight text-zinc-900 dark:text-stone-50 group"
          >
            <span className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-lime-300 text-stone-50 dark:text-zinc-950 font-mono font-bold text-xs flex items-center justify-center transition-transform group-hover:-rotate-6">
              AB
            </span>
            <span className="tracking-tight">{siteConfig.brandName}</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-stone-300/80 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 px-1.5 py-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  isActive(link.href)
                    ? "bg-zinc-900 text-stone-50 dark:bg-lime-300 dark:text-zinc-950 font-semibold"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-stone-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCmdOpen(true)}
              aria-label="Open quick navigation"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-300 dark:border-zinc-800 text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:border-zinc-900 dark:hover:border-lime-300/60 transition-colors"
            >
              <Command className="w-3.5 h-3.5" />
              <span>K</span>
            </button>

            {mounted && (
              <button
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                aria-label="Toggle theme"
                className="p-2 rounded-lg border border-stone-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-stone-200/70 dark:hover:bg-zinc-800 transition-colors"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            )}

            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-lime-300 dark:hover:bg-lime-200 text-stone-50 dark:text-zinc-950 font-semibold text-xs transition-colors"
            >
              Resume
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-lg border border-stone-300 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-stone-300 dark:border-zinc-800 bg-[#f5f3ed] dark:bg-[#09090b] px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive(link.href)
                    ? "bg-zinc-900 text-stone-50 dark:bg-lime-300 dark:text-zinc-950"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-stone-200/60 dark:hover:bg-zinc-900"
                }`}
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono opacity-60">{link.index}</span>
              </Link>
            ))}
            <div className="pt-2">
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-zinc-900 dark:bg-lime-300 text-stone-50 dark:text-zinc-950 font-semibold text-sm"
              >
                Resume
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </header>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
