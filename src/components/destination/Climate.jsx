import { useState } from "react";
import ErrorNote from "../ErrorNote";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Months that are comfortably warm and among the drier half of the year. */
function bestMonths(data) {
  const medianRain = [...data].map((d) => d.rain).sort((a, b) => a - b)[6];
  const pick = data.filter((d) => d.high >= 17 && d.high <= 29 && d.rain <= medianRain);
  return pick.length ? pick : data.filter((d) => d.high >= 14 && d.high <= 31);
}

/** Groups consecutive months into readable ranges: "April to June, September". */
function describeMonths(list) {
  if (!list.length) return null;
  const idx = list.map((d) => d.month);
  const runs = [];
  idx.forEach((m) => {
    const last = runs.at(-1);
    if (last && last.at(-1) === m - 1) last.push(m); else runs.push([m]);
  });
  // join December→January across the year boundary
  if (runs.length > 1 && runs[0][0] === 0 && runs.at(-1).at(-1) === 11) runs[0] = [...runs.pop(), ...runs[0]];
  return runs.map((r) => (r.length === 1 ? LONG[r[0]] : `${LONG[r[0]]} to ${LONG[r.at(-1)]}`)).join(", ");
}

const W = 720, PAD_L = 34, PAD_R = 8, COL = (W - PAD_L - PAD_R) / 12, BAR = 18;

function TempChart({ data, active, setActive, now }) {
  const H = 220, top = 14, bottom = 26;
  const lo = Math.floor(Math.min(...data.map((d) => d.low)) / 5) * 5;
  const hi = Math.ceil(Math.max(...data.map((d) => d.high)) / 5) * 5;
  const y = (v) => top + ((hi - v) / (hi - lo || 1)) * (H - top - bottom);
  const ticks = [];
  for (let t = lo; t <= hi; t += hi - lo > 25 ? 10 : 5) ticks.push(t);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Average daily high and low temperature for each month" onMouseLeave={() => setActive(null)}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={PAD_L} x2={W - PAD_R} y1={y(t)} y2={y(t)} stroke="#e8e0d4" strokeWidth="1" />
          <text x={PAD_L - 8} y={y(t) + 4} textAnchor="end" className="fill-muted text-[11px]">{t}°</text>
        </g>
      ))}
      {data.map((d, i) => {
        const cx = PAD_L + COL * i + COL / 2;
        const isNow = i === now;
        return (
          <g key={i} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} tabIndex={0} aria-label={`${LONG[i]}: high ${d.high}°, low ${d.low}°, ${d.rain} mm rain`} className="cursor-default outline-none">
            <rect x={PAD_L + COL * i} y={top} width={COL} height={H - top - bottom} fill={active === i ? "rgba(61,43,31,.05)" : "transparent"} />
            <rect x={cx - BAR / 2} y={y(d.high)} width={BAR} height={Math.max(4, y(d.low) - y(d.high))} rx="4" fill={isNow ? "#c9a84c" : "#3d2b1f"} opacity={active == null || active === i ? 1 : 0.45} />
            <text x={cx} y={H - 8} textAnchor="middle" className={`text-[11px] ${isNow ? "fill-brown font-medium" : "fill-muted"}`}>{MONTHS[i]}</text>
          </g>
        );
      })}
    </svg>
  );
}

function RainChart({ data, active, setActive, now }) {
  const H = 70;
  const max = Math.max(...data.map((d) => d.rain), 1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Average rainfall for each month" onMouseLeave={() => setActive(null)}>
      <line x1={PAD_L} x2={W - PAD_R} y1={H - 2} y2={H - 2} stroke="#e8e0d4" />
      {data.map((d, i) => {
        const h = Math.max(2, (d.rain / max) * (H - 10));
        const cx = PAD_L + COL * i + COL / 2;
        return (
          <g key={i} onMouseEnter={() => setActive(i)}>
            <rect x={PAD_L + COL * i} y="0" width={COL} height={H} fill="transparent" />
            <rect x={cx - BAR / 2} y={H - 2 - h} width={BAR} height={h} rx="3" fill={i === now ? "#c9a84c" : "#a8916f"} opacity={active == null || active === i ? 1 : 0.45} />
          </g>
        );
      })}
    </svg>
  );
}

export default function Climate({ data, error, onRetry, name }) {
  const [active, setActive] = useState(null);
  const now = new Date().getMonth();
  const shown = active ?? now;
  const best = data ? describeMonths(bestMonths(data)) : null;

  return (
    <section id="climate" className="container scroll-mt-32 pb-24">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl/[1.1] text-brown md:text-5xl/[1.1]">When to go</h2>
          <p className="mt-3 text-[0.95rem]/relaxed text-muted">
            {best ? <>Usually the most comfortable months in {name}: <strong className="font-medium text-brown">{best}</strong>.</> : "Typical temperatures and rainfall through the year."}
          </p>
        </div>
        <p className="text-sm text-muted">Averages from 2021 to 2025</p>
      </div>

      {error ? (
        <ErrorNote what="the climate data" onRetry={onRetry} />
      ) : !data ? (
        <div className="h-80 animate-pulse rounded-3xl bg-sand" />
      ) : (
        <div className="grid gap-8 rounded-3xl bg-white p-6 shadow-[0_4px_20px_rgba(61,43,31,.06)] md:p-8 lg:grid-cols-[1fr_220px]">
          <div>
            <div className="mb-1 text-sm text-brown">Daily high and low, °C</div>
            <TempChart data={data} active={active} setActive={setActive} now={now} />
            <div className="mb-1 mt-4 text-sm text-brown">Rainfall, mm per month</div>
            <RainChart data={data} active={active} setActive={setActive} now={now} />
          </div>
          <div aria-live="polite" className="self-center rounded-2xl bg-cream p-5 text-brown">
            <div className="font-serif text-2xl">{LONG[shown]}{shown === now && active == null ? " (now)" : ""}</div>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-muted">High</dt><dd>{data[shown].high}°C</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Low</dt><dd>{data[shown].low}°C</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Rainfall</dt><dd>{data[shown].rain} mm</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Rainy days</dt><dd>{data[shown].rainyDays}</dd></div>
            </dl>
            <p className="mt-4 text-xs text-muted">Hover or tab through the months to compare.</p>
          </div>
          <details className="text-sm text-muted lg:col-span-2">
            <summary className="cursor-pointer hover:text-brown">Show as a table</summary>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-brown">
                <thead><tr className="text-muted"><th className="py-1 font-normal">Month</th><th className="font-normal">High</th><th className="font-normal">Low</th><th className="font-normal">Rain</th><th className="font-normal">Rainy days</th></tr></thead>
                <tbody>{data.map((d, i) => <tr key={i} className="border-t border-line"><td className="py-1">{LONG[i]}</td><td>{d.high}°</td><td>{d.low}°</td><td>{d.rain} mm</td><td>{d.rainyDays}</td></tr>)}</tbody>
              </table>
            </div>
          </details>
        </div>
      )}
    </section>
  );
}
