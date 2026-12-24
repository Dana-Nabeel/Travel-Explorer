import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import Reveal from "../Reveal";

export default function Gallery({ photos, loading, name = "" }) {
  const [open, setOpen] = useState(null);
  const [failed, setFailed] = useState(() => new Set());

  // photos that mention the place come first; broken ones drop out; the grid needs 4 or 8 tiles
  const key = name.toLowerCase().split(" ")[0];
  const usable = (photos ?? [])
    .filter((p) => !failed.has(p.src))
    .sort((a, b) => b.caption.toLowerCase().includes(key) - a.caption.toLowerCase().includes(key));
  const list = usable.slice(0, usable.length >= 8 ? 8 : 4);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % list.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + list.length) % list.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, list.length]);

  if (!loading && list.length < 4) return null;

  return (
    <section id="photos" className="scroll-mt-32 bg-sand py-24">
      <div className="container">
        <Reveal className="mb-10">
          <h2 className="font-serif text-4xl/[1.1] text-brown md:text-5xl/[1.1]">Photos</h2>
          <p className="mt-3 text-[0.95rem] text-muted">Select a photo to see it larger.</p>
        </Reveal>

        {loading ? (
          <div className="grid h-[520px] animate-pulse grid-cols-4 gap-4"><div className="col-span-2 row-span-2 rounded-3xl bg-white/60" /></div>
        ) : (
          <Reveal stagger={0.06} y={30} className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
            {list.map((p, i) => (
              <button
                key={p.src}
                onClick={() => setOpen(i)}
                className={`group relative cursor-zoom-in overflow-hidden rounded-3xl bg-tan/30 ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "col-span-2" : ""}`}
              >
                <img src={p.src} alt={p.caption} loading="lazy" onError={() => setFailed((f) => new Set(f).add(p.src))} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-linear-to-t from-black/70 to-transparent p-4 text-left text-xs text-white transition-transform duration-300 group-hover:translate-y-0">{p.caption}</span>
              </button>
            ))}
          </Reveal>
        )}
        <p className="mt-6 text-center text-[0.7rem] tracking-[1px] text-muted">Photos from Wikimedia Commons</p>
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setOpen(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 backdrop-blur-sm">
          <figure onClick={(e) => e.stopPropagation()} className="max-w-5xl">
            <img src={list[open].src} alt={list[open].caption} className="max-h-[78vh] w-auto rounded-2xl object-contain" />
            <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-white/70">
              <span>{list[open].caption}</span>
              <a href={list[open].page} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 text-xs text-champagne">Source<ArrowUpRight size={13} aria-hidden /></a>
            </figcaption>
          </figure>
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              onClick={(e) => { e.stopPropagation(); setOpen((i) => (i + dir + list.length) % list.length); }}
              aria-label={dir < 0 ? "Previous photo" : "Next photo"}
              className={`absolute top-1/2 h-12 w-12 -translate-y-1/2 cursor-pointer rounded-full border border-white/30 text-white hover:bg-white/10 ${dir < 0 ? "left-4" : "right-4"}`}
            >
              {dir < 0 ? <ArrowLeft size={20} className="mx-auto" aria-hidden /> : <ArrowRight size={20} className="mx-auto" aria-hidden />}
            </button>
          ))}
          <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-5 top-5 cursor-pointer text-white/70 hover:text-white"><X size={28} strokeWidth={1.5} aria-hidden /></button>
        </div>
      )}
    </section>
  );
}
