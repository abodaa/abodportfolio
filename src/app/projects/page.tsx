"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Github, ArrowRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "@/components/MotionPrimitives";

const categories = ["All", "Full-Stack", "UI/UX Redesign"] as const;

export default function ProjectsPage() {
  const [selected, setSelected] = useState<(typeof categories)[number]>("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((p) => p.category === selected);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-12">
      <FadeIn>
        <SectionHeader
          eyebrow="04 / Portfolio"
          title="Some Things I've Built"
          description="Full-stack MERN web applications and modern UI/UX redesigns. Select any project to read the full case study."
        />
      </FadeIn>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              selected === cat
                ? "bg-zinc-900 text-stone-50 dark:bg-lime-300 dark:text-zinc-950 font-semibold"
                : "border border-stone-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-900 dark:hover:border-lime-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {filtered.map((project, idx) => (
          <FadeIn key={project.slug} delay={idx * 0.06}>
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-8 hover:border-zinc-900 dark:hover:border-lime-300/60 transition-colors">
              <Link
                href={`/projects/${project.slug}`}
                className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-stone-200 dark:bg-zinc-900 group"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>

              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3 text-xs font-mono text-emerald-700 dark:text-lime-300">
                  <span>{project.category}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                </div>

                <div>
                  <Link href={`/projects/${project.slug}`}>
                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-stone-50 hover:text-emerald-700 dark:hover:text-lime-300 transition-colors">
                      {project.title}
                    </h2>
                  </Link>
                  <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-lime-300 dark:hover:bg-lime-200 text-stone-50 dark:text-zinc-950 font-semibold text-sm transition-colors"
                  >
                    Case Study
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-lime-300 transition-colors"
                  >
                    Live Site
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-lime-300 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Source
                  </a>
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
