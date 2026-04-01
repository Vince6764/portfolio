"use client";
// ─── ProjectCard ──────────────────────────────────────────────────────────────
// Reusable card for a single project. Shows image, tags, links, and description.

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
  /** Show in a larger "featured" layout */
  featured?: boolean;
}

export function ProjectCard({ project, index = 0, featured = false }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl",
        "border border-ink-200/60 dark:border-ink-700/60",
        "bg-white dark:bg-ink-900",
        "hover:border-amber-400/50 dark:hover:border-amber-400/40",
        "transition-all duration-300",
        "hover:shadow-[0_8px_40px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_8px_40px_rgba(0,0,0,0.4)]",
        featured && "md:flex-row"
      )}
    >
      {/* ── Image ── */}
      <div
        className={cn(
          "relative overflow-hidden bg-ink-100 dark:bg-ink-800",
          featured ? "h-56 md:h-auto md:w-1/2 shrink-0" : "h-48"
        )}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Year badge */}
        <span className="absolute top-3 left-3 rounded-full bg-ink-950/70 backdrop-blur-sm px-2.5 py-0.5 text-2xs font-mono text-ink-300 tracking-widest uppercase">
          {project.year}
        </span>
      </div>

      {/* ── Content ── */}
      <div className="flex flex-col p-6 gap-4 flex-1">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block rounded-full border border-ink-200 dark:border-ink-700 px-2.5 py-0.5 text-2xs font-mono text-ink-500 dark:text-ink-400 tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="font-display text-xl font-semibold text-ink-900 dark:text-ink-50 leading-snug group-hover:text-amber-500 transition-colors duration-200">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-ink-500 dark:text-ink-400 leading-relaxed flex-1">
          {featured ? (project.longDescription ?? project.description) : project.description}
        </p>

        {/* Links */}
        <div className="flex items-center gap-3 pt-2 border-t border-ink-100 dark:border-ink-800">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${project.title}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-500 hover:text-amber-400 transition-colors"
            >
              Live demo <ArrowUpRight size={14} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repo for ${project.title}`}
              className="ml-auto text-ink-400 hover:text-ink-800 dark:hover:text-ink-100 transition-colors"
            >
              <Github size={18} />
            </a>
          )}
          {project.liveUrl && !project.githubUrl && (
            <ExternalLink
              size={18}
              className="ml-auto text-ink-300 dark:text-ink-600"
            />
          )}
        </div>
      </div>
    </motion.article>
  );
}
