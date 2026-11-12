
"use client";

import LogoLoop from "../../components/LogoLoop";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import {
  SiBootstrap,
  SiCss,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiLucide,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiUbuntu,
  SiVercel,
} from "react-icons/si";
import type { IconType } from "react-icons";
import TechText from "@/components/TechText";

type TechCategory = "Frontend" | "Backend" | "Data" | "Tools";

type TechStackItem = {
  name: string;
  icon: IconType;
  url: string;
  brandColor: string;
  category: TechCategory;
};

export const techStackConfig: TechStackItem[] = [
  // Frontend
  {
    name: "React",
    icon: SiReact,
    url: "https://react.dev",
    brandColor: "#61DAFB",
    category: "Frontend",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    url: "https://nextjs.org",
    brandColor: "#000000",
    category: "Frontend",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    url: "https://www.typescriptlang.org",
    brandColor: "#3178C6",
    category: "Frontend",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    url: "https://tailwindcss.com",
    brandColor: "#06B6D4",
    category: "Frontend",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    brandColor: "#F7DF1E",
    category: "Frontend",
  },
  {
    name: "HTML5",
    icon: SiHtml5,
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    brandColor: "#E34F26",
    category: "Frontend",
  },
  {
    name: "CSS3",
    icon: SiCss,
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    brandColor: "#1572B6",
    category: "Frontend",
  },
  {
    name: "Lucide React",
    icon: SiLucide,
    url: "https://lucide.dev",
    brandColor: "#3e9392",
    category: "Frontend",
  },
  {
    name: "Bootstrap",
    icon: SiBootstrap,
    url: "https://getbootstrap.com",
    brandColor: "#7952B3",
    category: "Frontend",
  },

  // Backend
  {
    name: "Node.js",
    icon: SiNodedotjs,
    url: "https://nodejs.org",
    brandColor: "#339933",
    category: "Backend",
  },
  {
    name: "PHP",
    icon: SiPhp,
    url: "https://www.php.net",
    brandColor: "#777BB4",
    category: "Backend",
  },
  {
    name: "Laravel",
    icon: SiLaravel,
    url: "https://laravel.com",
    brandColor: "#FF2D20",
    category: "Backend",
  },
  {
    name: "Supabase",
    icon: SiSupabase,
    url: "https://supabase.com",
    brandColor: "#3ECF8E",
    category: "Backend",
  },

  // Database & ORM
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    url: "https://www.postgresql.org",
    brandColor: "#4169E1",
    category: "Data",
  },
  {
    name: "MySQL",
    icon: SiMysql,
    url: "https://www.mysql.com",
    brandColor: "#4479A1",
    category: "Data",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    url: "https://www.mongodb.com",
    brandColor: "#47A248",
    category: "Data",
  },
  {
    name: "Prisma",
    icon: SiPrisma,
    url: "https://www.prisma.io",
    brandColor: "#2D3748",
    category: "Data",
  },

  // Tools
  {
    name: "Figma",
    icon: SiFigma,
    url: "https://figma.com",
    brandColor: "#F05032",
    category: "Tools",
  },
  {
    name: "Git",
    icon: SiGit,
    url: "https://git-scm.com",
    brandColor: "#F05032",
    category: "Tools",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    url: "https://github.com",
    brandColor: "#181717",
    category: "Tools",
  },
  {
    name: "Postman",
    icon: SiPostman,
    url: "https://postman.com",
    brandColor: "#FF6C37",
    category: "Tools",
  },
  {
    name: "Ubuntu",
    icon: SiUbuntu,
    url: "https://ubuntu.com",
    brandColor: "#E95420",
    category: "Tools",
  },
  {
    name: "Vercel",
    icon: SiVercel,
    url: "https://vercel.com",
    brandColor: "#000000",
    category: "Tools",
  },
];

const techLogos = techStackConfig.map(
  ({ name, icon: Icon, url, brandColor }) => ({
    node: <Icon aria-hidden="true" focusable="false" />,
    title: name,
    ariaLabel: name,
    href: url,
    hoverColor: brandColor,
  })
);

export default function TechStack() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section
      id="techstack"
      aria-labelledby="techstack-heading"
      className="relative w-full overflow-hidden border-t border-zinc-200 bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* Section Header */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: true,
          amount: 0.3,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mx-auto mb-12 max-w-7xl px-6 sm:mb-16"
      >
        <div className="mx-auto max-w-2xl text-center">
          {/* Eyebrow */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500 sm:text-[11px]">
              Technologies & Tools
            </span>
          </div>

          {/* Heading */}
          <h2
            id="techstack-heading"
            className="text-balance text-3xl font-semibold tracking-[-0.04em] text-zinc-950 sm:text-4xl lg:text-[42px]"
          >
            <TechText />
          </h2>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-lg text-pretty text-sm leading-7 text-zinc-600 sm:text-[15px]">
            The technologies and tools I use to design, develop, and build
            reliable web applications.
          </p>
        </div>
      </motion.div>

      {/* Technology Logo Slider */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.7,
          delay: reduceMotion ? 0 : 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative mx-auto w-full"
      >
        {/* Top Divider */}
        <div className="mx-auto mb-8 h-px w-full max-w-7xl bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />

        {/* Logo Loop Container */}
        <div className="relative py-5">
          {/* Left & Right Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24 lg:w-40" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24 lg:w-40" />

          <LogoLoop
            logos={techLogos}
            speed={36}
            direction="left"
            logoHeight="35px"
            labels="hover"
            layout="line"
            focus={1}
            gap="32px"
            color="#71717a"
            pauseOnHover
            scaleOnHover={true}
            intro={false}
            ariaLabel="Technology stack"
          />
        </div>

        {/* Bottom Divider */}
        <div className="mx-auto mt-8 h-px w-full max-w-7xl bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />
      </motion.div>

      {/* Supporting Caption */}
      <motion.p
        initial={reduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
          delay: reduceMotion ? 0 : 0.2,
        }}
        className="mt-8 px-6 text-center text-[11px] tracking-wide text-zinc-500 sm:text-xs"
      >
        Always learning. Always building.
      </motion.p>
    </section>
  );
}
