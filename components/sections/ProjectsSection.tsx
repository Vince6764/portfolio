"use client";
// ─── ProjectsSection ──────────────────────────────────────────────────────────
// Displays featured projects prominently and all projects in a grid.

import { useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionLabel } from "@/components/sections/AboutSection";
import { projects } from "@/data";
import { Button } from "@/components/ui/Button";

const FILTER_OPTIONS = ["all", "featured"] as const;
type Filter = (typeof FILTER_OPTIONS)[number];

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("all");

  const displayed =
    filter === "featured"
      ? projects.filter((p) => p.featured)
      : projects;

  return (
    <SectionWrapper id="projects" className="py-24 md:py-32 bg-ink-50/50 dark:bg-ink-950/50">
      <div className="max-w-6xl mx-auto px-6">
        {/* ── Header ── */}
        <SectionLabel label="02 — Projects" />

        <div className="mt-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <h2 className="font-display text-display-sm font-bold text-ink-900 dark:text-ink-50 tracking-tight">
            Selected work.
          </h2>

          {/* Filter pills */}
          <div
            role="group"
            aria-label="Filter projects"
            className="flex items-center gap-2 bg-ink-100 dark:bg-ink-800/60 rounded-xl p-1"
          >
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => setFilter(opt)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all duration-200 ${
                  filter === opt
                    ? "bg-white dark:bg-ink-700 text-ink-900 dark:text-ink-100 shadow-sm"
                    : "text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200"
                }`}
                aria-pressed={filter === opt}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* ── Featured row (3-col responsive) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {displayed.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* ── GitHub CTA ── */}
        <div className="mt-14 text-center">
          <p className="text-sm text-ink-400 dark:text-ink-500 mb-4">
            These are just highlights — there&apos;s more on GitHub.
          </p>
          <Button
            variant="outline"
            size="md"
            onClick={() => window.open("https://github.com", "_blank")}
          >
            View all on GitHub
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
