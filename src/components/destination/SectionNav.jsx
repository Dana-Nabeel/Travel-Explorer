import { useEffect, useRef, useState } from "react";

/**
 * Sticky in-page navigation for long destination pages. Shows only the sections that exist,
 * highlights the one being read, and appears once the hero has scrolled away.
 */
export default function SectionNav({ sections }) {
  const [available, setAvailable] = useState([]);
  const [active, setActive] = useState(null);
  const [visible, setVisible] = useState(false);
  const bar = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const present = sections.filter((s) => document.getElementById(s.id));
      setAvailable((prev) => (prev.length === present.length ? prev : present));
      const first = document.getElementById(present[0]?.id);
      setVisible(!!first && first.getBoundingClientRect().top < window.innerHeight * 0.6);
      let current = null;
      for (const s of present) {
        const top = document.getElementById(s.id).getBoundingClientRect().top;
        if (top < 180) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const t = setInterval(onScroll, 1500); // sections appear as their data arrives
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(t);
    };
  }, [sections]);

  // keep the active link in view inside the (horizontally scrolling) bar
  useEffect(() => {
    const el = bar.current?.querySelector(`[data-id="${active}"]`);
    if (el && bar.current.scrollWidth > bar.current.clientWidth) {
      bar.current.scrollTo({ left: el.offsetLeft - 24, behavior: "smooth" });
    }
  }, [active]);

  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      aria-label="On this page"
      className={`sticky top-[68px] z-30 border-b border-line bg-cream/95 backdrop-blur-sm transition-all duration-300 ${visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
    >
      <div ref={bar} className="container flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
        {available.map((s) => (
          <a
            key={s.id}
            data-id={s.id}
            href={`#${s.id}`}
            onClick={(e) => go(e, s.id)}
            aria-current={active === s.id ? "location" : undefined}
            className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${active === s.id ? "bg-brown text-white" : "text-muted hover:text-brown"}`}
          >
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
