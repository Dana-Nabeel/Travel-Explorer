import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

/** Background layer that drifts slower than the page (scrubbed with scroll). */
export default function Parallax({ image, className = "", amount = 18 }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(ref.current, { yPercent: -amount / 2 }, {
      yPercent: amount / 2,
      ease: "none",
      scrollTrigger: { trigger: ref.current.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    });
  }, { dependencies: [image] });

  return (
    <div
      ref={ref}
      className={`absolute -inset-y-[12%] inset-x-0 bg-cover bg-center will-change-transform ${className}`}
      style={image ? { backgroundImage: `url(${image})` } : undefined}
    />
  );
}
