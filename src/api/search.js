// Open-Meteo geocoding (places) + Hipolabs universities list (destination pages) — both free, no key.
export async function searchPlaces(q, signal) {
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en`, { signal });
  const d = await res.json();
  return (d.results ?? []).map((r) => ({
    type: "place",
    id: `p-${r.id}`,
    title: r.name,
    subtitle: [r.admin1, r.country].filter(Boolean).join(", "),
    country: r.country,
    region: r.admin1 && r.admin1 !== r.name ? r.admin1 : "",
    countryCode: r.country_code,
    lat: r.latitude,
    lon: r.longitude,
  }));
}

/**
 * Universities in a country. The API returns them alphabetically, so we put the ones named
 * after `prefer` places (the city, the capital) first, then sample evenly across the alphabet.
 */
export async function getUniversitiesByCountry(country, limit = 6, prefer = []) {
  const res = await fetch(`https://universities.hipolabs.com/search?country=${encodeURIComponent(country)}`);
  const all = await res.json();
  const words = prefer.filter(Boolean).map((w) => w.toLowerCase());
  const preferred = all.filter((u) => words.some((w) => u.name.toLowerCase().includes(w)));
  const rest = all.filter((u) => !preferred.includes(u));
  const step = Math.max(1, Math.floor(rest.length / limit));
  const sampled = rest.filter((_, i) => i % step === 0);
  const d = [...preferred.slice(0, Math.ceil(limit / 2)), ...sampled].slice(0, limit);
  return d.map((u) => ({ name: u.name, url: u.web_pages?.[0], domain: u.domains?.[0], state: u["state-province"] }));
}

/** Full search for the universities page (name and/or country). */
export async function findUniversities({ name = "", country = "" }, signal) {
  const params = new URLSearchParams();
  if (name) params.set("name", name);
  if (country) params.set("country", country);
  const res = await fetch(`https://universities.hipolabs.com/search?${params}`, { signal });
  if (!res.ok) throw new Error(`universities ${res.status}`);
  const all = await res.json();
  const seen = new Set(); // the dataset has a few duplicates
  return all
    .filter((u) => !seen.has(u.name + u.country) && seen.add(u.name + u.country))
    .map((u) => ({ name: u.name, country: u.country, code: u.alpha_two_code?.toLowerCase(), url: u.web_pages?.[0], domain: u.domains?.[0], state: u["state-province"] }));
}
