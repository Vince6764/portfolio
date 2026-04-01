"use client";
// ─── AboutSection ─────────────────────────────────────────────────────────────
// Bio, avatar, skills grid with level indicators, and tech stack.

import { motion } from "framer-motion";
import { MapPin, Mail, Calendar } from "lucide-react";
import Image from "next/image";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { personal, skills } from "@/data";
import { cn } from "@/lib/utils";

const CATEGORIES = ["frontend", "backend", "tools", "design"] as const;
const CATEGORY_LABELS: Record<string, string> = {
  frontend: "Frontend",
  backend:  "Backend & Data",
  tools:    "Dev Tools",
  design:   "Design & A11y",
};

export function AboutSection() {
  return (
    <SectionWrapper id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel label="01 — About" />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* ── Bio column ── */}
          <div>

            {/* ── Avatar block — only renders if avatarUrl is set in data/index.ts ── */}
            {personal.avatarUrl && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mb-8 flex items-center gap-5"
              >
                {/* Avatar with cyan glow ring */}
                <div className="relative shrink-0">
                  <div className="absolute -inset-0.5 rounded-full bg-cyan-400/30 blur-sm" />
                  <div className="relative h-20 w-20 rounded-full overflow-hidden border-2 border-cyan-400/50">
                    <Image
                      src={personal.avatarUrl}
                      alt={`${personal.name} profile photo`}
                      fill
                      sizes="80px"
                      className="object-cover"
                      priority
                    />
                  </div>
                  {/* Green availability dot */}
                  {personal.available && (
                    <span className="absolute bottom-0.5 right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white dark:bg-ink-950">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                  )}
                </div>

                {/* Name + role beside avatar */}
                <div>
                  <p className="font-semibold text-ink-900 dark:text-ink-50 text-base">
                    {personal.name}
                  </p>
                  <p className="text-sm text-cyan-400 font-mono mt-0.5">
                    {personal.role}
                  </p>
                </div>
              </motion.div>
            )}

            <h2 className="font-display text-display-sm font-bold text-ink-900 dark:text-ink-50 tracking-tight mb-6">
              Solving modern problems with modern
              <br />
              <span className="text-cyan-400">solutions!</span>
            </h2>

            {personal.longBio.split("\n\n").map((para, i) => (
              <p
                key={i}
                className="text-ink-500 dark:text-ink-400 leading-relaxed mb-4 last:mb-0"
              >
                {para.trim()}
              </p>
            ))}

            {/* ── Quick facts ── */}
            <ul className="mt-8 flex flex-col gap-3" aria-label="Quick facts">
              <li className="flex items-center gap-2.5 text-sm text-ink-500 dark:text-ink-400">
                <MapPin size={15} className="text-cyan-400 shrink-0" />
                {personal.location}
              </li>
              <li className="flex items-center gap-2.5 text-sm text-ink-500 dark:text-ink-400">
                <Mail size={15} className="text-cyan-400 shrink-0" />
                <a
                  href={`mailto:${personal.email}`}
                  className="hover:text-ink-900 dark:hover:text-ink-100 transition-colors"
                >
                  {personal.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-ink-500 dark:text-ink-400">
                <Calendar size={15} className="text-cyan-400 shrink-0" />
                4+ years of experience in tech community and<span className="text-amber-400">software development</span>
              </li>
            </ul>
          </div>

          {/* ── Skills column ── */}
          <div className="flex flex-col gap-8">
            {CATEGORIES.map((cat) => {
              const catSkills = skills.filter((s) => s.category === cat);
              if (!catSkills.length) return null;
              return (
                <div key={cat}>
                  <h3 className="text-2xs font-mono tracking-widest text-ink-400 dark:text-ink-500 uppercase mb-3">
                    {CATEGORY_LABELS[cat]}
                  </h3>
                  <ul className="flex flex-wrap gap-2" role="list">
                    {catSkills.map((skill, i) => (
                      <motion.li
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.35 }}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
                          "border border-ink-200 dark:border-ink-700",
                          "bg-ink-50 dark:bg-ink-900",
                          "text-ink-700 dark:text-ink-300",
                          "transition-colors hover:border-cyan-400/50 hover:text-cyan-400 dark:hover:text-cyan-400"
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full shrink-0",
                            skill.level >= 5 ? "bg-cyan-400"
                            : skill.level >= 4 ? "bg-cyan-400/60"
                            : skill.level >= 3 ? "bg-ink-400"
                            : "bg-ink-300"
                          )}
                        />
                        {skill.name}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// ── Shared section label ──────────────────────────────────────────────────────
export function SectionLabel({ label }: { label: string }) {
  return (
    <p className="font-mono text-2xs tracking-[0.2em] uppercase text-ink-400 dark:text-ink-500">
      {label}
    </p>
  );
}