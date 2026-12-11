"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send, Github, Linkedin, CheckCircle2, AlertCircle } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "@/components/MotionPrimitives";

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("sending");

    try {
      await emailjs.sendForm(
        "service_2vl4dpd",
        "template_sy4v17n",
        formRef.current,
        "Rw2i8gn1M8ATvoT2H"
      );
      setStatus("success");
      formRef.current.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-12">
      <FadeIn>
        <SectionHeader
          eyebrow="07 / Contact"
          title="I'd Love to Hear From You"
          description="Open to Senior QA Engineer roles, test automation consulting, and ambitious full-stack web development projects."
        />
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <FadeIn className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-stone-50">
                Direct Contact
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Prefer a direct message or quick call? Reach me through any of these channels.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <a
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-lime-300 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-700 dark:text-lime-300 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-zinc-500">Phone</p>
                  <p className="font-medium">{siteConfig.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-lime-300 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-700 dark:text-lime-300 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-zinc-500">Email</p>
                  <p className="font-medium break-all">{siteConfig.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
                <span className="w-10 h-10 rounded-xl bg-emerald-700/10 dark:bg-lime-300/10 text-emerald-700 dark:text-lime-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-zinc-500">Location</p>
                  <p className="font-medium">{siteConfig.location}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-200 dark:border-zinc-800">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                Social Profiles
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-300 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-900 dark:hover:border-lime-300 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-300 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-900 dark:hover:border-lime-300 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href={siteConfig.socials.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-300 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-900 dark:hover:border-lime-300 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Telegram
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-stone-300 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-stone-100 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-stone-100 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+251 ..."
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-stone-100 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="QA role / Web project"
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-stone-100 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Tell me about your project, team, or QA needs..."
                className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-stone-100 focus:outline-none focus:border-emerald-700 dark:focus:border-lime-300 resize-y"
              />
            </div>

            {status === "success" && (
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-700 dark:text-lime-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Message successfully sent! I&apos;ll get back to you soon.</span>
              </div>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-sm text-rose-600 dark:text-rose-400">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Failed to send the message. Please try again or email me directly.</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-lime-300 dark:hover:bg-lime-200 disabled:opacity-60 text-stone-50 dark:text-zinc-950 font-semibold text-sm transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </form>
        </FadeIn>
      </div>
    </div>
  );
}
