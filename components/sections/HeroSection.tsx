"use client";
// ─── HeroSection ─────────────────────────────────────────────────────────────
// Full-viewport hero with animated headline, CTA buttons, and grain overlay.

import { motion } from "framer-motion";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { personal } from "@/data";

// Staggered container variant for children
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function HeroSection() {
  const scrollToAbout = () =>
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── Grain texture overlay ── */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      {/* ── Gradient blobs ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Warm glow top-right */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-cyan-400/10 dark:bg-cyan-400/5 blur-[120px]" />
        {/* Cool glow bottom-left */}
        <div className="absolute -bottom-48 -left-24 w-[500px] h-[500px] rounded-full bg-blue-400/5 dark:bg-blue-600/5 blur-[100px]" />
      </div>

      {/* ── Grid pattern ── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* ── Main content ── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-20 max-w-5xl mx-auto px-6 text-center"
      >
        {/* Available badge */}
        {personal.available && (
          <motion.div variants={item} className="flex justify-center mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 tracking-widest uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Available for new projects
            </span>
          </motion.div>
        )}

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-display text-display-lg font-bold text-ink-900 dark:text-ink-50 tracking-tight mb-6"
        >
          Hi, I&apos;m{" "}
          <span className="relative inline-block">
            <span className="relative z-10 text-cyan-400">{personal.name.split(" ")[0]}</span>
            {/* Underline accent */}
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-1 left-0 right-0 h-[3px] bg-cyan-400/50 origin-left rounded-full"
            />
          </span>
          .
        </motion.h1>

        {/* Role */}
        <motion.p
          variants={item}
          className="font-display text-display-sm text-ink-500 dark:text-ink-400 font-light tracking-tight mb-6"
        >
          {personal.role}
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="max-w-xl mx-auto text-base md:text-lg text-ink-500 dark:text-ink-400 leading-relaxed mb-10"
        >
          {personal.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button
            size="lg"
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <Sparkles size={16} />
            View my work
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              const a = document.createElement("a");
              a.href = personal.resumeUrl;
              a.download = "resume.pdf";
              a.click();
            }}
          >
            <Download size={16} />
            Download CV
          </Button>
        </motion.div>

        {/* Scroll hint */}
        <motion.button
          variants={item}
          onClick={scrollToAbout}
          aria-label="Scroll to about section"
          className="mt-20 mx-auto flex flex-col items-center gap-2 text-ink-400 dark:text-ink-600 hover:text-ink-700 dark:hover:text-ink-300 transition-colors group"
        >
          <span className="text-2xs font-mono tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.button>
      </motion.div>
    </section>
  );
}
