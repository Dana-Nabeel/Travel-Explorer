import { useEffect, useState } from "react";
import Reveal from "../Reveal";

function LocalTime({ timezone }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  if (!timezone) return <span className="inline-block h-5 w-16 animate-pulse rounded-full bg-sand" />;
  return now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: timezone });
}

export default function FactsStrip({ dest, facts, timezone }) {
  // only show facts we actually have (custom places from search have no curated country data)
  const items = [
    facts ? null : ["Country", dest.country],
    facts && ["Capital", facts.capital],
    facts && ["Currency", facts.currency],
    facts && ["Language", facts.language],
    ["Local time", <LocalTime key="t" timezone={timezone} />],
    dest.category ? ["Best for", dest.category] : ["Coordinates", `${dest.lat.toFixed(1)}°, ${dest.lon.toFixed(1)}°`],
  ].filter(Boolean);
  return (
    <div className="container relative z-20 -mt-14">
      <Reveal stagger={0.07} y={20} className={`grid grid-cols-2 divide-line overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_rgba(61,43,31,.12)] md:divide-x ${items.length === 5 ? "md:grid-cols-5" : items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
        {items.map(([label, value]) => (
          <div key={label} className={`border-b border-line/60 px-6 py-6 text-center md:border-b-0 ${items.length % 2 ? "last:col-span-2 md:last:col-span-1" : ""}`}>
            <div className="mb-1.5 text-[0.65rem] text-tan">{label}</div>
            <div className="font-serif text-xl capitalize text-brown">{value}</div>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
