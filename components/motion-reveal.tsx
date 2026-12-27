"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function MotionReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sections = Array.from(element.querySelectorAll<HTMLElement>("section"));
    const revealAll = () => sections.forEach(section => section.classList.add("is-visible"));

    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -48px 0px" });

    sections.forEach((section, index) => {
      section.classList.add("motion-pending");
      section.style.setProperty("--motion-order", String(Math.min(index, 5)));
      observer.observe(section);
    });

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      revealAll();
      observer.disconnect();
    };
    reducedMotion.addEventListener?.("change", onMotionPreferenceChange);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener?.("change", onMotionPreferenceChange);
    };
  }, []);

  return <div className="motion-reveal" ref={root}>{children}</div>;
}
