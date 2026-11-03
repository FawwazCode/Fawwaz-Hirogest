"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

type CertificateItem = {
  title: string;
  description: string;
  imageSrc: string;
};

const certificates: CertificateItem[] = [
  {
    title: "Sertifikat PKL PT Telkom Indonesia",
    description:
      "Diberikan atas penyelesaian Praktik Kerja Lapangan (PKL), mencakup penerapan keterampilan teknis secara langsung dan pemahaman alur kerja profesional di PT Telkom Indonesia.",
    imageSrc: "certificate/Sertif-PKLTelkom.jpeg",
  },
  {
    title: "Sertifikat Kompetensi Pemrogram Junior (Junior Coder)",
    description:
      "Sertifikasi kelulusan uji kompetensi dasar dalam menulis, menganalisis kode, dan merancang solusi perangkat lunak yang sesuai dengan standar industri.",
    imageSrc: "certificate/Sertif-Kompetensi.jpeg",
  },
];

export default function Certificate() {
  const reduceMotion = usePrefersReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const isOpen = selectedIndex !== null;
  const selectedCertificate =
    selectedIndex === null ? null : certificates[selectedIndex];

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
        return;
      }

      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + certificates.length) % certificates.length
        );
        return;
      }

      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % certificates.length
        );
        return;
      }

      if (event.key !== "Tab") return;
      const buttons = Array.from(
        modalRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []
      );
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (!first || !last) return;

      if (!modalRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = bodyOverflow;
      previousFocus?.focus();
    };
  }, [isOpen]);

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current - 1 + certificates.length) % certificates.length
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % certificates.length
    );
  };

  return (
    <section
      id="certificate"
      aria-labelledby="certificate-heading"
      className="relative w-full border-t border-black/5"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 sm:py-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduceMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2
            id="certificate-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl"
          >
            Certificates
          </h2>
          <p className="mt-4 text-pretty text-sm leading-7 text-zinc-600 sm:text-base">
            A curated selection of certificates—focused on clean UI, performance, and thoughtful details.
          </p>
        </motion.div>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6">
          {certificates.map((certificate, index) => (
            <motion.article
              key={certificate.title}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${certificate.title} full size`}
                className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-zinc-100 bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600"
              >
                <Image
                  src={`/${certificate.imageSrc}`}
                  alt={certificate.title}
                  fill
                  className="object-contain p-3 transition-transform duration-200 group-hover:scale-[1.015] motion-reduce:transition-none"
                  sizes="(max-width: 639px) 100vw, 50vw"
                />
                <span className="absolute bottom-3 right-3 rounded-md bg-white/95 px-3 py-1.5 text-xs font-medium text-zinc-800 shadow-sm">
                  View certificate
                </span>
              </button>
              <div className="p-5 sm:p-6">
                <h3 className="text-pretty text-base font-semibold leading-6 text-zinc-950">
                  {certificate.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-6 text-zinc-600">
                  {certificate.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-dialog-title"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelectedIndex(null);
            }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-zinc-950/90 p-3 backdrop-blur-sm sm:p-6"
          >
            <div className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-zinc-900 shadow-2xl">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-5">
                <h2
                  id="certificate-dialog-title"
                  className="min-w-0 text-sm font-medium text-white sm:text-base"
                >
                  {selectedCertificate.title}
                </h2>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>

              <div className="relative h-[min(70dvh,720px)] flex-none bg-black/20">
                <Image
                  src={`/${selectedCertificate.imageSrc}`}
                  alt={selectedCertificate.title}
                  fill
                  className="object-contain p-3 sm:p-6"
                  sizes="(max-width: 1024px) 100vw, 80vw"
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 sm:px-5">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous certificate"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                  <span className="hidden sm:inline">Previous</span>
                </button>
                <span className="text-xs text-zinc-400">
                  {(selectedIndex ?? 0) + 1} / {certificates.length}
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next certificate"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
