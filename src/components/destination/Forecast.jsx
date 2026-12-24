import { Droplets } from "lucide-react";
import { WeatherIcon } from "../icons";
import Reveal from "../Reveal";
import ErrorNote from "../ErrorNote";

const day = (date, i, tz) => (i === 0 ? "Today" : new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", timeZone: tz }));

export default function Forecast({ daily, timezone, error, onRetry }) {
  return (
    <section id="forecast" className="container scroll-mt-32 py-24">
      <Reveal className="mb-10">
        <h2 className="font-serif text-4xl/[1.1] text-brown md:text-5xl/[1.1]">Next 7 days</h2>
        <p className="mt-3 text-[0.95rem] text-muted">Daily highs and lows, with the chance of rain.</p>
      </Reveal>
      {error ? <ErrorNote what="the forecast" onRetry={onRetry} /> : (
      <Reveal stagger={0.06} y={24} className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {(daily ?? Array.from({ length: 7 })).map((d, i) =>
          d ? (
            <div key={d.date} className={`rounded-3xl p-5 text-center transition-transform duration-300 hover:-translate-y-1 ${i === 0 ? "bg-brown text-white" : "bg-white text-brown shadow-[0_4px_20px_rgba(61,43,31,.06)]"}`}>
              <div className={`mb-3 text-xs ${i === 0 ? "text-champagne" : "text-tan"}`}>{day(d.date, i, timezone)}</div>
              <WeatherIcon name={d.icon} size={34} strokeWidth={1.5} className={`mx-auto mb-3 ${i === 0 ? "text-champagne" : "text-tan"}`} />
              <div className="font-serif text-2xl">{d.max}°<span className="ml-1 text-base opacity-50">{d.min}°</span></div>
              <div className={`mt-1 text-xs capitalize ${i === 0 ? "text-white/60" : "text-muted"}`}>{d.label}</div>
              {d.rain != null && <div className={`mt-2 text-[0.7rem] ${i === 0 ? "text-white/50" : "text-tan"}`}><Droplets size={12} className="mr-1 inline-block align-[-1px]" aria-hidden />{d.rain}%</div>}
            </div>
          ) : (
            <div key={i} className="h-48 animate-pulse rounded-3xl bg-sand" />
          ),
        )}
      </Reveal>
      )}
    </section>
  );
}
