"use client";

import { motion } from "framer-motion";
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
      className="relative w-full border-t border-black/5"
    >
      <div className="mx-auto w-full max-w-5xl px-6 py-24 sm:px-10 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2
            id="experience-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl"
          >
            Experience
          </h2>
          <p className="mt-4 text-pretty text-sm leading-7 tracking-tight text-zinc-600 sm:text-base">
            Professional work across product development and freelance projects.
          </p>
        </motion.div>

        <ol className="relative mx-auto mt-12 max-w-4xl space-y-6 before:absolute before:bottom-8 before:left-[7px] before:top-8 before:w-px before:bg-zinc-200 sm:mt-14 sm:space-y-8">
          {experiences.map((experience, index) => (
            <motion.li
              key={experience.company}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.65,
                delay: reduceMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-8 sm:pl-10"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-7 h-4 w-4 rounded-full border-[3px] border-white bg-red-600 shadow-[0_0_0_1px_rgba(220,38,38,0.28)]"
              />
              <article className="rounded-xl border border-black/10 bg-white p-5 shadow-[0_18px_55px_-45px_rgba(0,0,0,0.22)] sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
                      {experience.company}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-700 sm:text-base">
                      {experience.position}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
                    <span className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-xs font-medium text-zinc-700">
                      {experience.employmentType}
                    </span>
                    <span className="rounded-full border border-red-600/15 bg-red-600/[0.06] px-3 py-1 text-xs font-medium text-red-700">
                      {experience.period}
                    </span>
                  </div>
                </div>

                {experience.project && (
                  <div className="mt-6 rounded-xl border border-black/5 bg-zinc-50/80 p-4 sm:p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                      Project
                    </p>
                    <h4 className="mt-2 text-base font-semibold text-zinc-900">
                      {experience.project.name}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-zinc-600">
                      {experience.project.description}
                    </p>
                    {experience.project.authentication && (
                      <p className="mt-3 border-t border-black/5 pt-3 text-sm leading-6 text-zinc-600">
                        <span className="font-medium text-zinc-800">
                          Authentication:{" "}
                        </span>
                        {experience.project.authentication}
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-zinc-900">
                    Responsibilities & contributions
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {experience.responsibilities.map((responsibility) => (
                      <li
                        key={responsibility}
                        className="flex gap-3 text-sm leading-6 text-zinc-600"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-red-600"
                        />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {experience.technologies && (
                  <div className="mt-6 border-t border-black/5 pt-5">
                    <h4 className="text-sm font-semibold text-zinc-900">
                      Technologies
                    </h4>
                    <ul
                      aria-label={`${experience.company} technologies`}
                      className="mt-3 flex flex-wrap gap-2"
                    >
                      {experience.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-xs font-medium tracking-tight text-zinc-700"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
