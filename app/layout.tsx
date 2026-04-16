// ─── app/layout.tsx ───────────────────────────────────────────────────────────
// Root layout. Configures:
//   • Google Fonts via next/font (zero-layout-shift)
//   • Global SEO metadata
//   • ThemeProvider for dark/light mode
//   • Navbar + Footer wrappers

import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans, DM_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { personal } from "@/data";
import "@/app/globals.css";

// ── Fonts ─────────────────────────────────────────────────────────────────────
// Display font: Playfair Display — editorial serif for headings
const fontDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

// Body font: DM Sans — clean humanist sans
const fontSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

// Mono font: DM Mono — for labels and code snippets
const fontMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["300", "400", "500"],
});

// ── SEO Metadata ──────────────────────────────────────────────────────────────
// Replace all values below with your own information.
export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-two-omega-68.vercel.app/"), // 👈 change to your domain
  title: {
    default: `${personal.name} — ${personal.role}`,
    template: `%s | ${personal.name}`,
  },
  description: personal.tagline,
  keywords: [
    personal.name,
    personal.role,
    "Full-Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio-two-omega-68.vercel.app/",
    title: `${personal.name} — ${personal.role}`,
    description: personal.tagline,
    siteName: personal.name,
    // Add a 1200×630 image at /public/og-image.png for rich social previews
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: personal.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} — ${personal.role}`,
    description: personal.tagline,
    images: ["/og-image.png"],
    // creator: "@yourhandle",  // 👈 uncomment and replace
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

// ── Viewport ──────────────────────────────────────────────────────────────────
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)",  color: "#0e0d0b"  },
  ],
};

// ── Root Layout ───────────────────────────────────────────────────────────────
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning // required by next-themes to avoid flash
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable}`}
    >
      <body>
        {/* ThemeProvider wraps everything; attribute="class" toggles dark class on <html> */}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {/* Skip to main content — accessibility */}
          <a
            href="#hero"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-amber-400 focus:text-ink-950 focus:rounded-lg focus:font-medium focus:text-sm"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>

          <Footer />
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
