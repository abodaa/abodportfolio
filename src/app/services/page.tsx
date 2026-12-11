import type { Metadata } from "next";
import Link from "next/link";
import { Code2, ShieldCheck, Sparkles, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import { services } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services",
  description:
    "QA leadership & test automation, full-stack web development, UI/UX redesigns, and CMS solutions by Abraham Bogale.",
};

const iconMap = {
  code: Code2,
  shield: ShieldCheck,
  sparkles: Sparkles,
  layers: Layers,
};

export default function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-16">
      <FadeIn>
        <SectionHeader
          eyebrow="05 / Services"
          title="How I Can Help Your Team or Business"
          description="From enterprise QA leadership and Playwright/Postman automation to full-stack Next.js & MERN development."
        />
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, idx) => {
          const Icon = iconMap[service.icon];
          return (
            <FadeIn key={service.id} delay={idx * 0.06}>
              <div className="h-full flex flex-col rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-8">
                <div className="w-11 h-11 rounded-xl bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-700 dark:text-lime-300 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-zinc-900 dark:text-stone-50">
                  {service.title}
                </h2>
                <p className="text-xs font-mono text-emerald-700 dark:text-lime-300 mt-1">
                  {service.tagline}
                </p>
                <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 pt-5 border-t border-stone-200 dark:border-zinc-800 flex-1">
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                    Key Deliverables
                  </p>
                  <ul className="space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-lime-300 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 text-xs text-zinc-600 dark:text-zinc-400 bg-stone-100 dark:bg-zinc-900 rounded-xl p-3">
                  <strong className="text-zinc-900 dark:text-stone-100">Ideal for:</strong>{" "}
                  {service.idealFor}
                </p>
              </div>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn>
        <div className="rounded-3xl border border-stone-300 dark:border-zinc-800 bg-zinc-900 dark:bg-[#121216] text-stone-50 p-8 sm:p-10">
          <h2 className="text-2xl font-bold mb-6">Simple, Transparent Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discovery", text: "Align on goals, scope, users, and quality targets." },
              { step: "02", title: "Strategy & Design", text: "Architecture, UI wireframes, or QA test strategy." },
              { step: "03", title: "Build & Automate", text: "Iterative development with Playwright & Postman verification." },
              { step: "04", title: "Sign-off & Launch", text: "Release readiness, production validation, and support." },
            ].map((phase) => (
              <div key={phase.step}>
                <span className="text-xs font-mono text-lime-300 font-bold">
                  {phase.step}
                </span>
                <h3 className="mt-1 font-bold">{phase.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{phase.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-lime-300 hover:bg-lime-200 text-zinc-950 font-semibold text-sm transition-colors"
            >
              Start a Conversation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
