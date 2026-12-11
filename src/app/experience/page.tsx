"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Download,
  ExternalLink,
  CheckCircle2,
  Award,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { experiences, skillCategories, siteConfig } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "@/components/MotionPrimitives";

const filters = ["All", "QA", "Development"] as const;

export default function ExperiencePage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const filteredExperiences =
    filter === "All"
      ? experiences
      : experiences.filter((e) => e.domain === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-20">
      <FadeIn>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="03 / Experience & Skills"
            title="Senior QA Leadership & Full-Stack Delivery"
            description="End-to-end QA across fintech, banking super apps, and remote product teams—paired with 6+ years of full-stack web engineering."
          />
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-lime-300 dark:hover:bg-lime-200 text-stone-50 dark:text-zinc-950 font-semibold text-sm transition-colors"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-300 dark:border-zinc-700 hover:border-zinc-900 dark:hover:border-lime-300 text-zinc-900 dark:text-stone-100 font-semibold text-sm transition-colors"
            >
              LinkedIn
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </FadeIn>

      {/* Career Timeline */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-stone-50 flex items-center gap-2.5">
            <Briefcase className="w-5 h-5 text-emerald-700 dark:text-lime-300" />
            Professional Experience
          </h2>

          <div className="inline-flex rounded-xl border border-stone-300 dark:border-zinc-800 p-1 bg-white dark:bg-[#121216]">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  filter === item
                    ? "bg-zinc-900 text-stone-50 dark:bg-lime-300 dark:text-zinc-950 font-semibold"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-stone-100"
                }`}
              >
                {item === "QA" ? "QA Roles" : item === "Development" ? "Web Dev" : "All Roles"}
              </button>
            ))}
          </div>
        </div>

        <div className="relative space-y-6 before:absolute before:left-4 sm:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-stone-300 dark:before:bg-zinc-800">
          {filteredExperiences.map((exp, idx) => (
            <FadeIn key={exp.id} delay={idx * 0.05}>
              <div className="relative pl-12 sm:pl-16">
                <span className="absolute left-2.5 sm:left-4.5 top-7 w-3 h-3 rounded-full bg-emerald-700 dark:bg-lime-300 ring-4 ring-[#f5f3ed] dark:ring-[#09090b]" />
                <div className="rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-800 dark:text-lime-300 text-xs font-mono">
                      {exp.type} • {exp.period}
                    </span>
                    {exp.flagship && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border border-stone-300 dark:border-zinc-700 text-xs font-mono text-zinc-700 dark:text-zinc-300">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 dark:text-lime-300" />
                        {exp.flagship}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-zinc-900 dark:text-stone-50">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mt-0.5">
                    {exp.company} — {exp.location}
                  </p>

                  <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-lime-300 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FadeIn>
          <div className="h-full rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-8">
            <div className="w-10 h-10 rounded-xl bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-700 dark:text-lime-300 flex items-center justify-center mb-4">
              <GraduationCap className="w-5 h-5" />
            </div>
            <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-lime-300">
              Education
            </p>
            <h3 className="mt-1 text-xl font-bold text-zinc-900 dark:text-stone-50">
              {siteConfig.education[0].degree}
            </h3>
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mt-1">
              {siteConfig.education[0].institution}
            </p>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
              {siteConfig.education[0].details}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.06}>
          <div className="h-full rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-8">
            <div className="w-10 h-10 rounded-xl bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-700 dark:text-lime-300 flex items-center justify-center mb-4">
              <Award className="w-5 h-5" />
            </div>
            <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-lime-300">
              Certifications
            </p>
            <ul className="mt-3 space-y-3">
              {siteConfig.certificates.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-start justify-between gap-3 pb-3 border-b border-stone-200 dark:border-zinc-800 last:border-none last:pb-0"
                >
                  <span className="text-sm font-semibold text-zinc-900 dark:text-stone-100">
                    {cert.title}
                  </span>
                  <span className="text-xs font-mono text-zinc-500 shrink-0">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </section>

      {/* Categorized Skills */}
      <section className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-stone-50">
            Skills &amp; Qualifications
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Tools, frameworks, automation suites, and platforms I work with regularly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, idx) => (
            <FadeIn key={cat.title} delay={idx * 0.06}>
              <div className="h-full rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-stone-50">
                  {cat.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 mb-5">
                  {cat.description}
                </p>

                <div className="space-y-4">
                  {cat.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="font-medium text-zinc-800 dark:text-zinc-200">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-emerald-700 dark:text-lime-300">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-stone-200 dark:bg-zinc-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-700 dark:bg-lime-300"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <FadeIn>
        <div className="rounded-2xl border border-stone-300 dark:border-zinc-800 bg-zinc-900 dark:bg-[#121216] text-stone-50 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold">
              Need a Senior QA Engineer or Full-Stack Developer?
            </h3>
            <p className="text-sm text-zinc-400">
              Let&apos;s discuss how I can help your team ship reliable software faster.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-xl bg-lime-300 hover:bg-lime-200 text-zinc-950 font-semibold text-sm transition-colors shrink-0"
          >
            Contact Me
          </Link>
        </div>
      </FadeIn>
    </div>
  );
}
