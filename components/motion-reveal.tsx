"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function MotionReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = Array.from(element.querySelectorAll<HTMLElement>(":scope > section"));
    if (!("IntersectionObserver" in window)) {
      sections.forEach(section => section.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

    sections.forEach((section, index) => {
      section.classList.add("motion-pending");
      section.style.setProperty("--motion-order", String(Math.min(index, 5)));
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return <div className="motion-reveal" ref={root}>{children}</div>;
}
