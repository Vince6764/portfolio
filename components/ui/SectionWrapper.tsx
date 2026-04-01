"use client";
// ─── SectionWrapper ───────────────────────────────────────────────────────────
// Reusable container for every major section.
// Adds a consistent fade-up animation when it enters the viewport.

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  /** Skip the entrance animation (e.g. for the hero) */
  noAnimation?: boolean;
}

export function SectionWrapper({
  id,
  children,
  className,
  noAnimation = false,
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  // Trigger once when 15% of the section is visible
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const variants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.section
      ref={ref as React.RefObject<HTMLElement>}
      id={id}
      initial={noAnimation ? "visible" : "hidden"}
      animate={noAnimation ? "visible" : isInView ? "visible" : "hidden"}
      variants={variants}
      className={cn("relative w-full", className)}
    >
      {children}
    </motion.section>
  );
}
