import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * Enables buttery inertia scrolling with Lenis, respects prefers-reduced-motion,
 * pauses when a modal is open, and smoothly handles in-page anchor navigation.
 */
export function useSmoothScroll(isPaused = false) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
      allowNestedScroll: true,
      prevent: (node) =>
        Boolean(
          node.closest?.('[role="dialog"], [role="listbox"], [data-lenis-prevent]'),
        ),
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.05 });
        return;
      }
      const target = document.querySelector(hash);
      if (target) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -108, duration: 1.05 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isPaused) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isPaused]);

  return lenisRef;
}
