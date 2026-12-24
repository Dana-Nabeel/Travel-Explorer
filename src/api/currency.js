// Daily exchange rates from open.er-api.com (free, no key, CORS enabled). One request per base.
const cache = new Map();
export function getRates(base = "USD") {
  if (!cache.has(base)) {
    cache.set(base, fetch(`https://open.er-api.com/v6/latest/${base}`)
      .then((r) => r.json())
      .then((d) => (d.result === "success" ? d : Promise.reject(new Error("rates"))))
      .catch((e) => { cache.delete(base); throw e; }));
  }
  return cache.get(base);
}
