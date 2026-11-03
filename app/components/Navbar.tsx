"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#techstack", label: "Tech Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#certificate", label: "Certificate" },
  { href: "#contact", label: "Contact" },
] as const;

type NavLinkProps = {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
  className?: string;
};

function NavLink({
  href,
  label,
  active,
  onClick,
  className = "",
}: NavLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={active ? "location" : undefined}
      className={`group relative rounded-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-4 ${
        active ? "text-zinc-950" : "text-zinc-600"
      } ${className}`}
    >
      {label}
      <span
        aria-hidden="true"
        className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-red-600 transition-transform duration-200 ${
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
    </a>
  );
}

function HamburgerButton({
  isOpen,
  onClick,
  buttonRef,
  reduceMotion,
}: {
  isOpen: boolean;
  onClick: () => void;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
  reduceMotion: boolean;
}) {
  const transition = {
    duration: reduceMotion ? 0 : 0.2,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls="mobile-nav-menu"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-zinc-900 transition-colors hover:bg-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 lg:hidden"
    >
      <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
      <span className="relative flex h-5 w-6 flex-col items-center justify-center">
        <motion.span
          animate={
            isOpen
              ? { rotate: 45, y: 0 }
              : { rotate: 0, y: -7 }
          }
          transition={transition}
          className="absolute block h-[2px] w-6 rounded-full bg-zinc-900"
        />
        <motion.span
          animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
          transition={transition}
          className="absolute block h-[2px] w-6 rounded-full bg-zinc-900"
        />
        <motion.span
          animate={
            isOpen
              ? { rotate: -45, y: 0 }
              : { rotate: 0, y: 7 }
          }
          transition={transition}
          className="absolute block h-[2px] w-6 rounded-full bg-zinc-900"
        />
      </span>
    </button>
  );
}

export default function Navbar() {
  const reduceMotion = usePrefersReducedMotion();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLElement>(null);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map(({ href }) =>
      document.querySelector<HTMLElement>(href)
    ).filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          )[0];

        if (current) setActiveSection(`#${current.target.id}`);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.25] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const scrollY = window.scrollY;
    const bodyStyle = document.body.style;
    const previousStyles = {
      overflow: bodyStyle.overflow,
      position: bodyStyle.position,
      top: bodyStyle.top,
      left: bodyStyle.left,
      right: bodyStyle.right,
      width: bodyStyle.width,
    };
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    bodyStyle.overflow = "hidden";
    bodyStyle.position = "fixed";
    bodyStyle.top = `-${scrollY}px`;
    bodyStyle.left = "0";
    bodyStyle.right = "0";
    bodyStyle.width = "100%";

    const focusableLinks = () =>
      Array.from(
        mobileMenuRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ??
          []
      );
    focusableLinks()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;
      const links = focusableLinks();
      const first = links[0];
      const last = links[links.length - 1];
      if (!first || !last) return;

      if (!mobileMenuRef.current?.contains(document.activeElement)) {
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

    const desktopQuery = window.matchMedia("(min-width: 64rem)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      Object.assign(bodyStyle, previousStyles);
      window.scrollTo(0, scrollY);
      window.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleBreakpointChange);
      previousFocus?.focus();
    };
  }, [isMenuOpen, closeMenu]);

  const menuTransition = {
    duration: reduceMotion ? 0 : 0.25,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <>
      <motion.header
        initial={false}
        className={`fixed left-0 top-0 z-[100] flex w-full max-w-[100vw] items-center justify-between gap-4 border-b border-black/5 bg-white/90 px-4 py-3 backdrop-blur-md sm:px-8 sm:py-4 ${
          isMenuOpen ? "z-[130]" : ""
        }`}
        style={{
          paddingTop: "max(0.75rem, env(safe-area-inset-top))",
          paddingLeft: "max(1rem, env(safe-area-inset-left))",
          paddingRight: "max(1rem, env(safe-area-inset-right))",
        }}
      >
        <a
          href="#top"
          className="min-w-0 text-left text-sm font-semibold tracking-tight text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
        >
          <span className="block truncate">Fawwaz Hirogest Putra Andaya</span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-end gap-5 text-sm font-medium lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={link.label}
              active={activeSection === link.href}
            />
          ))}
        </nav>

        <HamburgerButton
          isOpen={isMenuOpen}
          onClick={toggleMenu}
          buttonRef={menuButtonRef}
          reduceMotion={reduceMotion}
        />
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.button
              type="button"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={menuTransition}
              onClick={closeMenu}
              aria-label="Close menu"
              className="fixed inset-0 z-[110] touch-none bg-black/35 lg:hidden"
            />

            <motion.nav
              ref={mobileMenuRef}
              id="mobile-nav-menu"
              initial={reduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={menuTransition}
              aria-label="Mobile navigation"
              className="fixed right-0 top-0 z-[120] flex h-[100dvh] w-[min(85vw,340px)] flex-col overflow-y-auto overscroll-contain border-l border-black/5 bg-white shadow-2xl lg:hidden"
              style={{
                paddingTop: "max(5rem, calc(env(safe-area-inset-top) + 4rem))",
                paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
                paddingRight: "max(1.5rem, env(safe-area-inset-right))",
              }}
            >
              <ul className="flex flex-col gap-1 px-6">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <NavLink
                      href={link.href}
                      label={link.label}
                      active={activeSection === link.href}
                      onClick={closeMenu}
                      className="block rounded-lg px-3 py-4 text-lg hover:bg-zinc-50 hover:text-zinc-950"
                    />
                  </li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
