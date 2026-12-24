import { CornerDownLeft, X } from "lucide-react";
import { CategoryIcon } from "./icons";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchPlaces } from "../api/search";
import { DESTINATIONS } from "../data/destinations";
import { placeUrl } from "../lib/urls";

const flag = (cc) => cc && `https://flagcdn.com/20x15/${cc.toLowerCase()}.png`;
const SUGGESTED = ["kyoto", "santorini", "marrakesh", "banff"];
const EMPTY = { local: [], places: [] };

/**
 * Search combobox: our destinations first, then any city or place in the world (Open-Meteo).
 * Every result opens a page inside the site. ↑/↓ move, Enter opens, Esc closes.
 */
export default function SearchBox() {
  const navigate = useNavigate();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);
  const boxRef = useRef(null);
  const inputRef = useRef(null);

  const q = query.trim();
  const typing = q.length >= 2;

  // debounced search; each API fills its own group as soon as it answers
  useEffect(() => {
    setHighlight(-1);
    if (!typing) {
      setResults(EMPTY);
      setLoading(false);
      return;
    }
    const ctrl = new AbortController();
    const lower = q.toLowerCase();
    const local = DESTINATIONS.filter((d) => `${d.name} ${d.country} ${d.tags.join(" ")}`.toLowerCase().includes(lower)).slice(0, 4);
    setResults({ local, places: [] });
    setLoading(true);
    const t = setTimeout(() => {
      const localNames = new Set(local.map((d) => d.name.toLowerCase()));
      searchPlaces(q, ctrl.signal)
        .then((p) => !ctrl.signal.aborted && setResults((r) => ({ ...r, places: p.filter((x) => !localNames.has(x.title.toLowerCase())).slice(0, 5) })))
        .catch(() => {})
        .finally(() => !ctrl.signal.aborted && setLoading(false));
    }, 300);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q, typing]);

  // close on outside click
  useEffect(() => {
    const onDown = (e) => !boxRef.current?.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  // one flat list of options, in display order, for keyboard navigation
  const options = useMemo(() => {
    if (!typing) {
      return SUGGESTED.map((id) => DESTINATIONS.find((d) => d.id === id)).filter(Boolean).map((d) => ({
        key: d.id, group: "Popular destinations", title: d.name, subtitle: d.country, category: d.category, to: `/destination/${d.id}`,
      }));
    }
    return [
      ...results.local.map((d) => ({ key: d.id, group: "Horizons destinations", title: d.name, subtitle: `${d.country}, ${d.category}`, category: d.category, to: `/destination/${d.id}` })),
      ...results.places.map((p) => ({ key: p.id, group: "Cities and places", title: p.title, subtitle: p.subtitle, img: flag(p.countryCode), to: placeUrl(p) })),
    ];
  }, [typing, results]);

  const choose = (opt) => {
    if (!opt) return;
    setOpen(false);
    inputRef.current?.blur();
    navigate(opt.to);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setHighlight((h) => Math.min(h + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, -1));
    } else if (e.key === "Escape") {
      setOpen(false);
      setHighlight(-1);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (highlight >= 0) return choose(options[highlight]);
    if (!typing) {
      setOpen(true);
      inputRef.current?.focus();
      return;
    }
    if (options[0]) return choose(options[0]);
    setOpen(true);
  };

  const showPanel = open && (options.length > 0 || typing);
  const activeId = highlight >= 0 ? `${listId}-${highlight}` : undefined;

  return (
    <div ref={boxRef} className="relative mx-auto max-w-md px-4 md:max-w-2xl">
      <form
        role="search"
        onSubmit={submit}
        className="mt-6 flex overflow-hidden rounded-[60px] border border-white/35 bg-amber-50/10 backdrop-blur-lg transition-all duration-200 focus-within:bg-amber-50/20 focus-within:shadow-[0_4px_16px_rgba(255,255,255,0.22)]"
      >
        <label htmlFor={`${listId}-input`} className="sr-only">Search destinations and cities</label>
        <input
          id={`${listId}-input`}
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-activedescendant={activeId}
          aria-autocomplete="list"
          autoComplete="off"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 border-0 bg-transparent py-4 pl-7 pr-2 text-sm text-white outline-0 placeholder:text-white/55"
          placeholder="Search a city, region or country"
        />
        {query && (
          <button type="button" onClick={() => { setQuery(""); inputRef.current?.focus(); }} aria-label="Clear search" className="my-auto mr-1 h-8 w-8 shrink-0 cursor-pointer rounded-full text-lg text-white/60 hover:bg-white/10 hover:text-white"><X size={16} className="mx-auto" aria-hidden /></button>
        )}
        <button className="m-1 shrink-0 cursor-pointer rounded-[60px] bg-gold px-5 py-3 text-xs tracking-[1.5px] text-white transition-all duration-200 hover:bg-muted md:px-8 md:text-sm">Search</button>
      </form>

      {showPanel && (
        <div className="absolute inset-x-4 top-[calc(100%+8px)] z-40 max-h-[22rem] overflow-y-auto rounded-2xl bg-white text-left text-brown shadow-[0_20px_60px_rgba(61,43,31,0.22)]">
          <ul id={listId} role="listbox" aria-label="Search results">
            {options.map((opt, i) => (
              <li key={opt.key} role="presentation">
                {(i === 0 || options[i - 1].group !== opt.group) && (
                  <div role="presentation" className="border-t border-line/60 px-4 pb-1 pt-3 text-[0.7rem] text-tan first:border-0">{opt.group}</div>
                )}
                <div
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === highlight}
                  onMouseEnter={() => setHighlight(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(opt)}
                  className={`flex cursor-pointer items-center gap-3 px-4 py-2.5 ${i === highlight ? "bg-sand" : ""}`}
                >
                  {opt.img ? <img src={opt.img} alt="" className="h-3.5 w-5 rounded-sm object-cover" /> : <span className="flex w-5 justify-center text-gold"><CategoryIcon category={opt.category} size={16} /></span>}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm">{opt.title}</span>
                    {opt.subtitle && <span className="block truncate text-xs text-muted">{opt.subtitle}</span>}
                  </span>
                  {i === highlight && <span className="flex items-center gap-1 text-[0.7rem] text-muted" aria-hidden>Enter <CornerDownLeft size={12} /></span>}
                </div>
              </li>
            ))}
          </ul>
          {typing && loading && <p className="animate-pulse px-4 py-3 text-xs text-muted">Searching places…</p>}
          {typing && !loading && options.length === 0 && (
            <p className="px-4 py-4 text-sm text-muted">Nothing found for “{q}”. Check the spelling, or try a nearby city.</p>
          )}
        </div>
      )}
    </div>
  );
}
