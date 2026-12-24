import { ArrowUpRight, BookOpen, Compass, Landmark, Plane, ShieldCheck, TrainFront, Utensils } from "lucide-react";
import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";
import Reveal from "../Reveal";

const ICONS = { Understand: BookOpen, "Get in": Plane, "Get around": TrainFront, See: Landmark, Do: Compass, Eat: Utensils, "Stay safe": ShieldCheck };

export default function GuideTabs({ sections, url, loading }) {
  const [active, setActive] = useState(0);
  const panel = useRef(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !panel.current) return;
    gsap.from(panel.current.children, { autoAlpha: 0, y: 18, duration: 0.55, stagger: 0.07, ease: "power2.out" });
  }, { dependencies: [active, sections?.length] });

  if (!loading && !sections?.length) return null;
  const current = sections?.[active];

  return (
    <section id="guide" className="scroll-mt-32 bg-sand py-24">
      <div className="container">
        <Reveal className="mx-auto mb-10 max-w-5xl">
          <h2 className="font-serif text-4xl/[1.1] text-brown md:text-5xl/[1.1]">Know before you go</h2>
          <p className="mt-3 text-[0.95rem] text-muted">The essentials from the Wikivoyage guide.</p>
        </Reveal>

        {loading ? (
          <div className="mx-auto h-80 max-w-4xl animate-pulse rounded-3xl bg-white/60" />
        ) : (
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[220px_1fr]">
            <div role="tablist" className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0">
              {sections.map((s, i) => (
                <button
                  key={s.title}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={`flex shrink-0 cursor-pointer items-center gap-3 rounded-2xl px-5 py-3.5 text-left text-sm tracking-[1px] transition-all duration-300 ${i === active ? "bg-brown text-white shadow-lg" : "text-muted hover:bg-white"}`}
                >
                  {(() => { const I = ICONS[s.title] ?? BookOpen; return <I size={17} strokeWidth={1.75} aria-hidden />; })()}{s.title}
                </button>
              ))}
            </div>

            <article ref={panel} key={active} className="rounded-3xl bg-white p-8 shadow-[0_4px_20px_rgba(61,43,31,.06)] md:p-10">
              <h3 className="mb-6 font-serif text-3xl text-brown">{current.title}</h3>
              {current.paragraphs.map((p, i) => <p key={i} className="mb-4 text-[0.95rem]/[1.85] text-muted">{p}</p>)}
              {url && (
                <a href={url} target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs text-gold hover:text-brown">
                  Full guide on Wikivoyage <ArrowUpRight size={13} className="inline-block align-[-2px]" aria-hidden />
                </a>
              )}
            </article>
          </div>
        )}
      </div>
    </section>
  );
}
