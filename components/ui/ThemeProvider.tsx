"use client";
// ─── ThemeProvider ────────────────────────────────────────────────────────────
// Wraps next-themes so the rest of the app can use useTheme() anywhere.
// Must be a client component because it uses React context.

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes/dist/types";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
