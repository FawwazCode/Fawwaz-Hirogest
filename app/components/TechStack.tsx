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

function Mark({ children }: { children: React.ReactNode }) {
  return <span className="text-zinc-500">{children}</span>;
}

export default function TechStack() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section
      id="techstack"
      aria-labelledby="techstack-heading"
      className="relative w-full overflow-hidden border-t border-black/5 py-20 sm:py-24"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.25,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mx-auto mb-9 max-w-3xl px-6 text-center sm:mb-11"
      >
      <h2
        id="techstack-heading"
        className="text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl"
      >
          Tech <Mark>Stack</Mark>
        </h2>

        <p className="mt-4 text-pretty text-sm leading-7 tracking-tight text-zinc-600 sm:text-base">
          Tools I use to build fast, clean, and maintainable products.
        </p>
      </motion.div>

      <LogoLoop
        logos={techLogos}
        speed={36}
        direction="left"
        logoHeight="clamp(1.75rem, 3.5vw, 2.5rem)"
        labels="hover"
        layout="wave"
        gap="clamp(1.5rem, 4vw, 3rem)"
        color="#71717a"
        pauseOnHover
        scaleOnHover={false}
        intro={false}
        ariaLabel="Technology stack"
      />
    </section>
  );
}
