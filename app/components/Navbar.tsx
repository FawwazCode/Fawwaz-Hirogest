"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Award,
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  House,
  Mail,
  UserRound,
} from "lucide-react";
import Dock from "@/components/Dock";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

const NAV_ITEMS = [
  { id: "top", label: "Home", icon: House },
  { id: "about", label: "About", icon: UserRound },
  { id: "experience", label: "Experience", icon: BriefcaseBusiness },
  { id: "techstack", label: "Tech Stack", icon: Code2 },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "certificate", label: "Certificate", icon: Award },
  { id: "contact", label: "Contact", icon: Mail },
] as const;

export default function Navbar() {
  const reduceMotion = usePrefersReducedMotion();
  const [activeSection, setActiveSection] = useState<string>("top");

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) =>
      document.getElementById(id)
    ).filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;

    const visibleSections = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = (entry.target as HTMLElement).id;
          if (entry.isIntersecting) visibleSections.add(id);
          else visibleSections.delete(id);
        });

        const focusLine = window.innerHeight * 0.38;
        const current = sections
          .filter((section) => visibleSections.has(section.id))
          .sort(
            (a, b) =>
              Math.abs(a.getBoundingClientRect().top - focusLine) -
              Math.abs(b.getBoundingClientRect().top - focusLine)
          )[0];

        if (current) setActiveSection(current.id);
      },
      { rootMargin: "-32% 0px -58% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navigateToSection = useCallback((id: string) => {
    const section = document.getElementById(id);
    if (!section) return;

    setActiveSection(id);
    if (window.location.hash === `#${id}`) {
      section.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      return;
    }

    window.location.hash = id;
  }, [reduceMotion]);

  const dockItems = useMemo(
    () =>
      NAV_ITEMS.map(({ id, label, icon: Icon }) => ({
        label,
        icon: <Icon aria-hidden="true" focusable="false" size={20} />,
        active: activeSection === id,
        onClick: () => navigateToSection(id),
      })),
    [activeSection, navigateToSection]
  );

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] h-[88px]"
      style={{ bottom: "env(safe-area-inset-bottom)" }}
    >
      <Dock
        items={dockItems}
        position="bottom"
        theme="dark"
        baseItemSize={46}
        magnification={58}
        distance={120}
        panelHeight={62}
        gap={7}
        roundness={0.65}
        bounce
        autoHide={false}
        tiles
        showLabels
        showIndicators
        showBadges={false}
        accentColor="#4F6FFF"
        className="pointer-events-auto"
        style={{ bottom: 12 }}
      />
    </div>
  );
}
