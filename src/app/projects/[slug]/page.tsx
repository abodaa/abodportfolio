import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github, CheckCircle2 } from "lucide-react";
import { projects } from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-12">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-emerald-700 dark:hover:text-lime-300 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-emerald-700 dark:text-lime-300">
          <span>{project.category}</span>
          <span>•</span>
          <span>{project.year}</span>
          <span>•</span>
          <span>{project.role}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-stone-50">
          {project.title}
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          {project.subtitle}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-lime-300 dark:hover:bg-lime-200 text-stone-50 dark:text-zinc-950 font-semibold text-sm transition-colors"
          >
            Visit Live Site
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-stone-300 dark:border-zinc-700 hover:border-zinc-900 dark:hover:border-lime-300 text-zinc-900 dark:text-stone-100 font-semibold text-sm transition-colors"
          >
            <Github className="w-4 h-4" />
            View Repository
          </a>
        </div>
      </header>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-stone-300 dark:border-zinc-800 bg-stone-200 dark:bg-zinc-900">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-stone-50">Overview</h2>
        <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
          {project.overview}
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 space-y-3">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-stone-50">Challenges</h3>
          <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
            {project.challenges.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 space-y-3">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-stone-50">Solutions</h3>
          <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
            {project.solutions.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-lime-300 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 space-y-4">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-stone-50">
          Outcomes &amp; Tech Stack
        </h3>
        <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          {project.outcomes.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-lime-300 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-lg bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
