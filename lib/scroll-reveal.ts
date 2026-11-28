import type { Variants, ViewportOptions } from "framer-motion";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export const scrollRevealViewport: ViewportOptions = {
  once: true,
  amount: 0.18,
};

type ScrollRevealOptions = {
  delay?: number;
  distance?: number;
  duration?: number;
};

export function createScrollRevealVariants(
  reduceMotion: boolean,
  { delay = 0, distance = 14, duration = 0.58 }: ScrollRevealOptions = {}
): Variants {
  return {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : distance,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: REVEAL_EASE,
      },
    },
  };
}

export function getScrollRevealProps(
  reduceMotion: boolean,
  options: ScrollRevealOptions = {}
) {
  return {
    "data-scroll-reveal": "",
    initial: reduceMotion ? false : ("hidden" as const),
    whileInView: "visible" as const,
    viewport: scrollRevealViewport,
    variants: createScrollRevealVariants(reduceMotion, options),
  };
}
