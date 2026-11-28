
"use client";

import Link from "next/link";
import { FormEvent, useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import BorderGlow from "@/components/BorderGlow";
import {
  createScrollRevealVariants,
  scrollRevealViewport,
} from "@/lib/scroll-reveal";
import {
  Mail,
  Send,
  ArrowUpRight,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type { ContactFormData } from "@/lib/contact";
import { FORMSPREE_ENDPOINT, submitToFormspree } from "@/lib/formspree";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.021C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.062 2.062 0 012.063-2.063 2.062 2.062 0 012.063 2.065 2.062 2.062 0 01-2.063 2.063zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.97.24 2.427.403a4.92 4.92 0 011.675.96 4.92 4.92 0 01.96 1.675c.163.457.349 1.257.403 2.427.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.24 1.97-.403 2.427a4.92 4.92 0 01-.96 1.675 4.92 4.92 0 01-1.675.96c-.457.163-1.257.349-2.427.403-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.97-.24-2.427-.403a4.92 4.92 0 01-1.675-.96 4.92 4.92 0 01-.96-1.675c-.163-.457-.349-1.257-.403-2.427C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.054-1.17.24-1.97.403-2.427a4.92 4.92 0 01.96-1.675 4.92 4.92 0 011.675-.96c.457-.163 1.257-.349 2.427-.403C8.416 2.175 8.796 2.163 12 2.163zm0 1.622c-3.15 0-3.516.012-4.746.068-1.008.046-1.555.215-1.918.357a3.27 3.27 0 00-1.197.78 3.27 3.27 0 00-.78 1.197c-.142.363-.311.91-.357 1.918-.056 1.23-.068 1.596-.068 4.746s.012 3.516.068 4.746c.046 1.008.215 1.555.357 1.918a3.27 3.27 0 00.78 1.197 3.27 3.27 0 001.197.78c.363.142.91.311 1.918.357 1.23.056 1.596.068 4.746.068s3.516-.012 4.746-.068c1.008-.046 1.555-.215 1.918-.357a3.27 3.27 0 001.197-.78 3.27 3.27 0 00.78-1.197c.142-.363.311-.91.357-1.918.056-1.23.068-1.596.068-4.746s-.012-3.516-.068-4.746c-.046-1.008-.215-1.555-.357-1.918a3.27 3.27 0 00-.78-1.197 3.27 3.27 0 00-1.197-.78c-.363-.142-.91-.311-1.918-.357-1.23-.056-1.596-.068-4.746-.068zM12 7.378a4.622 4.622 0 100 9.244 4.622 4.622 0 000-9.244zm0 1.622a3 3 0 110 6 3 3 0 010-6zm5.804-3.712a1.08 1.08 0 100 2.16 1.08 1.08 0 000-2.16z" />
    </svg>
  );
}

type ContactLink = {
  label: string;
  href: string;
  value: string;
  icon: React.ReactNode;
};

type ContactProps = {
  title?: string;
  subtitle?: string;
  email?: string;
  github?: string;
  linkedin?: string;
  instagram?: string;
  formspreeUrl?: string;
};

type FormStatus = "idle" | "loading" | "success" | "error";

type FieldErrors = Partial<Record<keyof ContactFormData, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatSocialValue(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function buildLinks({
  email,
  github,
  linkedin,
  instagram,
}: {
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
}): ContactLink[] {
  return [
    {
      label: "Email",
      href: `mailto:${email}`,
      value: email,
      icon: <Mail className="h-5 w-5" strokeWidth={1.6} />,
    },
    {
      label: "GitHub",
      href: github,
      value: formatSocialValue(github),
      icon: <GitHubIcon className="h-5 w-5" />,
    },
    {
      label: "LinkedIn",
      href: linkedin,
      value: formatSocialValue(linkedin),
      icon: <LinkedInIcon className="h-5 w-5" />,
    },
    {
      label: "Instagram",
      href: instagram,
      value: formatSocialValue(instagram),
      icon: <InstagramIcon className="h-5 w-5" />,
    },
  ];
}

const socialLinkClass =
  "group flex w-full items-center gap-4 rounded-xl p-3.5 text-left transition-colors duration-200 hover:bg-white/[0.035] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400";

const socialIconClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.045] text-zinc-300 transition-colors duration-200 group-hover:border-white/[0.14] group-hover:bg-white/[0.08] group-hover:text-white";

const inputBase =
  "w-full rounded-xl border bg-white/[0.035] px-4 py-3 text-sm text-white outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-zinc-600 hover:border-white/[0.18] hover:bg-white/[0.045] focus:border-sky-400/60 focus:bg-white/[0.05] focus:shadow-[0_0_0_3px_rgba(56,189,248,0.08)] disabled:cursor-not-allowed disabled:opacity-50";

function validateClient(data: ContactFormData): FieldErrors {
  const errors: FieldErrors = {};

  if (data.website?.trim()) return errors;

  if (!data.name.trim()) errors.name = "Name is required.";

  if (!data.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Please enter a valid email.";
  }

  if (!data.message.trim()) errors.message = "Message is required.";

  return errors;
}

const borderGlowProps = {
  edgeSensitivity: 30,
  glowColor: "280 100 75",
  backgroundColor: "#0b0b0b",
  borderRadius: 16,
  glowRadius: 40,
  glowIntensity: 0.8,
  coneSpread: 25,
  animated: true,
  colors: ["#a1a1aa", "#71717a", "#38bdf8"],
  fillOpacity: 0,
};

export default function Contact({
  title = "Contact",
  subtitle = "Let's build something great. Reach out anytime.",
  email = "hirogest23@gmail.com",
  github = "https://github.com/FawwazCode",
  linkedin = "https://www.linkedin.com/in/fawwaz-hirogest-putra-andaya/",
  instagram = "https://www.instagram.com/fwzzz_x23",
  formspreeUrl = FORMSPREE_ENDPOINT,
}: ContactProps) {
  const reduceMotion = usePrefersReducedMotion();
  const links = buildLinks({ email, github, linkedin, instagram });

  const formRef = useRef<HTMLFormElement>(null);
  const isSubmittingRef = useRef(false);

  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (isSubmittingRef.current) return;

      const formData = new FormData(event.currentTarget);

      const payload: ContactFormData = {
        name: String(formData.get("name") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        message: String(formData.get("message") ?? "").trim(),
        website: String(formData.get("_gotcha") ?? "").trim(),
      };

      const clientErrors = validateClient(payload);

      if (Object.keys(clientErrors).length > 0) {
        setFieldErrors(clientErrors);
        setStatus("error");
        setFeedback("Please fix the highlighted fields.");
        return;
      }

      setFieldErrors({});
      isSubmittingRef.current = true;
      setStatus("loading");
      setFeedback("");

      if (payload.website) {
        setStatus("error");
        setFeedback("Something went wrong. Please try again.");
        isSubmittingRef.current = false;
        return;
      }

      try {
        const result = await submitToFormspree(
          {
            name: payload.name,
            email: payload.email,
            message: payload.message,
            gotcha: payload.website,
          },
          formspreeUrl
        );

        if (!result.ok) {
          setStatus("error");
          setFeedback(result.message);
          return;
        }

        setStatus("success");
        setFeedback("Message sent successfully. I'll get back to you soon!");
        formRef.current?.reset();
      } catch {
        setStatus("error");
        setFeedback(
          "Network error. Please check your connection and try again."
        );
      } finally {
        isSubmittingRef.current = false;
      }
    },
    [formspreeUrl]
  );

  const isLoading = status === "loading";

  const inputError = (field: keyof ContactFormData) =>
    fieldErrors[field]
      ? "border-red-500/70 focus:border-red-400 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]"
      : "border-white/[0.1]";

  const sectionVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.06,
        delayChildren: reduceMotion ? 0 : 0.03,
      },
    },
  };

  const itemVariants = createScrollRevealVariants(reduceMotion);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full overflow-hidden border-t border-white/[0.07] bg-[#050505] text-white"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.045)_0%,transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(161,161,170,0.045)_0%,transparent_70%)] blur-3xl" />
      <div className="hero-noise pointer-events-none absolute inset-0 opacity-30" />

      <div
        className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-10 sm:py-24 lg:py-28"
        style={{ paddingBottom: "max(5rem, env(safe-area-inset-bottom))" }}
      >
        <motion.div
          data-scroll-reveal=""
          variants={sectionVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={scrollRevealViewport}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16"
        >
          {/* Left Column */}
          <motion.div data-scroll-reveal="" variants={itemVariants}>
            <div className="max-w-lg">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.035] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-400 sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                Get in touch
              </span>

              <h2
                id="contact-heading"
                className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-[46px]"
              >
                {title}
              </h2>

              <p className="mt-4 max-w-md text-pretty text-sm leading-7 text-zinc-500 sm:text-base">
                {subtitle}
              </p>
            </div>

            {/* Social Links */}
            <nav
              className="mt-9 flex flex-col gap-3"
              aria-label="Social links"
            >
              {links.map((link, index) => (
                <BorderGlow
                  key={link.label}
                  {...borderGlowProps}
                  className="w-full"
                >
                  <Link
                    href={link.href}
                    target={
                      link.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className={socialLinkClass}
                  >
                    <span className={socialIconClass}>{link.icon}</span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                        {link.label}
                      </span>

                      <span className="mt-1 block truncate text-sm font-medium text-zinc-300 transition-colors group-hover:text-white">
                        {link.value}
                      </span>
                    </span>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-400" />
                  </Link>
                </BorderGlow>
              ))}
            </nav>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div data-scroll-reveal="" variants={itemVariants}>
            <BorderGlow
              {...borderGlowProps}
              className="w-full"
            >
              <div className="w-full p-5 sm:p-7 lg:p-8">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                    Send a message
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-zinc-500">
                    Fill out the form below and your message will be delivered
                    directly to my inbox.
                  </p>
                </div>

                {/* Form Feedback */}
                <AnimatePresence mode="wait">
                  {(status === "success" || status === "error") &&
                    feedback && (
                      <motion.div
                        key={status}
                        initial={
                          reduceMotion
                            ? false
                            : { opacity: 0, y: -8, height: 0 }
                        }
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -8, height: 0 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`mt-6 flex items-start gap-3 overflow-hidden rounded-xl border px-4 py-3.5 ${
                          status === "success"
                            ? "border-emerald-500/20 bg-emerald-500/[0.07] text-emerald-300"
                            : "border-red-500/20 bg-red-500/[0.07] text-red-300"
                        }`}
                        role="alert"
                      >
                        {status === "success" ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                        )}

                        <p className="text-sm leading-6">{feedback}</p>
                      </motion.div>
                    )}
                </AnimatePresence>

                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  aria-busy={isLoading}
                  noValidate
                  className="mt-7 space-y-5"
                >
                  {/* Formspree Honeypot */}
                  <input
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
                    aria-hidden
                  />

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-medium text-zinc-300"
                      >
                        Name <span className="text-red-400">*</span>
                      </label>

                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        disabled={isLoading}
                        placeholder="Your name"
                        aria-invalid={!!fieldErrors.name}
                        aria-describedby={
                          fieldErrors.name
                            ? "contact-name-error"
                            : undefined
                        }
                        className={`${inputBase} ${inputError("name")}`}
                      />

                      {fieldErrors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-2 text-xs text-red-400"
                        >
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-medium text-zinc-300"
                      >
                        Email <span className="text-red-400">*</span>
                      </label>

                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        disabled={isLoading}
                        placeholder="you@email.com"
                        aria-invalid={!!fieldErrors.email}
                        aria-describedby={
                          fieldErrors.email
                            ? "contact-email-error"
                            : undefined
                        }
                        className={`${inputBase} ${inputError("email")}`}
                      />

                      {fieldErrors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-2 text-xs text-red-400"
                        >
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-medium text-zinc-300"
                    >
                      Message <span className="text-red-400">*</span>
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      disabled={isLoading}
                      placeholder="Tell me about your project..."
                      aria-invalid={!!fieldErrors.message}
                      aria-describedby={
                        fieldErrors.message
                          ? "contact-message-error"
                          : undefined
                      }
                      className={`${inputBase} ${inputError("message")} min-h-[140px] resize-y`}
                    />

                    {fieldErrors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-2 text-xs text-red-400"
                      >
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={
                      reduceMotion || isLoading ? undefined : { scale: 1.01 }
                    }
                    whileTap={
                      reduceMotion || isLoading ? undefined : { scale: 0.98 }
                    }
                    className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors duration-200 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0b]"
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                    ) : (
                      <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.7} />
                    )}

                    <span>
                      {isLoading ? "Sending..." : "Send Message"}
                    </span>
                  </motion.button>

                  <p className="text-center text-[11px] leading-5 text-zinc-600">
                    Your information will only be used to respond to your
                    message.
                  </p>
                </form>
              </div>
            </BorderGlow>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
