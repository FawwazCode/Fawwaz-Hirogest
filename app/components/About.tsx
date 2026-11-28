"use client";

import { motion } from "framer-motion";
import ProfileCard from "../../components/ProfileCard";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import { getScrollRevealProps } from "@/lib/scroll-reveal";

type AboutProps = {
  title?: string;
  paragraph?: string;
  name?: string;
};

export default function About({
  title = "About Me",
  paragraph = "I’m a Full Stack Developer who enjoys turning ideas into modern, high-performance web applications. I care about clean architecture, responsive UI, reliable backend systems, and details that make products feel polished—balancing performance, maintainability, and a great user experience.",
  name = "Fawwaz Hirogest | Fullstack Developer"
}: AboutProps) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full border-t border-black/5"
    >
      <div className="mx-auto w-full max-w-5xl px-6 py-24 sm:px-10 sm:py-28">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 text-center sm:gap-14 lg:grid-cols-[420px_1fr] lg:gap-16 lg:text-left">
          <motion.div
            {...getScrollRevealProps(reduceMotion)}
            className="mx-auto w-full max-w-[360px] lg:max-w-none"
          >
            <ProfileCard
              theme="dark"
              enableTilt={false}
              intro={false}
              holo={1}
              glare={0.18}
              contactText="Email me"
              onContactClick={() => {
                window.location.href = "mailto:hirogest23@gmail.com";
              }}
            />
          </motion.div>

          <div>
            <motion.h2
              {...getScrollRevealProps(reduceMotion, { delay: 0.06 })}
              id="about-heading"
              className="text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl"
            >
              {title}
            </motion.h2>
            <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-red-600 lg:mx-0" />
            <motion.p
              {...getScrollRevealProps(reduceMotion, { delay: 0.12 })}
              className="mt-6 text-pretty text-sm leading-relaxed tracking-tight text-zinc-600 sm:text-base lg:text-lg lg:leading-8"
            >
              {paragraph}
            </motion.p>
            <motion.p
              {...getScrollRevealProps(reduceMotion, { delay: 0.18 })}
              className="mt-5 text-pretty text-xs leading-relaxed tracking-tight text-zinc-500 sm:text-sm"
            >
              {name}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
