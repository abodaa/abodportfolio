import React from "react";
import Link from "next/link";
import { Github, Linkedin, Send, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-stone-300/80 dark:border-zinc-800 bg-[#edeae1] dark:bg-[#060608]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-extrabold text-lg text-zinc-900 dark:text-stone-50"
            >
              <span className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-lime-300 text-stone-50 dark:text-zinc-950 font-mono font-bold text-xs flex items-center justify-center">
                AB
              </span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
              Senior QA Engineer &amp; Full-Stack Web Developer building reliable web products and
              safeguarding enterprise fintech platforms from Addis Ababa, Ethiopia.
            </p>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-emerald-700/20 dark:border-lime-300/20 bg-emerald-700/10 dark:bg-lime-300/10 text-xs font-mono text-emerald-800 dark:text-lime-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-lime-300 animate-pulse" />
              <span>{siteConfig.availability}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
              Directory
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/about", label: "About" },
                { href: "/experience", label: "Experience & Skills" },
                { href: "/projects", label: "Projects" },
                { href: "/services", label: "Services" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-zinc-700 dark:text-zinc-400 hover:text-emerald-700 dark:hover:text-lime-300 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-700 dark:text-lime-300 shrink-0" />
                <span>{siteConfig.location}</span>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 hover:text-emerald-700 dark:hover:text-lime-300 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-emerald-700 dark:text-lime-300 shrink-0" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-2.5 mt-4">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg border border-stone-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 hover:border-zinc-900 dark:hover:border-lime-300 hover:text-zinc-900 dark:hover:text-lime-300 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg border border-stone-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 hover:border-zinc-900 dark:hover:border-lime-300 hover:text-zinc-900 dark:hover:text-lime-300 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="p-2 rounded-lg border border-stone-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 hover:border-zinc-900 dark:hover:border-lime-300 hover:text-zinc-900 dark:hover:text-lime-300 transition-colors"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-300/80 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="font-mono">Next.js • TypeScript • Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
