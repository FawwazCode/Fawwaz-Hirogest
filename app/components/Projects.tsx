"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  // Github,
  ExternalLink,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import BorderGlow from "@/components/BorderGlow";

type Project = {
  title: string;
  description: string;
  tech: string[];
  imageSrc: string;
  liveHref?: string;
  githubHref?: string;
};

const projects: Project[] = [
  {
    title: "System Ticketing Management",
    description:
      "Develop a ticket management system to assist the helpdesk team in monitoring and resolve tickets efficiently",
    tech: ["Next.js", "Node.js", "Tailwind CSS", "MongoDB"],
    imageSrc: "projects/interactive-kanban-dashboard.png",
    liveHref: "#",
  },
  {
    title: "Style E-commerce",
    description:
      "Build a modern e-commerce platform for managing products, orders, and customer purchases with ease",
    tech: ["Next.js", "Tailwind CSS", "shadcn/ui", "Lucide React", "PostgreSQL"],
    imageSrc: "projects/stylegw.png",
    liveHref: "https://style-gw.vercel.app/",
  },
  {
    title: "Nexora E-commerce",
    description:
      "Build a modern e-commerce platform for managing products, orders, and customer purchases with ease",
    tech: ["Next.js", "Tailwind CSS", "shadcn/ui", "Lucide React", "PostgreSQL"],
    imageSrc: "projects/Nexora.png",
    liveHref: "https://nexora-fawwazcodes-projects.vercel.app/",
  },
  {
    title: "Freelance Dashboard",
    description:
      "A modern freelance management dashboard built with Next.js and Tailwind CSS, designed to manage projects, clients, tasks, invoices, and analytics in one clean and responsive platform.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    imageSrc: "projects/freelance-dashboard.png",
    liveHref: "https://fawwaz-code-freelance-dashboard.vercel.app/",
  },
  {
    title: "Xinren Dev (Toko Pribadi)",
    description:
      "A personal online store built with Next.js and Tailwind CSS, featuring a clean and responsive design for managing products, orders, and customer purchases efficiently.",
    tech: ["Next.js", "Tailwind CSS", "shadcn/ui", "Lucide React"],
    imageSrc: "projects/xinrendev.png",
    liveHref: "https://xinren-dev.vercel.app/",
  },
  {
    title: "System Canteen School Management",
    description:
      "A system for managing school canteen operations, including inventory, orders, and customer management.",
    tech: ["Laravel", "Bootstrap", "MySQL"],
    imageSrc: "projects/canteen.png",
    liveHref: "https://fintech-school-dusky.vercel.app/login",
  },
  {
    title: "AMS Maju Jaya",
    description:
      "Modern service landing page designed to showcase AMS Maju Jaya's design services with a clean, approachable, and user-friendly interface.",
    tech: ["Next.js", "Tailwind CSS", "shadcn/ui", "Lucide React"],
    imageSrc: "projects/ams.png",
    liveHref: "https://ams-maju-jaya.vercel.app/",
  },
  {
    title: "Landing Page Cafe",
    description:
      "A modern cafe landing page featuring elegant UI, smooth animations, responsive design, and an engaging user experience for showcasing menu and brand identity.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    imageSrc: "projects/landing-page-cafe.png",
    liveHref: "https://contoh-landing-page-cafe.vercel.app/",
  },
];

export default function Projects() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full border-t border-white/[0.08] bg-black text-white"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">

        {/* Section Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
            <span className="h-px w-6 bg-zinc-600" />
            My Work
            <span className="h-px w-6 bg-zinc-600" />
          </span>

          <h2
            id="projects-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Selected Projects
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-7 text-zinc-400 sm:text-base">
            A collection of applications and digital experiences,
            built with attention to detail, functionality, and user experience.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">

          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: reduceMotion ? 0 : 0.55,
                delay: reduceMotion ? 0 : (index % 3) * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative h-full"
            >
              <BorderGlow
                edgeSensitivity={30}
                glowColor="280 100 75"
                backgroundColor="#0b0b0b"
                borderRadius={16}
                glowRadius={40}
                glowIntensity={0.8}
                coneSpread={25}
                animated={true}
                colors={["#a1a1aa", "#71717a", "#38bdf8"]}
                fillOpacity={0}
                className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0b0b] transition-colors duration-300 hover:border-white/[0.16]"
              >

                
                {/* Image Preview */}
<div className="relative overflow-hidden rounded-t-2xl border-b border-white/[0.07] bg-[#101010] p-2">
  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0A0A0A]">
    <Image
      src={`/${project.imageSrc}`}
      alt={`${project.title} preview`}
      fill
      priority={index < 3}
      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
      className="rounded-xl object-contain object-center"
    />

    {/* Image Overlay */}
    <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-black/10 via-transparent to-transparent" />

    {/* Project Number */}
    <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/[0.12] bg-black/65 px-3 py-1.5 backdrop-blur-md">
      <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
      <span className="text-[10px] font-medium tracking-[0.12em] text-white/90">
        PROJECT {String(index + 1).padStart(2, "0")}
      </span>
    </div>

    {/* Preview Indicator */}
    {project.liveHref && project.liveHref !== "#" && (
      <div className="absolute bottom-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-black/65 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
        <ArrowUpRight size={15} strokeWidth={1.8} />
      </div>
    )}
  </div>
</div>


                {/* Card Content */}
                <div className="relative flex flex-1 flex-col p-5 sm:p-6">

                  {/* Project Title */}
                  <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-zinc-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2.5 line-clamp-3 min-h-[4.5rem] text-[13px] leading-[1.75] text-zinc-400">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-5">
                    <span className="mb-2.5 block text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                      Technologies
                    </span>

                    <ul
                      aria-label={`${project.title} technologies`}
                      className="flex flex-wrap gap-1.5"
                    >
                      {project.tech.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-md border border-white/[0.08] bg-white/[0.035] px-2.5 py-1.5 text-[10px] font-medium tracking-wide text-zinc-300 transition-colors duration-200 group-hover:border-white/[0.12] group-hover:bg-white/[0.055]"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4 mt-6">

                    <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-600">
                      Project Details
                    </span>

                    <div className="flex items-center gap-4">

                      {/* {project.githubHref && (
                        <Link
                          href={project.githubHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                          className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        >
                          <Github size={14} strokeWidth={1.8} />
                          GitHub
                        </Link>
                      )} */}

                      {project.liveHref && project.liveHref !== "#" ? (
                        <Link
                          href={project.liveHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} live demo`}
                          className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-white transition-colors duration-200 hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        >
                          Live Demo
                          <ExternalLink
                            size={13}
                            strokeWidth={1.8}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </Link>
                      ) : (
                        <span className="text-xs font-medium text-zinc-600">
                          Coming Soon
                        </span>
                      )}

                    </div>
                  </div>

                </div>
              </BorderGlow>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}
