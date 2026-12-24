import { WeatherIcon } from "../icons";
import CurrencyConverter from "./CurrencyConverter";
import Reveal from "../Reveal";

export default function Overview({ dest, intro, current, loading, currency }) {
  const [first, ...rest] = intro ?? [];
  return (
    <section id="overview" className="container grid scroll-mt-32 gap-14 py-24 lg:grid-cols-[1.6fr_1fr]">
      <Reveal>
        <h2 className="mb-8 font-serif text-4xl/[1.1] text-brown md:text-5xl/[1.1]">About {dest.name}</h2>
        {loading ? (
          <div className="space-y-3">{[100, 95, 98, 70].map((w, i) => <div key={i} className="h-3.5 animate-pulse rounded-full bg-sand" style={{ width: `${w}%` }} />)}</div>
        ) : (
          <div className="space-y-5 text-[0.95rem]/[1.9] text-muted">
            {first && <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-gold">{first}</p>}
            {rest.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}
      </Reveal>

      <Reveal delay={150} className="self-start rounded-3xl bg-sand p-8 lg:sticky lg:top-28">
        <h3 className="mb-6 font-serif text-2xl text-brown">At a glance</h3>
        <dl className="space-y-5 text-sm">
          {[
            ["Right now", current ? <span className="inline-flex items-center gap-1.5"><WeatherIcon name={current.icon} size={16} />{current.temp}°C, {current.label}</span> : "…"],
            ["Humidity", current ? `${current.humidity}%` : "…"],
            ["Wind", current ? `${current.wind} km/h` : "…"],
            ["Coordinates", `${dest.lat.toFixed(2)}°, ${dest.lon.toFixed(2)}°`],
            dest.region && ["Region", dest.region],
          ].filter(Boolean).map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
              <dt className="text-muted">{k}</dt>
              <dd className="text-right text-brown first-letter:uppercase">{v}</dd>
            </div>
          ))}
        </dl>
        {currency && <CurrencyConverter local={currency} />}
      </Reveal>
    </section>
  );
}
