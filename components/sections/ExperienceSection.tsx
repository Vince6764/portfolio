"use client";
// ─── ExperienceSection ────────────────────────────────────────────────────────
// Vertical timeline showing work history and education side by side.

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionLabel } from "@/components/sections/AboutSection";
import { experiences } from "@/data";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const work = experiences.filter((e) => e.type === "work");
  const edu  = experiences.filter((e) => e.type === "education");

  return (
    <SectionWrapper id="experience" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel label="03 — Experience" />

        <h2 className="mt-4 font-display text-display-sm font-bold text-ink-900 dark:text-ink-50 tracking-tight mb-14">
          What I&apos;ve recently done
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* ── Work column ── */}
          <TimelineColumn
            icon={<Briefcase size={14} />}
            heading="my Experience in dev field"
            items={work}
          />

          {/* ── Education column ── */}
          <TimelineColumn
            icon={<GraduationCap size={14} />}
            heading="Education"
            items={edu}
          />
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

interface TimelineColumnProps {
  icon: React.ReactNode;
  heading: string;
  items: typeof experiences;
}

function TimelineColumn({ icon, heading, items }: TimelineColumnProps) {
  return (
    <div>
      {/* Column header */}
      <div className="flex items-center gap-2 mb-8">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-400">
          {icon}
        </span>
        <h3 className="text-sm font-semibold text-ink-700 dark:text-ink-300 tracking-wide">
          {heading}
        </h3>
      </div>

      {/* Timeline items */}
      <ol className="relative border-l border-ink-200 dark:border-ink-800 pl-6 flex flex-col gap-10">
        {items.map((exp, i) => (
          <TimelineItem key={exp.id} exp={exp} index={i} />
        ))}
      </ol>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

import type { Experience } from "@/types";

function TimelineItem({ exp, index }: { exp: Experience; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Timeline dot */}
      <span
        className={cn(
          "absolute -left-[1.65rem] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2",
          exp.current
            ? "border-cyan-400 bg-cyan-400 shadow-[0_0_8px_rgba(0,229,255,0.6)]"
            : "border-ink-300 dark:border-ink-600 bg-white dark:bg-ink-950"
        )}
      />

      {/* Period */}
      <span className="inline-block font-mono text-2xs tracking-widest text-ink-400 dark:text-ink-500 uppercase mb-1.5">
        {exp.period}
        {exp.current && (
          <span className="ml-2 text-cyan-400">· Current</span>
        )}
      </span>

      {/* Role & company */}
      <h4 className="font-semibold text-ink-900 dark:text-ink-50 leading-snug">
        {exp.role}
      </h4>
      <div className="flex items-center gap-2 mt-0.5 mb-3">
        <span className="text-sm text-cyan-400 font-medium">{exp.company}</span>
        <span className="text-ink-300 dark:text-ink-700">·</span>
        <span className="flex items-center gap-1 text-xs text-ink-400 dark:text-ink-500">
          <MapPin size={11} />
          {exp.location}
        </span>
      </div>

      {/* Bullets */}
      <ul className="flex flex-col gap-1.5">
        {exp.bullets.map((b, j) => (
          <li
            key={j}
            className="text-sm text-ink-500 dark:text-ink-400 leading-relaxed pl-3 relative before:absolute before:left-0 before:top-2 before:h-1 before:w-1 before:rounded-full before:bg-cyan-400/60"
          >
            {b}
          </li>
        ))}
      </ul>
    </motion.li>
  );
}
