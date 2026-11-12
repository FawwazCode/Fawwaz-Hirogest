
"use client";

import { motion } from "framer-motion";
import BorderGlow from "@/components/BorderGlow";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

type ExperienceItem = {
  company: string;
  position: string;
  employmentType: string;
  period: string;
  project?: {
    name: string;
    description: string;
    authentication?: string;
  };
  responsibilities: string[];
  technologies?: string[];
};

const experiences: ExperienceItem[] = [
  {
    company: "Xinren Dev",
    position: "Founder & Freelance Web Developer",
    employmentType: "Self-employed",
    period: "Mei 2026 - Present",
    responsibilities: [
      "Building and managing a freelance web development service.",
      "Developing landing pages, company profiles, and e-commerce websites.",
      "Translating client requirements into technical solutions and managing project planning and communication.",
      "Handling frontend development, backend integration when required, and deployment.",
    ],
  },
  {
    company: "PT Telkom Indonesia",
    position: "Frontend & Backend Web Developer Intern",
    employmentType: "Internship",
    period: "September 2025 - Februari 2026",
    project: {
      name: "MyTens Support MVP",
      description:
        "An internal IT Helpdesk / ERP system used by more than 30 internal users.",
      authentication:
        "Authentication involved Microsoft login (MSAL), Authenticator-based 2FA, and NIK-based SSO.",
    },
    responsibilities: [
      "Developed and improved frontend interfaces, and contributed to backend implementation and API integration.",
      "Worked on ticket management, authentication, dashboards, and SLA monitoring features.",
      "Participated in technical discussions and development processes.",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Postman",
      "MongoDB",
    ],
  },
];

export default function Experience() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative w-full overflow-hidden border-t border-white/[0.07] bg-[#050505] text-white"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 sm:py-24 lg:py-28">

        {/* Section Header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mb-14 max-w-2xl text-center sm:mb-16"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.035] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400 sm:text-[11px]">
              Career Journey
            </span>
          </div>

          <h2
            id="experience-heading"
            className="text-balance text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-[42px]"
          >
            Experience
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-pretty text-sm leading-7 text-zinc-500 sm:text-[15px]">
            My professional journey through software development, technical
            collaboration, and building digital products.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <ol className="relative mx-auto max-w-4xl space-y-7 before:absolute before:bottom-10 before:left-[7px] before:top-8 before:w-px before:bg-gradient-to-b before:from-red-500/50 before:via-white/10 before:to-transparent sm:space-y-9">

          {experiences.map((experience, index) => (
            <motion.li
              key={experience.company}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.65,
                delay: reduceMotion ? 0 : index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-8 sm:pl-10"
            >
              {/* Timeline Marker */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-7 z-10 flex h-4 w-4 items-center justify-center rounded-full border-[3px] border-[#050505] bg-red-500 shadow-[0_0_0_1px_rgba(239,68,68,0.5)]"
              />

              {/* BorderGlow Experience Card */}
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
                className="w-full"
              >
                <div className="w-full p-5 sm:p-7 lg:p-8">

                  {/* Company & Employment Information */}
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">

                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {experience.company}
                      </h3>

                      <p className="mt-2 text-sm font-medium leading-6 text-zinc-300 sm:text-base">
                        {experience.position}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2 sm:max-w-[240px] sm:justify-end">
                      <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-zinc-400">
                        {experience.employmentType}
                      </span>

                      <span className="rounded-full border border-red-500/20 bg-red-500/[0.07] px-3 py-1.5 text-[11px] font-medium text-red-300">
                        {experience.period}
                      </span>
                    </div>
                  </div>

                  {/* Project Information */}
                  {experience.project && (
                    <div className="mt-7 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 sm:p-5">

                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                          Featured Project
                        </p>
                      </div>

                      <h4 className="mt-3 text-base font-semibold tracking-tight text-white sm:text-lg">
                        {experience.project.name}
                      </h4>

                      <p className="mt-2 text-sm leading-7 text-zinc-400">
                        {experience.project.description}
                      </p>

                      {experience.project.authentication && (
                        <div className="mt-4 border-t border-white/[0.07] pt-4">
                          <p className="text-xs font-medium text-zinc-300">
                            Authentication
                          </p>
                          <p className="mt-1.5 text-sm leading-6 text-zinc-500">
                            {experience.project.authentication}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Responsibilities */}
                  <div className="mt-7">
                    <h4 className="text-sm font-semibold text-zinc-200">
                      Responsibilities & Contributions
                    </h4>

                    <ul className="mt-4 space-y-3">
                      {experience.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex gap-3 text-sm leading-7 text-zinc-400"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-red-400/80"
                          />
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  {experience.technologies && (
                    <div className="mt-7 border-t border-white/[0.07] pt-6">
                      <h4 className="text-sm font-semibold text-zinc-200">
                        Technologies & Tools
                      </h4>

                      <ul
                        aria-label={`${experience.company} technologies`}
                        className="mt-4 flex flex-wrap gap-2"
                      >
                        {experience.technologies.map((technology) => (
                          <li
                            key={technology}
                            className="rounded-lg border border-white/[0.09] bg-white/[0.035] px-3 py-1.5 text-xs font-medium tracking-tight text-zinc-400 transition-colors duration-200 hover:border-white/[0.18] hover:bg-white/[0.07] hover:text-zinc-200"
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                </div>
              </BorderGlow>
            </motion.li>
          ))}
        </ol>

        {/* Bottom Caption */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            delay: reduceMotion ? 0 : 0.15,
          }}
          className="mt-12 text-center text-[11px] tracking-wide text-zinc-600 sm:text-xs"
        >
          Growing through experience, one project at a time.
        </motion.p>

      </div>
    </section>
  );
}
