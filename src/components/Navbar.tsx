"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Sun,
  Moon,
  Command,
  ArrowUpRight,
  Github,
  Linkedin,
  Send,
  Mail,
} from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { CommandPalette } from "./CommandPalette";

const navLinks = [
  { href: "/", label: "Home", index: "01", subtitle: "Overview & Bento" },
  { href: "/about", label: "About", index: "02", subtitle: "Story & Credentials" },
  { href: "/experience", label: "Experience", index: "03", subtitle: "QA & Dev Timeline" },
  { href: "/projects", label: "Projects", index: "04", subtitle: "Case Studies" },
  { href: "/services", label: "Services", index: "05", subtitle: "How I Help" },
  { href: "/blog", label: "Blog", index: "06", subtitle: "Field Notes" },
  { href: "/contact", label: "Contact", index: "07", subtitle: "Get in Touch" },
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
      } else if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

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
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-300 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-zinc-900 dark:text-stone-100 text-xs font-mono font-semibold"
            >
              {mobileOpen ? (
                <>
                  <X className="w-4 h-4" />
                  <span>CLOSE</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4" />
                  <span>MENU</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Creative Full-Screen Editorial Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 z-50 bg-[#f5f3ed] dark:bg-[#09090b] bg-architectural-grid flex flex-col justify-between overflow-y-auto"
          >
            {/* Top Bar inside Drawer */}
            <div className="px-5 h-16 flex items-center justify-between border-b border-stone-300/80 dark:border-zinc-800 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-lime-300 text-stone-50 dark:text-zinc-950 font-mono font-bold text-xs flex items-center justify-center">
                  AB
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-700/10 dark:bg-lime-300/10 text-[11px] font-mono text-emerald-800 dark:text-lime-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-lime-300 animate-pulse" />
                  Navigation
                </span>
              </div>

              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-stone-100 text-xs font-mono font-semibold"
              >
                <X className="w-4 h-4" />
                <span>ESC</span>
              </button>
            </div>

            {/* Staggered Index Links */}
            <nav className="flex-1 px-5 py-6 flex flex-col justify-center gap-2 max-w-xl w-full mx-auto">
              {navLinks.map((link, i) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: 0.04 + i * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`group flex items-center justify-between px-4 py-3.5 rounded-2xl border transition-all ${
                        active
                          ? "bg-zinc-900 dark:bg-lime-300 text-stone-50 dark:text-zinc-950 border-zinc-900 dark:border-lime-300 shadow-sm"
                          : "bg-white/85 dark:bg-[#121216]/90 border-stone-300/80 dark:border-zinc-800 text-zinc-900 dark:text-stone-100 hover:border-zinc-900 dark:hover:border-lime-300/60"
                      }`}
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span
                          className={`text-xs font-mono ${
                            active
                              ? "text-lime-300 dark:text-zinc-800"
                              : "text-emerald-700 dark:text-lime-300"
                          }`}
                        >
                          {link.index}
                        </span>
                        <div>
                          <span className="text-lg font-extrabold tracking-tight block leading-none">
                            {link.label}
                          </span>
                          <span
                            className={`text-[11px] font-mono mt-1 block ${
                              active
                                ? "text-zinc-300 dark:text-zinc-700"
                                : "text-zinc-500 dark:text-zinc-400"
                            }`}
                          >
                            {link.subtitle}
                          </span>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          active
                            ? "text-lime-300 dark:text-zinc-950"
                            : "text-zinc-400"
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Bottom Bento Action Dock */}
            <div className="px-5 py-5 border-t border-stone-300/80 dark:border-zinc-800 bg-[#edeae1]/90 dark:bg-[#060608]/95 shrink-0 space-y-4">
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-zinc-900 dark:bg-lime-300 text-stone-50 dark:text-zinc-950 font-bold text-xs"
                >
                  Resume
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    setCmdOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] text-zinc-800 dark:text-stone-200 font-mono text-xs"
                >
                  <Command className="w-3.5 h-3.5" />
                  Quick Jump
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-600 dark:text-zinc-400 truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-emerald-700 dark:text-lime-300 shrink-0" />
                  <span className="truncate">{siteConfig.email}</span>
                </a>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2 rounded-lg border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] text-zinc-700 dark:text-zinc-300"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2 rounded-lg border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] text-zinc-700 dark:text-zinc-300"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={siteConfig.socials.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Telegram"
                    className="p-2 rounded-lg border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] text-zinc-700 dark:text-zinc-300"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
