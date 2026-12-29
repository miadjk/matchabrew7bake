"use client";

import { LazyMotion, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, type ReactNode } from "react";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/** Loads the animation engine after the page is already usable. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-matcha"
      style={{ scaleX: scrollYProgress }}
      initial={false}
    />
  );
}

/** Fades sections in as they arrive. Only touches what is still below the screen. */
export function Reveals() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = (el: Element) => {
      el.setAttribute("data-state", "in");
      setTimeout(() => el.removeAttribute("data-state"), 900);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            observer.unobserve(e.target);
            show(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const items = [...document.querySelectorAll("[data-reveal], [data-lines]")].filter(
      (el) => el.getBoundingClientRect().top > innerHeight,
    );
    for (const el of items) {
      el.setAttribute("data-state", "wait");
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      for (const el of items) el.removeAttribute("data-state");
    };
  }, []);
  return null;
}
