import { Layers } from "lucide-react";
import { X } from "lucide-react";
import { CategoryIcon, WeatherIcon } from "./icons";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Marker } from "react-map-gl/maplibre";
import BaseMap from "./map/BaseMap";
import { usePlace } from "../hooks/usePlace";
import { CATEGORY_COLORS } from "../data/mapColors";

const boundsOf = (list) => {
  const lons = list.map((d) => d.lon), lats = list.map((d) => d.lat);
  return [[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]];
};

function Thumb({ dest, className }) {
  const place = usePlace(dest.wiki, 500);
  return <div className={`overflow-hidden bg-sand ${className}`}>{place?.image && <img src={place.image} alt="" loading="lazy" className="h-full w-full object-cover" />}</div>;
}

/** Selected destination, shown over the bottom of the map. */
function PreviewCard({ dest, weather, onClose }) {
  return (
    <div className="absolute inset-x-3 bottom-3 z-10 flex h-32 overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_rgba(61,43,31,.25)] md:right-auto md:bottom-4 md:left-4 md:w-96">
      <Thumb dest={dest} className="w-32 shrink-0" />
      <div className="min-w-0 flex-1 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="truncate font-serif text-xl text-brown">{dest.name}</div>
            <div className="text-sm text-muted">{dest.country}{weather && <>, <WeatherIcon name={weather.icon} size={14} className="align-[-2px]" /> {weather.temp}°C</>}</div>
          </div>
          <button onClick={onClose} aria-label="Close preview" className="-mr-1 -mt-1 cursor-pointer rounded-full px-2 text-lg text-muted hover:text-brown"><X size={16} className="mx-auto" aria-hidden /></button>
        </div>
        <Link to={`/destination/${dest.id}`} className="mt-3 inline-block rounded-full bg-brown px-4 py-2 text-sm text-white transition-colors hover:bg-gold">View guide</Link>
      </div>
    </div>
  );
}

/**
 * Split view: a list of the (filtered) destinations beside a map with a labelled pin for each.
 * Hovering a row highlights its pin; selecting either flies the map there and opens a preview.
 */
export default function DestinationsMap({ destinations, weather, category, onCategory }) {
  const map = useRef(null);
  const listRef = useRef(null);
  const [hover, setHover] = useState(null);
  const [selected, setSelected] = useState(null);
  const [zoom, setZoom] = useState(2);
  const [legendHover, setLegendHover] = useState(null);
  const bounds = useMemo(() => boundsOf(destinations), [destinations]);
  const sel = destinations.find((d) => d.id === selected);

  // refit when the category filter changes
  useEffect(() => {
    setSelected(null);
    map.current?.fitBounds(bounds, { padding: 70, maxZoom: 5, duration: 900 });
  }, [bounds]);

  const select = (d) => {
    setSelected(d.id);
    map.current?.flyTo({ center: [d.lon, d.lat], zoom: Math.max(map.current.getZoom(), 4.5), duration: 1100, essential: true });
    listRef.current?.querySelector(`[data-id="${d.id}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  return (
    <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-[0_20px_60px_rgba(61,43,31,.1)] md:h-[600px] md:grid-cols-[320px_1fr]">
      <ul ref={listRef} className="hidden overflow-y-auto border-r border-line md:block" aria-label="Destinations on the map">
        {destinations.map((d) => {
          const w = weather[d.id];
          const on = selected === d.id;
          return (
            <li key={d.id} data-id={d.id}>
              <button
                onClick={() => select(d)}
                onMouseEnter={() => setHover(d.id)}
                onMouseLeave={() => setHover(null)}
                aria-pressed={on}
                className={`flex w-full cursor-pointer items-center gap-3 border-b border-line/70 px-4 py-3 text-left transition-colors ${on ? "bg-sand" : "hover:bg-cream"}`}
              >
                <Thumb dest={d} className="h-14 w-14 shrink-0 rounded-xl" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-lg/tight text-brown">{d.name}</span>
                  <span className="flex items-center gap-1.5 truncate text-sm text-muted">
                    <CategoryIcon category={d.category} size={13} strokeWidth={2} className="shrink-0" style={{ color: CATEGORY_COLORS[d.category] }} />
                    {d.country}
                  </span>
                </span>
                {w && <span className="flex shrink-0 items-center gap-1 text-sm text-brown"><WeatherIcon name={w.icon} size={15} className="text-tan" />{w.temp}°</span>}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="relative h-[480px] md:h-full">
        <div className="absolute left-3 top-3 z-10 max-w-[calc(100%-4.5rem)]">
          <div role="group" aria-label="Trip styles" className="flex flex-wrap gap-0.5 rounded-2xl bg-white/92 p-1 shadow-[0_4px_14px_rgba(61,43,31,.12)] backdrop-blur-sm">
            <button
              onClick={() => onCategory("all")}
              aria-pressed={category === "all"}
              className={`flex cursor-pointer items-center gap-1 rounded-full py-1 pl-1 pr-2.5 text-xs transition-colors ${category === "all" ? "bg-brown text-white" : "text-brown hover:bg-sand"}`}
            >
              <span className="grid h-5 w-5 place-items-center"><Layers size={13} strokeWidth={2} aria-hidden /></span>
              All
            </button>
            {Object.entries(CATEGORY_COLORS).map(([cat, color]) => {
              const on = category === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onCategory(cat)}
                  onMouseEnter={() => setLegendHover(cat)}
                  onMouseLeave={() => setLegendHover(null)}
                  onFocus={() => setLegendHover(cat)}
                  onBlur={() => setLegendHover(null)}
                  aria-pressed={on}
                  className={`flex cursor-pointer items-center gap-1 rounded-full py-1 pl-1 pr-2.5 text-xs capitalize transition-colors ${on ? "bg-brown text-white" : "text-brown hover:bg-sand"}`}
                >
                  <span className="grid h-5 w-5 place-items-center rounded-full text-white" style={{ background: color }}>
                    <CategoryIcon category={cat} size={11} strokeWidth={2.25} />
                  </span>
                  {cat}
                </button>
              );
            })}
          </div>
          {zoom < 4 && <p className="pointer-events-none mt-2 w-fit rounded-full bg-white/90 px-3 py-1 text-xs text-muted shadow-sm">Hover an icon or zoom in to see names</p>}
        </div>
        <BaseMap
          ref={map}
          className="h-full w-full"
          initialViewState={{ bounds, fitBoundsOptions: { padding: 70, maxZoom: 5 } }}
          minZoom={0.8}
          onClick={() => setSelected(null)}
          onZoom={(e) => setZoom(e.viewState.zoom)}
          onLoad={(e) => setZoom(e.target.getZoom())}
        >
          {destinations.map((d) => {
            const active = selected === d.id || hover === d.id;
            const labelled = active || zoom >= 4; // labels only where they have room to breathe
            const color = CATEGORY_COLORS[d.category];
            const dimmed = legendHover && legendHover !== d.category;
            return (
              <Marker key={d.id} longitude={d.lon} latitude={d.lat} anchor="bottom" style={{ zIndex: active ? 2 : 1, opacity: dimmed ? 0.25 : 1, transition: "opacity .2s" }}
                onClick={(e) => { e.originalEvent.stopPropagation(); select(d); }}>
                <button
                  aria-label={`${d.name}, ${d.country}`}
                  onMouseEnter={() => setHover(d.id)}
                  onMouseLeave={() => setHover(null)}
                  className="map-pin flex cursor-pointer flex-col items-center"
                >
                  {labelled ? (
                    <span
                      className={`flex items-center gap-1.5 whitespace-nowrap rounded-full py-1 pl-1 pr-3 text-[0.8rem] shadow-[0_4px_14px_rgba(61,43,31,.25)] transition-colors duration-200 ${active ? "text-white" : "bg-white text-brown"}`}
                      style={active ? { background: color } : undefined}
                    >
                      <span className="grid h-5 w-5 place-items-center rounded-full text-white" style={{ background: active ? "rgba(255,255,255,.22)" : color }}>
                        <CategoryIcon category={d.category} size={12} strokeWidth={2.25} />
                      </span>
                      {d.name}
                      {weather[d.id] && <span className={active ? "text-white/75" : "text-tan"}>{weather[d.id].temp}°</span>}
                    </span>
                  ) : (
                    <span className="mb-1 grid h-7 w-7 place-items-center rounded-full border-2 border-white text-white shadow-[0_2px_8px_rgba(61,43,31,.35)] transition-transform duration-200 hover:scale-115" style={{ background: color }}>
                      <CategoryIcon category={d.category} size={14} strokeWidth={2.25} />
                    </span>
                  )}
                </button>
              </Marker>
            );
          })}
        </BaseMap>
        {sel && <PreviewCard dest={sel} weather={weather[sel.id]} onClose={() => setSelected(null)} />}
      </div>
    </div>
  );
}
