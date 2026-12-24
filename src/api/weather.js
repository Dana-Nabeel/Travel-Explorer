// Open-Meteo (open-source weather API, no key) + BigDataCloud client reverse geocoding (no key).

// WMO weather codes → label + icon key (rendered with Lucide by <WeatherIcon>); third item = night variant
const WMO = {
  0: ["clear sky", "sun", "moon"], 1: ["mainly clear", "cloud-sun", "cloud-moon"], 2: ["partly cloudy", "cloud-sun", "cloud-moon"], 3: ["overcast", "cloud"],
  45: ["fog", "fog"], 48: ["rime fog", "fog"],
  51: ["light drizzle", "drizzle"], 53: ["drizzle", "drizzle"], 55: ["heavy drizzle", "drizzle"], 56: ["freezing drizzle", "drizzle"], 57: ["freezing drizzle", "drizzle"],
  61: ["light rain", "rain"], 63: ["rain", "rain"], 65: ["heavy rain", "rain"], 66: ["freezing rain", "rain"], 67: ["freezing rain", "rain"],
  71: ["light snow", "snow"], 73: ["snow", "snow"], 75: ["heavy snow", "snowflake"], 77: ["snow grains", "snow"],
  80: ["rain showers", "rain"], 81: ["rain showers", "rain"], 82: ["violent showers", "storm"], 85: ["snow showers", "snow"], 86: ["snow showers", "snowflake"],
  95: ["thunderstorm", "storm"], 96: ["thunderstorm & hail", "storm"], 99: ["thunderstorm & hail", "storm"],
};

export function describe(code, isDay = 1) {
  const [label, day, night] = WMO[code] ?? ["unknown", "unknown"];
  return { label, icon: !isDay && night ? night : day };
}

/** Current weather for several points in ONE request (Open-Meteo accepts comma-separated coords). */
export async function getCurrentWeather(points) {
  const list = Array.isArray(points) ? points : [points];
  const lat = list.map((p) => p.lat).join(",");
  const lon = list.map((p) => p.lon).join(",");
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day`);
  if (!res.ok) throw new Error(`open-meteo ${res.status}`);
  const data = await res.json();
  const rows = (Array.isArray(data) ? data : [data]).map(({ current }) => ({
    temp: Math.round(current.temperature_2m),
    ...describe(current.weather_code, current.is_day),
  }));
  return Array.isArray(points) ? rows : rows[0];
}

export async function reverseGeocode(lat, lon) {
  const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
  if (!res.ok) throw new Error(`geocode ${res.status}`);
  const d = await res.json();
  return d.city || d.locality || d.principalSubdivision || d.countryName || "";
}

/** Current weather + 7-day forecast + the place's timezone, in one Open-Meteo call. */
export async function getForecast(lat, lon) {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day,relative_humidity_2m,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`,
  );
  if (!res.ok) throw new Error(`open-meteo ${res.status}`);
  const d = await res.json();
  return {
    timezone: d.timezone,
    current: {
      temp: Math.round(d.current.temperature_2m),
      humidity: d.current.relative_humidity_2m,
      wind: Math.round(d.current.wind_speed_10m),
      ...describe(d.current.weather_code, d.current.is_day),
    },
    daily: d.daily.time.map((date, i) => ({
      date,
      max: Math.round(d.daily.temperature_2m_max[i]),
      min: Math.round(d.daily.temperature_2m_min[i]),
      rain: d.daily.precipitation_probability_max?.[i] ?? null,
      ...describe(d.daily.weather_code[i]),
    })),
  };
}

const climateCache = new Map();
/**
 * Typical weather for each month, averaged over the last five full years of Open-Meteo's
 * historical archive. Returns 12 entries: { month, high, low, rain (mm), rainyDays }.
 */
export function getClimate(lat, lon) {
  const key = `${lat.toFixed(2)},${lon.toFixed(2)}`;
  if (climateCache.has(key)) return climateCache.get(key);
  const end = new Date().getFullYear() - 1;
  const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${end - 4}-01-01&end_date=${end}-12-31&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`;
  const p = fetch(url)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`climate ${r.status}`))))
    .then(({ daily }) => {
      const m = Array.from({ length: 12 }, () => ({ hi: 0, lo: 0, n: 0, rain: 0, wet: 0 }));
      daily.time.forEach((t, i) => {
        const hi = daily.temperature_2m_max[i], lo = daily.temperature_2m_min[i], pr = daily.precipitation_sum[i];
        if (hi == null || lo == null) return;
        const b = m[+t.slice(5, 7) - 1];
        b.hi += hi; b.lo += lo; b.n++; b.rain += pr ?? 0; if (pr >= 1) b.wet++;
      });
      const years = 5;
      return m.map((b, month) => ({
        month,
        high: Math.round(b.hi / b.n),
        low: Math.round(b.lo / b.n),
        rain: Math.round(b.rain / years),
        rainyDays: Math.round(b.wet / years),
      }));
    })
    .catch((e) => { climateCache.delete(key); throw e; });
  climateCache.set(key, p);
  return p;
}
