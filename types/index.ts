// ─── Shared TypeScript types used across the portfolio ───────────────────────

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: number;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools" | "design";
  level: number; // 1-5
}

export interface Experience {
  id: string;
  type: "work" | "education";
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  bullets: string[];
  current?: boolean;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string; // lucide icon name
}
