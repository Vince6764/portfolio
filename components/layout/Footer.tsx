// ─── Footer ───────────────────────────────────────────────────────────────────
// Minimal footer with social links and copyright.

import Link from "next/link";
import {
  Github,
  Linkedin,
  Facebook,
  Youtube,
  Instagram,
  Music2,        // TikTok — closest icon in Lucide
  MessageCircle, // WhatsApp — closest icon in Lucide
} from "lucide-react";
import { personal, socialLinks } from "@/data";

// ── Map icon string names → Lucide components ─────────────────────────────────
const ICON_MAP: Record<string, React.FC<{ size?: number; className?: string }>> = {
  Github,
  Linkedin,
  Facebook,
  Youtube,
  Instagram,
  Music2,
  MessageCircle,
};

export function Footer() {
  return (
    <footer className="border-t border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-950">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="text-sm text-ink-400 dark:text-ink-500 font-mono">
          © {new Date().getFullYear()} {personal.name}, {personal.role}. Built with Next.js & Tailwind.
        </p>

        {/* Social icons */}
        <nav aria-label="Social links">
          <ul className="flex items-center gap-3" role="list">
            {socialLinks.map(({ label, url, icon }) => {
              const Icon = ICON_MAP[icon];
              if (!Icon) return null;
              return (
                <li key={label}>
                  <Link
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-ink-400 dark:text-ink-500 hover:text-cyan-400 dark:hover:text-cyan-400 border border-transparent hover:border-ink-200 dark:hover:border-ink-700 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
