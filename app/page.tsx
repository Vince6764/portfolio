// ─── app/page.tsx ─────────────────────────────────────────────────────────────
// Home page — assembles all portfolio sections in order.
// Each section is independently animated via SectionWrapper.

import { HeroSection }      from "@/components/sections/HeroSection";
import { AboutSection }     from "@/components/sections/AboutSection";
import { ProjectsSection }  from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection }   from "@/components/sections/ContactSection";

// ── Page-level metadata override (optional) ───────────────────────────────────
// export const metadata = { title: "Home" };

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
