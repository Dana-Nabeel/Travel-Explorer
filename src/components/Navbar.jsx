import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useFavorites } from "../context/Favorites";

// home sections (scrolled to) and pages (navigated to)
const LINKS = [
  { label: "Destinations", to: { pathname: "/", hash: "#destinations" }, section: "destinations" },
  { label: "Experiences", to: { pathname: "/", hash: "#experiences" }, section: "experiences" },
  { label: "Stories", to: { pathname: "/", hash: "#inspiration" }, section: "inspiration" },
];

// pages that start with a dark full-bleed hero can use a transparent navbar
const hasDarkHero = (path) => path === "/" || path.startsWith("/destination/") || path.startsWith("/place");

/** Which home section is currently under the navbar. */
function useActiveSection(enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled) return setActive(null);
    const ids = LINKS.filter((l) => l.section).map((l) => l.section);
    const onScroll = () => {
      const probe = window.innerHeight * 0.35;
      let current = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        if (top <= probe && bottom > probe) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enabled]);
  return active;
}

export default function Navbar() {
  const { pathname } = useLocation();
  const { count } = useFavorites();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(false);
  const activeSection = useActiveSection(pathname === "/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu on navigation; lock page scroll and listen for Esc while it's open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // little "pop" on the heart whenever the favorites count changes
  useEffect(() => {
    setBump(true);
    const t = setTimeout(() => setBump(false), 350);
    return () => clearTimeout(t);
  }, [count]);

  const solid = scrolled || open || !hasDarkHero(pathname);
  const isActive = (l) => (l.page ? pathname.startsWith(l.page) : pathname === "/" && activeSection === l.section);

  const favLink = (className = "") => (
    <NavLink
      to="/favorites"
      aria-label={count ? `Favorites, ${count} saved` : "Favorites"}
      className={({ isActive: on }) => `relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 hover:text-gold ${on ? "text-gold" : solid ? "text-brown" : "text-white"} ${className}`}
    >
      <Heart size={20} strokeWidth={1.75} fill={count ? "currentColor" : "none"} className={`transition-transform duration-300 ${bump ? "scale-125" : ""}`} aria-hidden />
      {count > 0 && (
        <span className="absolute right-0 top-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-gold px-1 text-[0.65rem] font-medium text-white" aria-hidden>{count}</span>
      )}
    </NavLink>
  );

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-60 -translate-y-24 rounded-full bg-brown px-5 py-2.5 text-sm text-white transition-transform focus:translate-y-0">Skip to content</a>

      <nav aria-label="Main" className={`fixed inset-x-0 top-0 z-40 py-3.5 transition-all duration-300 ${solid ? "bg-cream/95 shadow-[0_6px_24px_rgba(61,43,31,.08)] backdrop-blur-sm" : "bg-transparent"}`}>
        <div className="container relative flex items-center justify-between gap-8">
          <Link to="/" className={`font-serif text-3xl font-light tracking-[4px] ${solid ? "text-brown" : "text-white"}`} aria-label="Horizons, home">HORIZONS</Link>

          <div className="hidden items-center gap-1 whitespace-nowrap text-sm tracking-[1px] lg:flex">
            {LINKS.map((l) => {
              const on = isActive(l);
              return (
                <Link
                  key={l.label}
                  to={l.to}
                  aria-current={on ? (l.page ? "page" : "location") : undefined}
                  className={`relative rounded-full px-4 py-2 transition-colors duration-200 ${on ? (solid ? "bg-brown/[.06] text-brown" : "bg-white/15 text-white") : solid ? "text-muted hover:text-brown" : "text-white/85 hover:text-white"}`}
                >
                  {l.label}
                </Link>
              );
            })}
            <span className={`mx-3 h-5 w-px ${solid ? "bg-line" : "bg-white/25"}`} aria-hidden />
            {favLink()}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            {favLink()}
            <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)} className={`flex h-10 w-10 cursor-pointer items-center justify-center ${solid ? "text-brown" : "text-white"}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {open ? (
                  <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>
                ) : (
                  <><line x1="4" x2="20" y1="8" y2="8" /><line x1="4" x2="20" y1="16" y2="16" /></>
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* mobile menu: full-height sheet under the bar; tap outside or press Esc to close */}
      {open && (
        <div className="fixed inset-0 z-30 lg:hidden" onClick={() => setOpen(false)}>
          <div className="absolute inset-0 bg-brown/40 backdrop-blur-[2px]" />
          <div id="mobile-menu" onClick={(e) => e.stopPropagation()} className="relative mt-[68px] animate-[fade-up_.25s_ease-out_both] bg-cream px-6 pb-8 pt-2 shadow-xl">
            <ul>
              {LINKS.map((l) => (
                <li key={l.label} className="border-b border-line/70">
                  <Link to={l.to} onClick={() => setOpen(false)} className={`flex items-center justify-between py-4 font-serif text-2xl ${isActive(l) ? "text-gold" : "text-brown"}`}>
                    {l.label}
                    {l.page && <span className="font-sans text-xs text-muted">Page</span>}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/favorites" onClick={() => setOpen(false)} className="flex items-center justify-between py-4 font-serif text-2xl text-brown">
                  Favorites
                  <span className="rounded-full bg-gold/15 px-3 py-1 font-sans text-xs text-brown">{count} saved</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
