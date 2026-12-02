"use client";
import { MotionConfig } from "motion/react";
import { Cursor } from "@/components/site-assets/effects/cursor";
import { LenisProvider } from "@/components/site-assets/lenis-provider";
import { ThemeProvider } from "next-themes";
/// theme provider or any other providers later on
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      enableSystem={true}
      attribute="class"
      defaultTheme="system"
      enableColorScheme
      disableTransitionOnChange
    >
      {/* Respect the OS Reduce Motion setting for Motion components app-wide.
          (Framer/motion default is `reducedMotion: "never"` — verified in
          framer-motion@12.43.0.) */}
      <MotionConfig reducedMotion="user">
        <Cursor />
        <LenisProvider>{children}</LenisProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
