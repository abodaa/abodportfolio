"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Code2,
  ShieldCheck,
  Sparkles,
  Layers,
  MapPin,
  Award,
  Terminal,
} from "lucide-react";
import {
  siteConfig,
  projects,
  services,
  blogPosts,
} from "@/data/portfolio";
import { FadeIn, SectionHeader } from "@/components/MotionPrimitives";

const serviceIcons = {
  code: Code2,
  shield: ShieldCheck,
  sparkles: Sparkles,
  layers: Layers,
};

export default function HomePage() {
  const [greeting, setGreeting] = useState("Hello");
  const [latestPosts, setLatestPosts] = useState(
    blogPosts.map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      date: p.date,
      readingTime: p.readingTime,
    }))
  );

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");

    fetch("/api/posts")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.posts?.length) {
          setLatestPosts(data.posts.slice(0, 3));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="relative">
      {/* Bento Hero Section */}
      <section className="bg-architectural-grid border-b border-stone-300/80 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Main Typographic Hero Tile */}
            <FadeIn className="lg:col-span-8 rounded-3xl border border-stone-300 dark:border-zinc-800 bg-white/90 dark:bg-[#121216]/95 p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-700/25 dark:border-lime-300/30 bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-800 dark:text-lime-300 text-xs font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-lime-300 animate-pulse" />
                  {siteConfig.availability}
                </span>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {greeting} • ET
                </span>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400 mb-3">
                  Senior QA Engineer &amp; Full-Stack Developer
                </p>
                <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-stone-50 leading-[1.02]">
                  ABRAHAM
                  <span className="block text-emerald-700 dark:text-lime-300">
                    BOGALE.
                  </span>
                </h1>
                <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                  {siteConfig.heroBio}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-stone-200 dark:border-zinc-800 flex flex-wrap items-center gap-3">
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-lime-300 dark:hover:bg-lime-200 text-stone-50 dark:text-zinc-950 font-semibold text-sm transition-colors"
                >
                  QA &amp; Dev Experience
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-stone-300 dark:border-zinc-700 hover:border-zinc-900 dark:hover:border-lime-300 text-zinc-900 dark:text-stone-100 font-semibold text-sm transition-colors"
                >
                  View Projects
                </Link>
                <a
                  href={siteConfig.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-mono text-zinc-600 dark:text-zinc-400 hover:text-emerald-700 dark:hover:text-lime-300 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  CV.pdf
                </a>
              </div>
            </FadeIn>

            {/* Portrait & Identity Tile */}
            <FadeIn
              delay={0.08}
              className="lg:col-span-4 rounded-3xl border border-stone-300 dark:border-zinc-800 bg-white/90 dark:bg-[#121216]/95 p-5 flex flex-col justify-between relative"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-3">
                <span>+ PORTRAIT</span>
                <span>09°01&apos;N 38°44&apos;E</span>
              </div>
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-stone-200 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800">
                <Image
                  src="/images/profile.png"
                  alt="Abraham Bogale"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-zinc-900 dark:text-stone-50">
                    {siteConfig.location}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-emerald-700 dark:text-lime-300" />
                    EN • AM • Afaan Oromo
                  </p>
                </div>
                <Link
                  href="/about"
                  className="p-2 rounded-lg border border-stone-300 dark:border-zinc-800 hover:border-zinc-900 dark:hover:border-lime-300 text-zinc-700 dark:text-zinc-300 transition-colors"
                  aria-label="About Abraham"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeIn>

            {/* Bento Row 2: Enterprise QA Impact */}
            <FadeIn
              delay={0.12}
              className="lg:col-span-5 rounded-3xl border border-stone-300 dark:border-zinc-800 bg-white/90 dark:bg-[#121216]/95 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-lime-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  Enterprise QA Track Record
                </span>
                <Link
                  href="/experience"
                  className="text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-lime-300"
                >
                  Timeline →
                </Link>
              </div>
              <div className="space-y-3">
                {siteConfig.enterpriseProjects.map((ep) => (
                  <div
                    key={ep.name}
                    className="p-3 rounded-xl bg-stone-100/80 dark:bg-zinc-900/80 border border-stone-200 dark:border-zinc-800/80"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-sm text-zinc-900 dark:text-stone-100">
                        {ep.name}
                      </p>
                      <span className="text-[11px] font-mono text-zinc-500">
                        {ep.period}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                      {ep.scope}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Bento Row 2: Core Stack */}
            <FadeIn
              delay={0.16}
              className="lg:col-span-4 rounded-3xl border border-stone-300 dark:border-zinc-800 bg-white/90 dark:bg-[#121216]/95 p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-lime-300 flex items-center gap-1.5 mb-4">
                  <Terminal className="w-4 h-4" />
                  Core Tooling &amp; Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Playwright",
                    "Postman",
                    "Cucumber",
                    "Jira / TestLink",
                    "Next.js",
                    "React",
                    "TypeScript",
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "Tailwind CSS",
                    "Azure",
                  ].map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-lg border border-stone-300 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-xs font-mono text-zinc-800 dark:text-zinc-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-200 dark:border-zinc-800 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-2xl font-black text-zinc-900 dark:text-stone-50">
                    12+
                  </p>
                  <p className="text-[11px] font-mono text-zinc-500">
                    QA Engineers Mentored
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-black text-zinc-900 dark:text-stone-50">
                    6+ yrs
                  </p>
                  <p className="text-[11px] font-mono text-zinc-500">
                    Web &amp; QA Delivery
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Bento Row 2: Credentials */}
            <FadeIn
              delay={0.2}
              className="lg:col-span-3 rounded-3xl border border-stone-300 dark:border-zinc-800 bg-zinc-900 dark:bg-lime-300 text-stone-50 dark:text-zinc-950 p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono uppercase tracking-wider opacity-75 flex items-center gap-1.5 mb-4">
                  <Award className="w-4 h-4" />
                  Credentials
                </span>
                <p className="font-bold text-base leading-snug">
                  B.Sc. Electrical &amp; Computer Engineering
                </p>
                <p className="text-xs opacity-75 mt-1">Hawassa University</p>
              </div>
              <div className="mt-6 space-y-2 text-xs">
                {siteConfig.certificates.map((cert) => (
                  <div
                    key={cert.title}
                    className="pt-2 border-t border-white/15 dark:border-zinc-950/15"
                  >
                    <p className="font-semibold leading-snug">{cert.title}</p>
                    <p className="opacity-70 font-mono text-[11px]">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 01 / Featured Projects */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeader
            eyebrow="01 / Selected Work"
            title="Web Products & Redesigns"
            description="Full-stack MERN applications and modern UI/UX revamps alongside enterprise QA leadership."
          />
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-lime-300 hover:underline shrink-0"
          >
            All projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <FadeIn key={project.slug} delay={idx * 0.06}>
              <article className="group h-full flex flex-col rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] overflow-hidden hover:border-zinc-900 dark:hover:border-lime-300/70 transition-all">
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200 dark:bg-zinc-900"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="flex-1 p-5 flex flex-col">
                  <div className="flex items-center justify-between text-xs font-mono text-emerald-700 dark:text-lime-300 mb-2">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <Link href={`/projects/${project.slug}`}>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-stone-50 group-hover:text-emerald-700 dark:group-hover:text-lime-300 transition-colors">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 flex-1">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 pt-4 border-t border-stone-200 dark:border-zinc-800 flex items-center justify-between">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-xs font-semibold text-emerald-700 dark:text-lime-300 hover:underline"
                    >
                      Case study →
                    </Link>
                    <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="hover:text-zinc-900 dark:hover:text-lime-300 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="hover:text-zinc-900 dark:hover:text-lime-300 transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 02 / Services */}
      <section className="border-y border-stone-300/80 dark:border-zinc-800 bg-[#edeae1]/60 dark:bg-[#060608] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <SectionHeader
              eyebrow="02 / Capabilities"
              title="QA Leadership & Web Engineering"
              description="Helping teams ship dependable fintech apps, automated test suites, and modern web experiences."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-lime-300 hover:underline shrink-0"
            >
              All services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((service, idx) => {
              const Icon = serviceIcons[service.icon];
              return (
                <FadeIn key={service.id} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 hover:border-zinc-900 dark:hover:border-lime-300/60 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-700 dark:text-lime-300 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-stone-50">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 / Writing */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeader
            eyebrow="03 / Field Notes"
            title="Writing on QA & Web Engineering"
          />
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-lime-300 hover:underline shrink-0"
          >
            Read all notes <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestPosts.map((post, idx) => (
            <FadeIn key={post.slug} delay={idx * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block h-full rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 hover:border-zinc-900 dark:hover:border-lime-300/60 transition-colors"
              >
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mb-3">
                  <span>{post.date}</span>
                  <span>{post.readingTime}</span>
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-stone-50 group-hover:text-emerald-700 dark:group-hover:text-lime-300 transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3">
                  {post.excerpt}
                </p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <FadeIn>
          <div className="rounded-3xl border border-zinc-900 dark:border-lime-300/40 bg-zinc-900 dark:bg-[#121216] text-stone-50 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-lime-300 mb-2">
                Let&apos;s Work Together
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Need Senior QA leadership or a modern web build?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-zinc-400">
                Available for remote QA roles, test automation consulting, and full-stack web projects.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-lime-300 hover:bg-lime-200 text-zinc-950 font-bold text-sm transition-colors"
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
