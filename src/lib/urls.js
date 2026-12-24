// URL builders shared by search, links and pages (kept tiny so they don't pull pages into the main bundle).
export const placeUrl = (p) =>
  `/place?${new URLSearchParams({ name: p.title, lat: p.lat.toFixed(4), lon: p.lon.toFixed(4), country: p.country ?? "", region: p.region ?? "" })}`;

