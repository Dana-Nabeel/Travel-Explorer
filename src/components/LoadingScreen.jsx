import { useRef, useState } from "react";
import { gsap, useGSAP } from "../lib/gsap";

const MAX_MS = 900; // never keep visitors waiting more than ~1s

/** Short brand splash on first load: draws the logo, then slides away. */
export default function LoadingScreen({ heroImage }) {
  const [done, setDone] = useState(false);
  const root = useRef(null);

  useGSAP(() => {
    const img = new Image();
    img.src = heroImage; // start fetching the hero image right away

    const tl = gsap.timeline({ onComplete: () => setDone(true) });
    tl.from(".ls-letter", { yPercent: 100, autoAlpha: 0, duration: 0.45, stagger: 0.03, ease: "power3.out" })
      .fromTo(".ls-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.inOut" }, "-=0.2")
      .to(root.current, { yPercent: -100, duration: 0.6, ease: "power4.inOut" }, `${MAX_MS / 1000 - 0.6}`);
  }, { scope: root });

  if (done) return null;

  return (
    <div ref={root} aria-hidden className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-brown">
      <div className="flex overflow-hidden font-serif text-5xl font-light tracking-[10px] text-white">
        {"HORIZONS".split("").map((c, i) => <span key={i} className="ls-letter inline-block">{c}</span>)}
      </div>
      <div className="ls-bar h-px w-36 origin-left bg-gold" />
    </div>
  );
}
