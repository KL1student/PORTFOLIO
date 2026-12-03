"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ProjectPageTransitionProps {
  routeKey: string;
  children: ReactNode;
}

export function ProjectPageTransition({ routeKey, children }: ProjectPageTransitionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.main
      key={routeKey}
      className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
    >
      {children}
    </motion.main>
  );
}
