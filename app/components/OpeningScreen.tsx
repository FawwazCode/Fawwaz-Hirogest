"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type OpeningScreenProps = {
  onComplete: () => void;
};

export default function OpeningScreen({ onComplete }: OpeningScreenProps) {
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const hasCompletedRef = useRef(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    skipButtonRef.current?.focus();
    const timeout = window.setTimeout(() => setIsExiting(true), 1100);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsExiting(true);
      if (event.key === "Tab") {
        event.preventDefault();
        skipButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const completeOnce = () => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;
    onComplete();
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onAnimationComplete={() => {
        if (isExiting) completeOnce();
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-zinc-950 px-6 text-white"
    >
      <button
        ref={skipButtonRef}
        type="button"
        onClick={() => setIsExiting(true)}
        className="absolute right-5 top-5 rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/60 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 sm:right-8 sm:top-8"
      >
        Skip intro
      </button>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? -6 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-400 sm:text-sm">
          Welcome to my portfolio
        </p>
        <h1 className="mt-5 text-balance font-display text-4xl tracking-tight sm:text-6xl">
          Fawwaz Hirogest
        </h1>
        <p className="mt-3 text-sm text-zinc-300 sm:text-base">
          Full Stack Developer
        </p>
        <div className="mx-auto mt-8 h-px w-16 bg-red-500" aria-hidden="true" />
      </motion.div>
    </motion.div>
  );
}
