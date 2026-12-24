import { useRef } from "react";
import WeatherWidget from "./WeatherWidget";
import SearchBox from "./SearchBox";
import Parallax from "./Parallax";
import { CATEGORIES, DESTINATIONS } from "../data/destinations";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

export const HERO_IMAGE = "https://images.unsplash.com/photo-1751191224117-11a4e65852fb?w=1920&h=1080&q=80&fit=crop&auto=format";

const STATS = [
  [new Set(DESTINATIONS.map((d) => d.country)).size, "+", "Countries"],
  [DESTINATIONS.length, "", "Destinations"],
  [CATEGORIES.length - 1, "", "Trip styles"],
];

export default function Hero({ introDelay = 0 }) {
  const root = useRef(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline({ delay: introDelay, defaults: { ease: "power3.out" } });
    tl.from(".hero-word", { yPercent: 110, duration: 1, stagger: 0.08 })
      .from(".hero-fade", { autoAlpha: 0, y: 26, duration: 0.8, stagger: 0.12 }, "-=0.6");

    // stats count up
    root.current.querySelectorAll("[data-count]").forEach((el) => {
      const obj = { n: 0 };
      tl.to(obj, { n: +el.dataset.count, duration: 1.4, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(obj.n)) }, "<0.1");
    });

    // content drifts up & fades as you scroll away
    gsap.to(".hero-content", { yPercent: -18, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
  }, { scope: root });

  const words = [["Where"], ["dreams"], ["become"], ["journeys"]];

  return (
    <section ref={root} className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brown">
      <Parallax image={HERO_IMAGE} amount={24} />
      <div className="absolute inset-0 bg-[linear-gradient(155deg,rgba(45,59,46,0.65)_0%,rgba(61,43,31,0.42)_50%,rgba(74,85,104,0.52)_100%)]" />

      <div className="hero-content relative z-10 w-full py-28">
        <div className="mx-auto max-w-3xl px-8 text-center">
          <h1 aria-label="Where dreams become journeys" className="mb-5 font-serif text-6xl/[1.04] font-light text-white md:text-8xl/[1.02]">
            {words.map(([w]) => (
              <span key={w} aria-hidden className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
                <span className="hero-word inline-block px-2">{w}</span>
              </span>
            ))}
          </h1>
          <p className="hero-fade mb-7 mt-5 text-base font-light text-white/60 md:text-lg/relaxed">
            Find a place, check the weather there today, read the guide
            <br className="hidden md:block" /> and see the best months to go.
          </p>
        </div>

        <div className="hero-fade"><WeatherWidget /></div>
        <div className="hero-fade relative z-20"><SearchBox /></div>

        <div className="hero-fade mt-12 flex justify-center gap-10 md:gap-16">
          {STATS.map(([n, suffix, label]) => (
            <div key={label} className="text-center text-sm capitalize tracking-[2px] text-white/70">
              <span className="block font-serif text-4xl font-light text-champagne">
                <span data-count={n}>{n}</span>{suffix}
              </span>
              {label}
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
