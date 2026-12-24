import { WeatherIcon } from "../icons";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";
import { flagUrl } from "../../data/countries";
import { HeartButton } from "../DestinationCard";
import { useFavorites } from "../../context/Favorites";
import Parallax from "../Parallax";

export default function DestinationHero({ dest, place, facts, current }) {
  const root = useRef(null);
  const { has } = useFavorites();

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".h-crumb", { autoAlpha: 0, y: 16, duration: 0.6 })
      .from(".h-char", { yPercent: 110, duration: 0.9, stagger: 0.035 }, "-=0.3")
      .from(".h-fade", { autoAlpha: 0, y: 24, duration: 0.7, stagger: 0.1 }, "-=0.5");
  }, { scope: root, dependencies: [dest.id] });

  return (
    <section ref={root} className="relative flex min-h-[88vh] items-end overflow-hidden bg-brown">
      <Parallax image={place?.image} amount={20} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(45,59,46,0.35)_0%,rgba(61,43,31,0.25)_45%,rgba(61,43,31,0.92)_100%)]" />

      <div className="container relative z-10 pb-28 pt-36">
        <nav className="h-crumb mb-6 flex items-center gap-2 text-xs text-white/60" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-champagne">Home</Link><span>/</span>
          {!dest.custom && <><Link to={{ pathname: "/", hash: "#destinations" }} className="hover:text-champagne">Destinations</Link><span>/</span></>}
          <span className="text-champagne" aria-current="page">{dest.name}</span>
        </nav>

        <div className="h-fade mb-4 flex items-center gap-3 text-sm text-champagne">
          {facts && <img src={flagUrl(facts.code)} alt="" className="h-4 w-6 rounded-sm object-cover shadow" />}
          {[dest.country, dest.region].filter(Boolean).join(", ")}
        </div>

        <h1 className="mb-6 overflow-hidden font-serif text-6xl/[1.05] font-light text-white md:text-8xl/[1.05]" aria-label={dest.name}>
          {dest.name.split("").map((c, i) => (
            <span key={i} className="h-char inline-block" aria-hidden>{c === " " ? "\u00A0" : c}</span>
          ))}
        </h1>

        <div className="h-fade mb-8 flex flex-wrap gap-2">
          {dest.tags.map((t) => (
            <span key={t} className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs capitalize tracking-[1.5px] text-white/85 backdrop-blur-sm">{t}</span>
          ))}
        </div>

        <div className="h-fade flex flex-wrap items-center gap-4">
          <a href="#overview" className="rounded-full bg-gold px-8 py-3 text-sm capitalize tracking-[2px] text-white transition-colors hover:bg-muted">Read about {dest.name}</a>
          {!dest.custom && (
            <div className="flex items-center gap-3 rounded-full border border-white/30 py-1 pl-1 pr-5 text-sm text-white">
              <HeartButton id={dest.id} name={dest.name} />
              {has(dest.id) ? "Saved to favorites" : "Save"}
            </div>
          )}
          {current && (
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm text-white backdrop-blur-md">
              <WeatherIcon name={current.icon} size={22} />
              <span className="font-serif text-xl">{current.temp}°C</span>
              <span className="capitalize text-white/70">{current.label}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
