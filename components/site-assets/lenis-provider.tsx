"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function LenisProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        // `lerp` drives the smoothing; `duration`/`easing` are ignored when set.
        lerp: 0.12,
        smoothWheel: true,
        autoRaf: true,
        allowNestedScroll: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
