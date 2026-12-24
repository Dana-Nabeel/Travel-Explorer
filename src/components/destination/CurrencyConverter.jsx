import { useEffect, useId, useState } from "react";
import { getRates } from "../../api/currency";

const HOME_OPTIONS = ["USD", "EUR", "GBP", "JOD", "SAR", "AED", "TRY", "CAD", "AUD"];

function guessHome() {
  const saved = localStorage.getItem("home-currency");
  if (saved) return saved;
  try {
    const region = new Intl.Locale(navigator.language).maximize().region;
    const guess = { US: "USD", GB: "GBP", JO: "JOD", SA: "SAR", AE: "AED", TR: "TRY", CA: "CAD", AU: "AUD" }[region];
    if (guess) return guess;
  } catch { /* old browsers */ }
  return "USD";
}

const fmt = (n, cur) => new Intl.NumberFormat("en", { style: "currency", currency: cur, maximumFractionDigits: n >= 100 ? 0 : 2 }).format(n);

/** "How much is that in my money?" Converts from the visitor's currency to the local one. */
export default function CurrencyConverter({ local }) {
  const [home, setHome] = useState(guessHome);
  const [amount, setAmount] = useState("50");
  const [rates, setRates] = useState(null);
  const [failed, setFailed] = useState(false);
  const id = useId();

  useEffect(() => {
    let alive = true;
    setFailed(false);
    getRates(home).then((d) => alive && setRates(d)).catch(() => alive && setFailed(true));
    return () => { alive = false; };
  }, [home]);

  const changeHome = (c) => { setHome(c); localStorage.setItem("home-currency", c); };
  if (home === local) return null;
  const rate = rates?.base_code === home ? rates.rates[local] : null;
  const value = parseFloat(amount);

  return (
    <div className="mt-6 border-t border-line pt-6">
      <h4 className="mb-3 font-serif text-xl text-brown">Money</h4>
      {failed ? (
        <p className="text-sm text-muted">Exchange rates aren't available right now.</p>
      ) : (
        <>
          <div className="flex overflow-hidden rounded-xl border border-line bg-white focus-within:border-brown">
            <label htmlFor={id} className="sr-only">Amount in {home}</label>
            <input id={id} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))} className="w-full min-w-0 bg-transparent px-3 py-2.5 text-brown outline-0" />
            <select aria-label="Your currency" value={home} onChange={(e) => changeHome(e.target.value)} className="cursor-pointer border-l border-line bg-transparent px-2 text-sm text-brown outline-0">
              {[...new Set([home, ...HOME_OPTIONS])].filter((c) => c !== local).map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <p className="mt-3 text-sm text-brown" aria-live="polite">
            {rate && value > 0 ? <>≈ <strong className="font-serif text-2xl font-normal">{fmt(value * rate, local)}</strong></> : rate ? "Enter an amount" : "Loading rate…"}
          </p>
          {rate && <p className="mt-1 text-xs text-muted">1 {home} = {rate < 1 ? rate.toFixed(3) : rate.toFixed(2)} {local}, updated daily</p>}
        </>
      )}
    </div>
  );
}
