import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-28 text-center space-y-6">
      <p className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-700 dark:text-lime-300">
        404 / Page Not Found
      </p>
      <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-stone-50">
        This page doesn&apos;t exist.
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        The route you requested could not be found. Let&apos;s head back home.
      </p>
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-lime-300 dark:hover:bg-lime-200 text-stone-50 dark:text-zinc-950 font-semibold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
