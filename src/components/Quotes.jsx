import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { QUOTES, QUOTE_BACKGROUNDS } from "../data/quotes";
import { getPlace } from "../api/wiki";

export default function Quotes() {
  const [index, setIndex] = useState(0);
  const [backgrounds, setBackgrounds] = useState(null);
  const root = useRef(null);

  // words of the active quote float in one by one; background slowly zooms
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const slide = root.current.querySelector(`[data-slide="${index}"]`);
    gsap.fromTo(slide.querySelectorAll(".q-word"), { autoAlpha: 0, y: 24, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.8, stagger: 0.045, ease: "power3.out", delay: 0.3 });
    gsap.fromTo(slide.querySelector(".q-author"), { autoAlpha: 0 }, { autoAlpha: 0.9, duration: 0.8, delay: 0.9 });
    gsap.fromTo(slide.querySelector(".q-bg"), { scale: 1.12 }, { scale: 1, duration: 7, ease: "none" });
  }, { scope: root, dependencies: [index, backgrounds] });

  useEffect(() => {
    Promise.all(QUOTE_BACKGROUNDS.map((t) => getPlace(t, 1280).then((p) => p.image).catch(() => null))).then(setBackgrounds);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % QUOTES.length), 6000);
    return () => clearInterval(t);
  }, [index]);

  return (
    <section ref={root} id="quotes" className="relative h-120 scroll-mt-20 overflow-hidden bg-brown">
      {!backgrounds && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-brown font-serif text-2xl tracking-[4px] text-white">
          <span className="animate-pulse">Loading quotes…</span>
        </div>
      )}

      {QUOTES.map((q, i) => (
        <div key={i} data-slide={i} className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ease-in-out ${i === index ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <div className="q-bg absolute inset-0 bg-cover bg-center" style={backgrounds?.[i] ? { backgroundImage: `url(${backgrounds[i]})` } : undefined} />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(45,59,46,0.75)_0%,rgba(61,43,31,0.58)_50%,rgba(74,85,104,0.68)_100%)]" />
          <figure className="relative z-10 max-w-200 px-8 py-12 text-center text-white">
            <span className="mb-4 block font-serif text-9xl/[0.5] text-champagne opacity-30">“</span>
            <blockquote className="mb-6 font-serif text-3xl/[1.55] font-light italic md:text-4xl/[1.55]">
              {q.text.split(" ").map((w, k) => <span key={k} className="q-word inline-block">{w}&nbsp;</span>)}
            </blockquote>
            <figcaption className="q-author text-xs text-champagne opacity-90">{q.author}</figcaption>
          </figure>
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center gap-2">
        {QUOTES.map((_, i) => (
          <button key={i} onClick={() => setIndex(i)} aria-label={`Quote ${i + 1}`} className={`h-1.5 cursor-pointer rounded-full transition-all ${i === index ? "w-8 bg-champagne" : "w-1.5 bg-white/40"}`} />
        ))}
      </div>
    </section>
  );
}
