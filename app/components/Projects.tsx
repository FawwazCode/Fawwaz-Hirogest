"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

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
      className="relative w-full border-t border-black/5"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 sm:py-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2
            id="projects-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl"
          >
            Projects
          </h2>
          <p className="mt-4 text-pretty text-sm leading-7 text-zinc-600 sm:text-base">
            A selection of applications and web experiences I have worked on.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : (index % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-[0_16px_40px_-28px_rgba(0,0,0,0.3)]"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-zinc-100 bg-zinc-50">
                <Image
                  src={`/${project.imageSrc}`}
                  alt={`${project.title} preview`}
                  fill
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.015] motion-reduce:transition-none"
                  sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-pretty text-lg font-semibold tracking-tight text-zinc-950">
                  {project.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-6 text-zinc-600">
                  {project.description}
                </p>

                <ul
                  aria-label={`${project.title} technologies`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.tech.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>

                {(project.liveHref && project.liveHref !== "#") ||
                project.githubHref ? (
                  <div className="mt-auto flex flex-wrap gap-4 border-t border-zinc-100 pt-4">
                    {project.liveHref && project.liveHref !== "#" && (
                      <Link
                        href={project.liveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-zinc-900 transition-colors hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
                      >
                        Live demo
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    )}
                    {project.githubHref && (
                      <Link
                        href={project.githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-zinc-700 transition-colors hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
                      >
                        GitHub
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                ) : (
                  <p className="mt-auto border-t border-zinc-100 pt-4 text-xs text-zinc-500">
                    Demo unavailable
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
