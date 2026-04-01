// ─── app/not-found.tsx ────────────────────────────────────────────────────────
// Custom 404 page shown when a route doesn't exist.

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-2xs tracking-[0.2em] uppercase text-amber-500 mb-4">
        404 — Not found
      </p>
      <h1 className="font-display text-5xl md:text-7xl font-bold text-ink-900 dark:text-ink-50 mb-6">
        Wrong turn.
      </h1>
      <p className="text-ink-500 dark:text-ink-400 mb-8 max-w-sm">
        This page doesn&apos;t exist. Let&apos;s get you back on track.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-xl bg-amber-400 text-ink-950 font-semibold px-6 py-3 hover:bg-amber-500 transition-colors"
      >
        ← Back home
      </Link>
    </div>
  );
}
