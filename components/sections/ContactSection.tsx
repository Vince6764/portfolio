"use client";
// ─── ContactSection ───────────────────────────────────────────────────────────

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Github,
  Linkedin,
  Facebook,
  Youtube,
  Instagram,
  Music2,
  MessageCircle,
  Mail,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionLabel } from "@/components/sections/AboutSection";
import { Button } from "@/components/ui/Button";
import { personal, socialLinks } from "@/data";
import { cn } from "@/lib/utils";

// ── Map icon string → Lucide component ───────────────────────────────────────
const ICON_MAP: Record<string, React.FC<{ size?: number; className?: string }>> = {
  Github,
  Linkedin,
  Facebook,
  Youtube,
  Instagram,
  Music2,        // TikTok
  MessageCircle, // WhatsApp
};

// ── Form field definitions ────────────────────────────────────────────────────
const FIELDS = [
  { name: "name",    label: "Your name", type: "text",  placeholder: "Jane Smith",       autocomplete: "name"  },
  { name: "email",   label: "Email",     type: "email", placeholder: "jane@example.com", autocomplete: "email" },
  { name: "subject", label: "Subject",   type: "text",  placeholder: "Project inquiry",  autocomplete: "off"   },
] as const;

type FormState = Record<"name" | "email" | "subject" | "message", string>;
type Status    = "idle" | "sending" | "success" | "error";

export function ContactSection() {
  const [form,   setForm]   = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const res = await fetch("https://formspree.io/f/mwvwbvpr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setStatus(res.ok ? "success" : "error");
  };

  return (
    <SectionWrapper id="contact" className="py-24 md:py-32 bg-ink-50/50 dark:bg-ink-950/50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel label="04 — Contact" />

        <h2 className="mt-4 font-display text-display-sm font-bold text-ink-900 dark:text-ink-50 tracking-tight mb-4">
          Let&apos;s work together.
        </h2>
        <p className="max-w-md text-ink-500 dark:text-ink-400 mb-14">
          I&apos;m currently available for freelance projects and full-time roles. Drop me a message
          and I&apos;ll get back within 24 hours.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* ── Form ── */}
          <div className="lg:col-span-3">
            {status === "success" ? (
              <SuccessMessage />
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

                {/* Text fields */}
                {FIELDS.map(({ name, label, type, placeholder, autocomplete }) => (
                  <FormField key={name}>
                    <label htmlFor={name} className={labelClass}>
                      {label}
                    </label>
                    <input
                      id={name}
                      name={name}
                      type={type}
                      placeholder={placeholder}
                      autoComplete={autocomplete}
                      required
                      value={form[name as keyof FormState]}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </FormField>
                ))}

                {/* Message textarea */}
                <FormField>
                  <label htmlFor="message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    autoComplete="off"
                    placeholder="Tell me about your project…"
                    required
                    value={form.message}
                    onChange={handleChange}
                    className={cn(inputClass, "resize-none")}
                  />
                </FormField>

                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "sending"}
                  className="self-start"
                >
                  {status === "sending" ? (
                    <>
                      <span className="h-4 w-4 rounded-full border-2 border-ink-800 border-t-transparent animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send message
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* ── Sidebar ── */}
          <aside className="lg:col-span-2 flex flex-col gap-8">

            {/* Direct email */}
            <div>
              <p className="text-2xs font-mono tracking-widest uppercase text-ink-400 dark:text-ink-500 mb-3">
                Email me directly
              </p>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2 text-ink-800 dark:text-ink-200 font-medium hover:text-cyan-400 dark:hover:text-cyan-400 transition-colors group"
              >
                <Mail size={16} className="text-cyan-400" />
                {personal.email}
                <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>

            {/* Social links */}
            <div>
              <p className="text-2xs font-mono tracking-widest uppercase text-ink-400 dark:text-ink-500 mb-3">
                Find me online
              </p>
              <ul className="flex flex-col gap-3">
                {socialLinks.map(({ label, url, icon }) => {
                  const Icon = ICON_MAP[icon];
                  if (!Icon) return null;
                  return (
                    <li key={label}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 text-sm text-ink-500 dark:text-ink-400 hover:text-ink-900 dark:hover:text-ink-100 transition-colors group"
                      >
                        <Icon size={15} />
                        {label}
                        <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Location badge with animated pin */}
            <div className="rounded-xl border border-ink-200 dark:border-ink-800 p-4 bg-white dark:bg-ink-900">
              <p className="text-2xs font-mono tracking-widest uppercase text-ink-400 dark:text-ink-500 mb-2">
                Based in
              </p>
              <div className="flex items-center gap-2">
                <div className="relative flex items-center justify-center">
                  <span className="absolute inline-flex h-5 w-5 rounded-full bg-cyan-400/30 animate-ping" />
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <MapPin size={16} className="text-cyan-400 relative z-10" />
                  </motion.div>
                </div>
                <p className="text-sm font-medium text-ink-800 dark:text-ink-200">
                  {personal.location}
                </p>
              </div>
              <p className="text-xs text-ink-400 dark:text-ink-500 mt-1.5 ml-6">
                Open to remote worldwide
              </p>
            </div>

          </aside>
        </div>
      </div>
    </SectionWrapper>
  );
}

function FormField({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-1.5">{children}</div>;
}

function SuccessMessage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 p-12 text-center"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-2xl">
        ✓
      </span>
      <h3 className="font-display text-xl font-semibold text-ink-900 dark:text-ink-50">
        Message sent!
      </h3>
      <p className="text-sm text-ink-500 dark:text-ink-400 max-w-xs">
        Thanks for reaching out. I&apos;ll get back to you within 24 hours.
      </p>
    </motion.div>
  );
}

const labelClass = "text-xs font-medium text-ink-600 dark:text-ink-400";

const inputClass = cn(
  "w-full rounded-xl border border-ink-200 dark:border-ink-700",
  "bg-white dark:bg-ink-900",
  "px-4 py-3 text-sm text-ink-900 dark:text-ink-50",
  "placeholder:text-ink-300 dark:placeholder:text-ink-600",
  "outline-none transition-all duration-200",
  "focus:border-cyan-400 dark:focus:border-cyan-400",
  "focus:ring-2 focus:ring-cyan-400/20"
);
