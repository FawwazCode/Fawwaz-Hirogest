
"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Navbar from "./Navbar";
import ShapeGrid from "@/components/ShapeGrid";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

type HeroProps = {
  name?: string;
  highlight?: string;
  subtitle?: string;
};

export default function Hero({
  name = "FULL STACK",
  highlight = "DEVELOPER",
  subtitle = "I build responsive web applications with thoughtful frontend experiences and reliable backend systems.",
}: HeroProps) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      id="top"
      className="relative flex min-h-[min(900px,100svh)] items-center overflow-hidden bg-[#050505] text-white"
    >
      {/* ShapeGrid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <ShapeGrid
          lineColor="#2a2734"
          hoverColor="#ffffff"
          hoverFillColor="#ffffff"
          shape="square"
          cellSize={44}
          lineWidth={1}
          speed={0.6}
          fillOpacity={0.15}
          tiltX={58}
          tiltY={0}
          radius={2}
          trail={0.9}
          glow={0.45}
          twinkle={0}
          fade={1}
        />
      </div>

      {/* Background Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_65%_55%_at_50%_30%,rgba(255,255,255,0.035),transparent_72%)]"
      />

      {/* Bottom Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#050505] to-transparent"
      />

      {/* Navbar */}
      <div className="relative z-20">
        <Navbar />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-32 sm:px-10 sm:pb-24 sm:pt-36">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-5xl text-center"
        >
          {/* Main Heading */}
          <h1
            id="hero-heading"
            className="text-balance font-display text-[clamp(3rem,10vw,8rem)] leading-[0.92] tracking-[-0.055em] text-white"
          >
            <span className="block">{name}</span>

            <span className="mt-2 block text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.85)] sm:mt-3">
              {highlight}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-sm leading-7 text-zinc-400 sm:mt-9 sm:text-base sm:leading-8 md:text-lg">
            {subtitle}
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:mt-10">
            {/* Primary Button */}
            <a
              href="#projects"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
            >
              View projects
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {/* Secondary Button */}
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-zinc-700 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-zinc-200 backdrop-blur-sm transition-all duration-300 hover:border-zinc-400 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
            >
              Get in touch
            </a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          aria-label="Scroll to About"
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 rounded-full border border-zinc-800 bg-white/[0.03] p-2 text-zinc-400 transition-all duration-300 hover:border-zinc-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:inline-flex"
        >
          <ArrowDown
            aria-hidden="true"
            className="h-5 w-5"
          />
        </a>
      </div>
    </section>
  );
}
