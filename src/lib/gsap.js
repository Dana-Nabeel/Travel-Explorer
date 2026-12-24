import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Images and API content change the page height after ScrollTriggers are created,
// which leaves their start/end positions stale. Re-measure (debounced) whenever the body resizes.
if (typeof window !== "undefined" && "ResizeObserver" in window) {
  let t;
  let lastHeight = 0;
  new ResizeObserver(([entry]) => {
    const h = Math.round(entry.contentRect.height);
    if (h === lastHeight) return;
    lastHeight = h;
    clearTimeout(t);
    t = setTimeout(() => ScrollTrigger.refresh(), 200);
  }).observe(document.body);
}

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, useGSAP };
