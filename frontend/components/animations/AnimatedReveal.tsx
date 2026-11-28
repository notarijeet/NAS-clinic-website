"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { THEME_CONFIG } from "@/config/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface AnimatedRevealProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function AnimatedReveal({
  children,
  delay = 0,
  yOffset = 18,
  className,
}: AnimatedRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: THEME_CONFIG.motion.duration,
        delay,
        ease: THEME_CONFIG.motion.ease,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
