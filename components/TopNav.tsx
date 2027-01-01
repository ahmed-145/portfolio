"use client";

import { useEffect, useRef, useState } from "react";

const sections = [
  { id: "projects", label: "Work" },
  { id: "open-source", label: "Open source" },
  { id: "experience", label: "Experience" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

export default function TopNav() {
  const [active, setActive] = useState("");
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = bar.current;
    if (!node) return;
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    // Several anchors can share the final scroll position.
    let target = window.location.hash.slice(1);
    let wasAtEnd = false;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const read = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      node.style.setProperty("--read", read.toFixed(4));
      const atEnd = max > 0 && window.scrollY >= max - 1;
      if (wasAtEnd && !atEnd) target = "";
      wasAtEnd = atEnd;
      let current = "";
      for (const el of els) {
        const { top, bottom } = el.getBoundingClientRect();
        const visible = top < window.innerHeight && bottom > node.offsetHeight;
        if (atEnd && visible && el.id === target) {
          current = el.id;
          break;
        }
        // Writing may never reach the top before the footer fills the viewport.
        const threshold = el.id === "writing" ? Math.max(96, window.innerHeight / 2) : 96;
        if (top <= threshold || (atEnd && visible)) current = el.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onHashChange = () => {
      target = window.location.hash.slice(1);
      schedule();
    };
    paint();
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="topbar" ref={bar}>
      <div className="topbar-inner">
        <a className="topbar-name" href="#hero">
          Ahmed Mahmoud Abbas
        </a>
        <nav className="topbar-nav" aria-label="Sections">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              data-active={active === s.id ? "true" : "false"}
              aria-current={active === s.id ? "true" : undefined}
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
      <span className="topbar-progress" aria-hidden="true" />
    </div>
  );
}
