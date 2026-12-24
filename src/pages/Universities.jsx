import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { findUniversities } from "../api/search";
import { useAsync } from "../hooks/useAsync";
import usePageTitle from "../hooks/usePageTitle";
import { POPULAR_UNI_COUNTRIES, UNI_COUNTRIES, uniCountryByLabel } from "../data/uniCountries";
import { DESTINATIONS } from "../data/destinations";
import { COUNTRIES, flagUrl } from "../data/countries";
import UniMonogram from "../components/UniMonogram";
import ErrorNote from "../components/ErrorNote";

const STEP = 12;

// Hipolabs country name → our destinations there (to link study ↔ travel)
const destinationsByUniCountry = DESTINATIONS.reduce((map, d) => {
  const key = COUNTRIES[d.country]?.uni;
  if (key) (map[key] ??= []).push(d);
  return map;
}, {});

export default function Universities() {
  usePageTitle("Universities");
  const [params, setParams] = useSearchParams();
  const country = params.get("country") ?? "";
  const q = params.get("q") ?? "";
  const [draft, setDraft] = useState(q);
  const [shown, setShown] = useState(STEP);

  // keep the input in sync when the URL changes (back/forward)
  useEffect(() => setDraft(q), [q]);

  // debounce typing into the URL (replace, so typing doesn't flood history)
  useEffect(() => {
    if (draft.trim() === q) return;
    const t = setTimeout(() => update({ q: draft.trim() }, true), 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft]);

  const update = (next, replace = false) => {
    const merged = { q, country, ...next };
    const clean = Object.fromEntries(Object.entries(merged).filter(([, v]) => v));
    setParams(clean, { replace });
    setShown(STEP);
  };

  const apiCountry = uniCountryByLabel(country)?.api ?? "";
  const active = q.length >= 2 || apiCountry;
  const { data, loading, error, retry } = useAsync(
    () => (active ? findUniversities({ name: q.length >= 2 ? q : "", country: apiCountry }) : Promise.resolve(null)),
    [q, apiCountry],
  );
  const results = useMemo(() => data ?? [], [data]);

  return (
    <div className="min-h-screen bg-cream pb-24 pt-32">
      <div className="container max-w-5xl">
        <header className="mb-10">
          <h1 className="mb-3 font-serif text-5xl/[1.1] text-brown md:text-6xl/[1.1]">Find a university</h1>
          <p className="max-w-xl text-[0.95rem]/relaxed text-muted">
            Search more than 9,000 universities by name or country, then visit their website — or open the travel guide for the city you'd live in.
          </p>
        </header>

        {/* filters stay reachable while scrolling long result lists */}
        <div className="sticky top-[72px] z-20 -mx-4 mb-8 bg-cream/95 px-4 py-3 backdrop-blur-sm">
          <div className="flex flex-col gap-3 md:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">University name</span>
              <svg className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-tan" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="University name, e.g. medicine, Oxford, technology"
                className="w-full rounded-full border border-line bg-white py-3.5 pl-12 pr-12 text-sm text-brown outline-none transition-shadow placeholder:text-muted/60 focus:border-tan focus:shadow-[0_0_0_4px_rgba(196,168,130,.2)]"
              />
              {draft && (
                <button type="button" onClick={() => { setDraft(""); update({ q: "" }, true); }} aria-label="Clear name" className="absolute right-4 top-1/2 h-7 w-7 -translate-y-1/2 cursor-pointer rounded-full text-muted hover:bg-sand hover:text-brown"><X size={16} className="mx-auto" aria-hidden /></button>
              )}
            </label>
            <label className="relative md:w-64">
              <span className="sr-only">Country</span>
              <select
                value={country}
                onChange={(e) => update({ country: e.target.value })}
                className="w-full cursor-pointer appearance-none rounded-full border border-line bg-white py-3.5 pl-5 pr-10 text-sm text-brown outline-none focus:border-tan focus:shadow-[0_0_0_4px_rgba(196,168,130,.2)]"
              >
                <option value="">All countries</option>
                {UNI_COUNTRIES.map((c) => <option key={c.label} value={c.label}>{c.label}</option>)}
              </select>
              <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-xs text-muted" aria-hidden>▾</span>
            </label>
          </div>
          {active && !loading && !error && (
            <p className="mt-3 px-2 text-xs text-muted" aria-live="polite">
              {results.length.toLocaleString()} {results.length === 1 ? "university" : "universities"}
              {q.length >= 2 && <> matching “{q}”</>}
              {country && <> in {country}</>}
              {(q || country) && (
                <button onClick={() => { setDraft(""); update({ q: "", country: "" }); }} className="ml-3 cursor-pointer text-brown underline underline-offset-2 hover:text-gold">Clear filters</button>
              )}
            </p>
          )}
        </div>

        {!active && <StartHere onPick={(c) => update({ country: c })} />}

        {active && error && <ErrorNote what="universities" onRetry={retry} />}

        {active && loading && (
          <ul className="space-y-3" aria-label="Loading universities">
            {Array.from({ length: 6 }, (_, i) => <li key={i} className="h-20 animate-pulse rounded-2xl bg-sand" />)}
          </ul>
        )}

        {active && !loading && !error && results.length === 0 && (
          <div className="rounded-3xl border border-dashed border-line p-10 text-center">
            <p className="mb-2 font-serif text-2xl text-brown">No universities match that search</p>
            <p className="text-sm text-muted">Try a shorter word{country ? ", or search all countries" : ""}.</p>
            {country && <button onClick={() => update({ country: "" })} className="mt-5 cursor-pointer rounded-full bg-brown px-6 py-2.5 text-sm text-white hover:bg-gold">Search all countries</button>}
          </div>
        )}

        {active && !loading && results.length > 0 && (
          <>
            <ul className="space-y-3">
              {results.slice(0, shown).map((u) => <UniversityRow key={u.name + u.country} u={u} />)}
            </ul>
            {shown < results.length && (
              <div className="mt-10 text-center">
                <button onClick={() => setShown((n) => n + STEP)} className="cursor-pointer rounded-full border border-brown px-8 py-3 text-sm text-brown transition-colors hover:bg-brown hover:text-white">
                  Show {Math.min(STEP, results.length - shown)} more
                </button>
                <p className="mt-3 text-xs text-muted">Showing {shown} of {results.length.toLocaleString()}</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function StartHere({ onPick }) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-[0_4px_20px_rgba(61,43,31,.05)] md:p-10">
      <p className="mb-6 font-serif text-2xl text-brown">Start with a country</p>
      <div className="flex flex-wrap gap-3">
        {POPULAR_UNI_COUNTRIES.map((label) => {
          const c = uniCountryByLabel(label);
          return (
            <button key={label} onClick={() => onPick(label)} className="flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-brown hover:text-brown">
              <img src={flagUrl(c.code, 20)} alt="" className="h-3 w-4.5 rounded-[2px] object-cover" />
              {label}
            </button>
          );
        })}
      </div>
      <p className="mt-6 text-sm text-muted">Or type part of a name above — “art”, “medical”, “technical”.</p>
    </div>
  );
}

function UniversityRow({ u }) {
  const trips = destinationsByUniCountry[u.country] ?? [];
  return (
    <li className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-tan sm:flex-row sm:items-center">
      <UniMonogram name={u.name} />
      <div className="min-w-0 flex-1">
        <p className="font-serif text-xl/tight text-brown">{u.name}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-muted">
          {u.code && <img src={flagUrl(u.code, 20)} alt="" className="h-2.5 w-3.5 rounded-[2px] object-cover" />}
          {[u.state, u.country].filter(Boolean).join(", ")}
          {u.domain && <span className="text-tan">{u.domain}</span>}
        </p>
        {trips.length > 0 && (
          <p className="mt-2 text-xs text-muted">
            Travel guides nearby:{" "}
            {trips.slice(0, 3).map((d, i) => (
              <span key={d.id}>{i > 0 && ", "}<Link to={`/destination/${d.id}`} className="text-brown underline decoration-line underline-offset-2 hover:text-gold">{d.name}</Link></span>
            ))}
          </p>
        )}
      </div>
      {u.url && (
        <a href={u.url} target="_blank" rel="noreferrer" className="shrink-0 rounded-full bg-brown px-5 py-2.5 text-center text-xs tracking-[1px] text-white transition-colors hover:bg-gold">
          Visit website <ArrowUpRight size={14} className="inline-block align-[-2px]" aria-hidden /><span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </li>
  );
}
