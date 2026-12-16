"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface PortfolioRevealProps {
  children: ReactNode;
}

/** The hero enters once on load. MotionConfig handles reduced motion globally. */
export function PortfolioReveal({ children }: PortfolioRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0, duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
