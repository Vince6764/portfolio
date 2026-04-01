// ─── data/index.ts ────────────────────────────────────────────────────────────
// Central data file. Replace all placeholder content here to personalise the site.
// ─────────────────────────────────────────────────────────────────────────────

import type { Project, Skill, Experience, SocialLink } from "@/types";

// ── Personal Info ─────────────────────────────────────────────────────────────
export const personal = {
  name: "Vinious Kiptoo",
  role: "Full-Stack Engineer",
  tagline: "I craft fast, accessible, and beautiful digital experiences.",
  shortBio:
    "I'm a full-stack engineer with 3+ years of experience building products that live at the intersection of great engineering and thoughtful design. Currently open to new opportunities.",
  longBio: `Currently based in Nairobi,Kenya, I work across the entire stack — from designing scalable APIs to crafting pixel-perfect UIs. I care deeply about performance, accessibility, and the small details that make software feel great to use.

  When I'm not coding, I'm probably exploring hiking trails, reading about distributed systems, or experimenting with generative art.`,
  email: "viniouskiptoo916@gmail.com",
  location: "Nairobi, Kenya",
  available: true,
  resumeUrl: "",
  avatarUrl: "/images/avatar.jpg",
};

// ── Social Links ──────────────────────────────────────────────────────────────
// icon: must match a key in ICON_MAP inside Footer.tsx and ContactSection.tsx
// Replace each url with your real profile link
export const socialLinks: SocialLink[] = [
  { label: "GitHub",    url: "https://github.com/",              icon: "Github"        },
  { label: "LinkedIn",  url: "https://linkedin.com/",             icon: "Linkedin"      },
  { label: "Facebook",  url: "https://facebook.com/",             icon: "Facebook"      },
  { label: "Instagram", url: "https://instagram.com/",            icon: "Instagram"     },
  { label: "YouTube",   url: "https://youtube.com/",              icon: "Youtube"       },
  { label: "TikTok",    url: "https://tiktok.com/",               icon: "Music2"        },
  { label: "WhatsApp",  url: "https://wa.me/254757082258",        icon: "MessageCircle" },
  // 👆 Replace 254700000000 with your real number (country code + number, no + or spaces)
];

// ── Projects ──────────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "saas-dashboard",
    title: "Pulse Analytics",
    description:
      "Real-time SaaS analytics dashboard with live charts, team management, and billing integration.",
    longDescription:
      "A production-grade analytics platform serving 10k+ active users. Built with Next.js, Recharts, and a Node.js + PostgreSQL backend. Features role-based access control, export to CSV, and Stripe billing.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Recharts"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    liveUrl: "",
    githubUrl: "https://github.com",
    featured: true,
    year: 2024,
  },
  {
    id: "ai-writing",
    title: "Quill AI",
    description:
      "AI-powered writing assistant with document editor, suggestions engine, and tone analysis.",
    longDescription:
      "Integrated OpenAI GPT-4 to build a rich-text editor with inline AI suggestions, tone detection, and grammar checking. Ships as a VS Code extension and web app.",
    tags: ["React", "OpenAI", "TipTap", "Node.js", "Redis"],
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    liveUrl: "",
    githubUrl: "https://github.com",
    featured: true,
    year: 2024,
  },
  {
    id: "ecommerce",
    title: "Ember Store",
    description:
      "Headless e-commerce platform with Shopify backend, 3D product viewer, and one-click checkout.",
    longDescription:
      "High-performance storefront built on Next.js 14 with Shopify Storefront API, Three.js for 3D product previews, and edge-cached product pages achieving 99 Lighthouse scores.",
    tags: ["Next.js", "Shopify", "Three.js", "Tailwind", "Vercel"],
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80",
    liveUrl: "",
    githubUrl: "https://github.com",
    featured: true,
    year: 2025,
  },
  {
    id: "devtools",
    title: "Forge CLI",
    description:
      "Developer CLI toolkit for scaffolding projects, managing environments, and automating workflows.",
    longDescription:
      "An npm package with 2,000+ weekly downloads. Provides opinionated project scaffolding, .env management, Git hooks setup, and CI/CD template generation.",
    tags: ["Node.js", "TypeScript", "Commander.js", "Chalk", "npm"],
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&q=80",
    githubUrl: "https://github.com",
    featured: false,
    year: 2026,
  },
  {
    id: "design-system",
    title: "Spectrum UI",
    description:
      "Accessible, themeable component library with 40+ components, Storybook docs, and Figma kit.",
    longDescription:
      "An open-source design system built with Radix UI primitives, CVA for variant management, and automated accessibility audits in CI. Used across 3 production apps.",
    tags: ["React", "Radix UI", "CVA", "Storybook", "Figma"],
    image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&q=80",
    githubUrl: "https://github.com",
    featured: false,
    year: 2025,
  },
  {
    id: "mobile-app",
    title: "Roam Travel",
    description:
      "Cross-platform travel planning app with offline maps, itinerary builder, and expense tracking.",
    longDescription:
      "React Native app (iOS & Android) for trip planning with offline-first architecture using SQLite, push notifications for flight alerts, and a social sharing layer.",
    tags: ["React Native", "Expo", "SQLite", "Firebase", "Maps API"],
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
    liveUrl: "",
    githubUrl: "https://github.com",
    featured: false,
    year: 2024,
  },

{
  id: "Web-app",
  title: "school management system",
  description: "This is a all in one school management system with all the features you can think of.",
  longDescription: "A school management system built with Next.js and django. It has features like student management, teacher management, class management, fees payment through bank deposits and direct deposit through m-pesa and paypaland many more.",
  tags: ["React", "django","Postge SQL","Redis","Tailwind CSS"],
  image: "/images/new-project.png",
  liveUrl: "",
  githubUrl: "https://github.com/you/repo",
  featured: true,
  year: 2025,
},

];

// ── Skills ────────────────────────────────────────────────────────────────────
export const skills: Skill[] = [
  { name: "React / Next.js",  category: "frontend", level: 5 },
  { name: "TypeScript",       category: "frontend", level: 5 },
  { name: "Tailwind CSS",     category: "frontend", level: 5 },
  { name: "Framer Motion",    category: "frontend", level: 4 },
  { name: "React Native",     category: "frontend", level: 4 },
  { name: "Three.js / WebGL", category: "frontend", level: 3 },
  { name: "Node.js",          category: "backend",  level: 5 },
  { name: "PostgreSQL",       category: "backend",  level: 4 },
  { name: "GraphQL",          category: "backend",  level: 4 },
  { name: "Redis",            category: "backend",  level: 4 },
  { name: "Python",           category: "backend",  level: 3 },
  { name: "Go",               category: "backend",  level: 2 },
  { name: "Git / GitHub",     category: "tools",    level: 5 },
  { name: "Docker",           category: "tools",    level: 4 },
  { name: "CI/CD",            category: "tools",    level: 4 },
  { name: "AWS / Vercel",     category: "tools",    level: 4 },
  { name: "Linux",            category: "tools",    level: 4 },
  { name: "Figma",            category: "design",   level: 4 },
  { name: "System Design",    category: "design",   level: 4 },
  { name: "Accessibility",    category: "design",   level: 5 },
];

// ── Experience & Education ────────────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    id: "jobs & projects -3",
    type: "work",
    role: "Junior Full-Stack Engineer",
    company: "Skylight Technilogies",
    location: "Nairobi, Kenya",
    period: "2025 – Present",
    description: "Leading frontend architecture for a B2B SaaS platform with 50k+ users.",
    bullets: [
      "Redesigned the core dashboard, reducing load time by 60% through code-splitting and edge caching.",
      "Mentored my fellow engineers and introduced a design-system workflow cutting design–dev handoff time in half.",
      "Owned the migration from Pages Router to App Router, maintaining zero downtime.",
    ],
    current: true,
  },
  {
    id: "job-2",
    type: "work",
    role: "Full-Stack Engineer",
    company: "Skyline Digital",
    location: "Remote",
    period: "2020 – 2022",
    description: "Built client-facing web applications and internal tooling across fintech and healthcare verticals.",
    bullets: [
      "Delivered 8 production applications from concept to launch on time and on budget.",
      "Introduced TypeScript and testing culture that reduced production bugs by 40%.",
      "Architected a multi-tenant auth system used across all client projects.",
    ],
  },
  {
    id: "job-1",
    type: "work",
    role: "Frontend Developer",
    company: "Pixel & Code Agency",
    location: "Remote",
    period: "2025 – 2026",
    description: "Developed interactive marketing sites and React SPAs for startups.",
    bullets: [
      "Delivered pixel-perfect implementations from Figma designs for 12+ clients.",
      "Improved average site performance score from 65 to 94 across the agency's portfolio.",
    ],
  },
  {
    id: "edu-1",
    type: "education",
    role: "B.Sc. Software Engineering",
    company: "Kirinyaga University",
    location: "Nairobi, Kenya",
    period: "2023 – 2027",
    description: "Graduated with honors. Focus on software engineering and HCI.",
    bullets: [
      "Graduated With Second Class Upper Division",
      "Senior thesis: 'Optimising React Render Performance in Data-Intensive Applications'.",
      "Teaching assistant for Data Structures & Algorithms.",
    ],
  },
];
