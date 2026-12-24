import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

/** Pill tabs with a dark indicator that slides to the active tab. */
export default function CategoryTabs({ tabs, active, onChange }) {
  const wrap = useRef(null);
  const pill = useRef(null);

  useLayoutEffect(() => {
    const move = (animate) => {
      const el = wrap.current?.querySelector(`[data-tab="${active}"]`);
      if (!el) return;
      const props = { x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight };
      animate ? gsap.to(pill.current, { ...props, duration: 0.5, ease: "power3.out" }) : gsap.set(pill.current, props);
    };
    move(true);
    // on narrow screens the row scrolls sideways: keep the active tab visible
    // (scroll the row itself — scrollIntoView would also move the page)
    const el = wrap.current?.querySelector(`[data-tab="${active}"]`);
    if (el && wrap.current.scrollWidth > wrap.current.clientWidth) {
      wrap.current.scrollTo({ left: el.offsetLeft - (wrap.current.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
    }
    const onResize = () => move(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  return (
    <div ref={wrap} role="tablist" className="relative flex w-fit max-w-full min-w-0 items-center gap-1 overflow-x-auto rounded-full [scrollbar-width:none] md:gap-2 border border-line bg-white p-1.5 shadow-[0_4px_20px_rgba(61,43,31,.05)]">
      <span ref={pill} className="absolute left-0 top-0 rounded-full bg-brown" aria-hidden />
      {tabs.map((t) => (
        <button
          key={t}
          data-tab={t}
          role="tab"
          aria-selected={active === t}
          onClick={() => onChange(t)}
          className={`relative z-10 shrink-0 cursor-pointer rounded-full px-4 py-2 md:px-5 text-sm capitalize tracking-[1.5px] transition-colors duration-300 ${active === t ? "text-white" : "text-muted hover:text-brown"}`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
