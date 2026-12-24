import { useEffect, useState } from "react";
import { getCurrentWeather } from "../api/weather";

const cache = {}; // shared across pages: id → weather | false (failed)

/** Current weather for a list of destinations, fetched in one Open-Meteo request. */
export function useWeatherBatch(dests) {
  const [, force] = useState(0);
  const key = dests.map((d) => d.id).join();

  useEffect(() => {
    const missing = dests.filter((d) => !(d.id in cache));
    if (!missing.length) return;
    missing.forEach((d) => (cache[d.id] = null));
    getCurrentWeather(missing)
      .then((rows) => missing.forEach((d, i) => (cache[d.id] = rows[i])))
      .catch(() => missing.forEach((d) => (cache[d.id] = false)))
      .finally(() => force((n) => n + 1));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return cache;
}
