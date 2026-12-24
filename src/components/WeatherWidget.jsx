import { WeatherIcon } from "./icons";
import { useEffect, useRef, useState } from "react";
import { getCurrentWeather, reverseGeocode } from "../api/weather";
import { searchPlaces } from "../api/search";

const SAVED_KEY = "weather-city";
const DEFAULT_CITY = "Paris";

// "Asia/Damascus" → "Damascus" — a decent guess when location access is denied
const cityFromTimezone = () => {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  const city = tz.split("/").pop()?.replace(/_/g, " ");
  return city && city !== "UTC" ? city : DEFAULT_CITY;
};

async function weatherForCity(name) {
  const [place] = await searchPlaces(name);
  if (!place) throw new Error(`City not found: ${name}`);
  const weather = await getCurrentWeather({ lat: place.lat, lon: place.lon });
  return { ...weather, city: place.title, cityQuery: place.title };
}

export default function WeatherWidget() {
  const [state, setState] = useState({ status: "locating" });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const inputRef = useRef(null);

  const loadCity = async (name, { approx = false, save = false } = {}) => {
    setState({ status: "loading" });
    try {
      const data = await weatherForCity(name);
      if (save) localStorage.setItem(SAVED_KEY, data.city);
      setState({ status: "ok", approx, ...data });
      return true;
    } catch {
      return false;
    }
  };

  // fallback chain: timezone guess → Paris → error
  const loadFallback = async () => {
    if (await loadCity(cityFromTimezone(), { approx: true })) return;
    if (await loadCity(DEFAULT_CITY, { approx: true })) return;
    setState({ status: "error", message: "Weather unavailable" });
  };

  useEffect(() => {
    const saved = localStorage.getItem(SAVED_KEY);
    if (saved) {
      loadCity(saved).then((ok) => !ok && loadFallback());
      return;
    }
    if (!navigator.geolocation) {
      loadFallback();
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        setState({ status: "loading" });
        try {
          const [weather, city] = await Promise.all([
            getCurrentWeather({ lat: coords.latitude, lon: coords.longitude }),
            reverseGeocode(coords.latitude, coords.longitude).catch(() => ""),
          ]);
          setState({ status: "ok", ...weather, city });
        } catch {
          loadFallback();
        }
      },
      () => loadFallback(),
      { timeout: 8000 },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const submit = async (e) => {
    e.preventDefault();
    const name = draft.trim();
    setEditing(false);
    if (!name) return;
    const prev = state;
    if (!(await loadCity(name, { save: true }))) {
      setState({ ...prev, notFound: name });
    }
  };

  const ok = state.status === "ok";

  return (
    <div className="mx-auto mb-4 w-fit max-w-[90%]">
      <div className="flex items-center justify-center gap-4 rounded-2xl border border-amber-50/20 bg-amber-50/15 px-6 py-3 text-white backdrop-blur-md">
        {ok ? (
          <WeatherIcon name={state.icon} size={36} strokeWidth={1.5} className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]" />
        ) : (
          <div className="flex h-14 w-14 animate-pulse items-center justify-center rounded-full bg-white/10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
          </div>
        )}

        <div>
          <div className="flex items-center justify-center gap-2">
            <span className="whitespace-nowrap font-serif text-2xl font-light">{ok ? `${state.temp}°C` : "--°C"}</span>
            <span className="whitespace-nowrap text-sm capitalize opacity-80">
              {ok ? state.label : state.status === "error" ? state.message : state.status === "locating" ? "Detecting location" : "Fetching weather…"}
            </span>
          </div>

          {editing ? (
            <form onSubmit={submit} className="mt-1 flex justify-center">
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={() => setEditing(false)}
                onKeyDown={(e) => e.key === "Escape" && setEditing(false)}
                placeholder="Type a city…"
                className="w-36 border-b border-white/40 bg-transparent text-center text-sm text-white outline-0 placeholder:normal-case placeholder:tracking-normal placeholder:text-white/50"
              />
            </form>
          ) : (
            (ok || state.status === "error") && (
              <button
                type="button"
                onClick={() => { setDraft(""); setEditing(true); }}
                title="Change city"
                className="group mt-0.5 flex w-full cursor-pointer items-center justify-center gap-1.5 text-sm opacity-60 transition-opacity hover:opacity-100"
              >
                {ok ? state.city : "Choose a city"}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-70" aria-hidden><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z" /></svg>
              </button>
            )
          )}
        </div>
      </div>
      {ok && (state.approx || state.notFound) && !editing && (
        <p className="mt-2 text-center text-[0.7rem] tracking-[1px] text-white/50">
          {state.notFound ? `Couldn't find “${state.notFound}”` : "Approximate location · tap the city to change it"}
        </p>
      )}
    </div>
  );
}
