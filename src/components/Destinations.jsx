import { lazy, Suspense, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { CATEGORIES, DESTINATIONS } from "../data/destinations";
import { useWeatherBatch } from "../hooks/useWeatherBatch";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import SectionHeader from "./SectionHeader";
import DestinationCard from "./DestinationCard";
import CategoryTabs from "./CategoryTabs";
import Pagination from "./Pagination";

const PAGE_SIZE = 9;
const DestinationsMap = lazy(() => import("./DestinationsMap")); // MapLibre only loads if the map is opened

export default function Destinations() {
  // filter + page live in the URL (?cat=mountains&page=2): shareable, and Back undoes them
  const [params, setParams] = useSearchParams();
  const category = CATEGORIES.includes(params.get("cat")) ? params.get("cat") : "all";
  const pageParam = Math.max(0, (parseInt(params.get("page"), 10) || 1) - 1);
  const view = params.get("view") === "map" ? "map" : "grid";
  const setUrl = (cat, p, v = view) => {
    const next = {};
    if (cat !== "all") next.cat = cat;
    if (p > 0 && v === "grid") next.page = String(p + 1);
    if (v === "map") next.view = "map";
    setParams(next, { preventScrollReset: true });
  };
  const section = useRef(null);
  const grid = useRef(null);
  const firstRun = useRef(null);

  const filtered = useMemo(() => DESTINATIONS.filter((d) => category === "all" || d.category === category), [category]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(pageParam, pages - 1);
  const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const weather = useWeatherBatch(view === "map" ? filtered : visible);


  const changeCategory = (c) => {
    setUrl(c, 0);
  };

  const changePage = (p) => {
    setUrl(category, p);
    section.current?.scrollIntoView({ behavior: "smooth" });
  };

  // when the visitor changes the filter or page, the new cards rise in so the change is visible
  useGSAP(() => {
    if (!grid.current) return; // map view
    const key = `${category}|${page}|${view}`;
    if (firstRun.current === null || firstRun.current === key) {
      firstRun.current = key; // initial mount (and StrictMode's re-run) — the reveal hook handles it
      return;
    }
    firstRun.current = key;
    if (prefersReducedMotion()) return;
    gsap.from(grid.current.querySelectorAll(".dest-card"), {
      autoAlpha: 0,
      y: 50,
      scale: 0.96,
      duration: 0.8,
      ease: "power3.out",
      stagger: { each: 0.08, grid: "auto", from: "start" },
      clearProps: "transform,opacity,visibility",
    });
  }, { dependencies: [category, page, view] });

  return (
    <section ref={section} id="destinations" className="scroll-mt-16 py-24">
      <div className="container">
        <SectionHeader
          title="Where to next"
          text={`${DESTINATIONS.length} places we'd happily go back to, each with a travel guide, live weather and a map.`}
        />

        <div className="mb-10 flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
          <CategoryTabs tabs={CATEGORIES} active={category} onChange={changeCategory} />
          <ViewToggle view={view} onChange={(v) => setUrl(category, 0, v)} />
        </div>

        {view === "map" ? (
          <Suspense fallback={<div className="h-[560px] animate-pulse rounded-3xl bg-sand" />}>
            <DestinationsMap destinations={filtered} weather={weather} category={category} onCategory={changeCategory} />
            
          </Suspense>
        ) : (
          <div ref={grid} className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((d) => <DestinationCard key={d.id} dest={d} weather={weather[d.id]} />)}
          </div>
        )}

        {view === "grid" && <Pagination page={page} pages={pages} onChange={changePage} />}
        {view === "grid" && pages > 1 && (
          <p className="mt-4 text-center text-sm text-muted">
            {page * PAGE_SIZE + 1}–{page * PAGE_SIZE + visible.length} of {filtered.length} destinations
          </p>
        )}
      </div>
    </section>
  );
}

function ViewToggle({ view, onChange }) {
  return (
    <div role="group" aria-label="Show destinations as" className="flex shrink-0 rounded-full border border-line bg-white p-1.5 text-sm shadow-[0_4px_20px_rgba(61,43,31,.05)]">
      {[["grid", "Grid"], ["map", "Map"]].map(([v, label]) => (
        <button
          key={v}
          onClick={() => onChange(v)}
          aria-pressed={view === v}
          className={`cursor-pointer rounded-full px-5 py-2 transition-colors ${view === v ? "bg-brown text-white" : "text-muted hover:text-brown"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
