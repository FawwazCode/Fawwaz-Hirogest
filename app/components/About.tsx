"use client";

import { motion } from "framer-motion";
import ProfileCard from "../../components/ProfileCard";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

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
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-30% 0px -30% 0px" }}
          className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 text-center sm:gap-14 lg:grid-cols-[420px_1fr] lg:gap-16 lg:text-left"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, x: reduceMotion ? 0 : -24 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: reduceMotion ? 0 : 0.65,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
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
              id="about-heading"
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: reduceMotion ? 0 : 0.65,
                    ease: [0.22, 1, 0.36, 1],
                    delay: reduceMotion ? 0 : 0.1,
                  },
                },
              }}
              className="text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl"
            >
              {title}
            </motion.h2>
            <motion.div
              variants={{
                hidden: { opacity: 0, scaleX: 0 },
                visible: {
                  opacity: 1,
                  scaleX: 1,
                  transition: {
                    duration: reduceMotion ? 0 : 0.55,
                    ease: [0.22, 1, 0.36, 1],
                    delay: reduceMotion ? 0 : 0.15,
                  },
                },
              }}
              className="mx-auto mt-6 h-1 w-16 origin-center rounded-full bg-red-600 lg:origin-left lg:mx-0"
            />
            <motion.p
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: reduceMotion ? 0 : 0.65,
                    ease: [0.22, 1, 0.36, 1],
                    delay: reduceMotion ? 0 : 0.2,
                  },
                },
              }}
              className="mt-6 text-pretty text-sm leading-relaxed tracking-tight text-zinc-600 sm:text-base lg:text-lg lg:leading-8"
            >
              {paragraph}
            </motion.p>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: reduceMotion ? 0 : 0.65,
                    ease: [0.22, 1, 0.36, 1],
                    delay: reduceMotion ? 0 : 0.25,
                  },
                },
              }}
              className="mt-5 text-pretty text-xs leading-relaxed tracking-tight text-zinc-500 sm:text-sm"
            >
              {name}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
