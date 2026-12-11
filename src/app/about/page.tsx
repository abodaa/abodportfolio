import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Download, GraduationCap, ArrowRight, CheckCircle2, Award, Globe } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about Abraham Bogale — B.Sc. in Electrical & Computer Engineering (Hawassa University), Senior QA Engineer, and Full-Stack Web Developer.",
};

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-20">
      <FadeIn>
        <SectionHeader
          eyebrow="02 / About Me"
          title="Building for the web with engineering discipline and QA rigor."
          description="B.Sc. in Electrical & Computer Engineering from Hawassa University—leading enterprise QA and building full-stack web applications."
        />
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <FadeIn className="lg:col-span-7 space-y-5">
          {siteConfig.aboutStory.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed"
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-4 flex flex-wrap gap-3">
            <a
              href={siteConfig.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-lime-300 dark:hover:bg-lime-200 text-stone-50 dark:text-zinc-950 font-semibold text-sm transition-colors"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-stone-300 dark:border-zinc-700 hover:border-zinc-900 dark:hover:border-lime-300 text-zinc-900 dark:text-stone-100 font-semibold text-sm transition-colors"
            >
              Experience &amp; Skills
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="lg:col-span-5">
          <div className="rounded-3xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-4">
            <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl bg-stone-200 dark:bg-zinc-900">
              <Image
                src="/images/profile.png"
                alt="Abraham Bogale"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="mt-4 space-y-2.5 px-1">
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-lime-300">
                Profile Snapshot
              </p>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-lime-300 shrink-0" />
                  <span>Based in {siteConfig.location}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-lime-300 shrink-0" />
                  <span>Senior QA Engineer — Fintech &amp; Banking Apps</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-lime-300 shrink-0" />
                  <span>Full-Stack MERN &amp; Next.js Developer</span>
                </li>
                <li className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-700 dark:text-lime-300 shrink-0" />
                  <span>Languages: {siteConfig.languages.join(", ")}</span>
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Education & Certificates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {siteConfig.education[0].details}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="h-full rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-8">
            <div className="w-10 h-10 rounded-xl bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-700 dark:text-lime-300 flex items-center justify-center mb-4">
              <Award className="w-5 h-5" />
            </div>
            <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-lime-300">
              Certifications
            </p>
            <h3 className="mt-1 text-xl font-bold text-zinc-900 dark:text-stone-50 mb-4">
              Verified Credentials
            </h3>
            <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
              {siteConfig.certificates.map((cert) => (
                <li key={cert.title} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-lime-300 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-zinc-900 dark:text-stone-100">{cert.title}</strong>{" "}
                    <span className="text-xs font-mono text-zinc-500">({cert.issuer})</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
