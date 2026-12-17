"use client";
import { revealSection } from "./sectionNavigation";
import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "Top" },
  { id: "open-source", label: "Open Source" },
  { id: "featured", label: "Featured" },
  { id: "projects", label: "Projects" },
  { id: "recognition", label: "Recognition" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "currently", label: "Currently" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function SectionNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const revealHash = () => {
      const id = window.location.hash.slice(1);
      const section = document.getElementById(id);
      if (section?.closest("details")) revealSection(id)?.scrollIntoView();
    };
    revealHash();
    window.addEventListener("hashchange", revealHash);
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top edge while still intersecting.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", revealHash);
    };
  }, []);

  return (
    <nav aria-label="Section navigation" className="section-rail">
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          onClick={() => revealSection(s.id)}
          data-active={active === s.id}
          aria-label={`Jump to ${s.label}`}
          title={s.label}
        />
      ))}
    </nav>
  );
}
