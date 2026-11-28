"use client";

import { useEffect, useState } from "react";
import OpeningScreen from "./OpeningScreen";
import Navbar from "./Navbar";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

type HomeShellProps = {
  children: React.ReactNode;
};

export default function HomeShell({ children }: HomeShellProps) {
  const reduceMotion = usePrefersReducedMotion();
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    if (reduceMotion || typeof IntersectionObserver === "undefined") return;

    document.documentElement.dataset.scrollRevealReady = "true";
    return () => {
      delete document.documentElement.dataset.scrollRevealReady;
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (
      reduceMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsOpening(false);
      return;
    }

    setIsOpening(true);
    const timeout = window.setTimeout(() => setIsOpening(false), 1800);

    return () => window.clearTimeout(timeout);
  }, [reduceMotion]);

  return (
    <>
      {children}
      <Navbar />
      {isOpening && <OpeningScreen onComplete={() => setIsOpening(false)} />}
    </>
  );
}
