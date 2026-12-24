import { Link } from "react-router-dom";
import { useAsync } from "../../hooks/useAsync";
import { getUniversitiesByCountry } from "../../api/search";
import { uniCountryByLabel } from "../../data/uniCountries";
import UniMonogram from "../UniMonogram";
import ErrorNote from "../ErrorNote";

/** A quiet extra at the end of a place page: for visitors thinking of staying longer. */
export default function StudyHere({ dest, facts }) {
  const { data, loading, error, retry } = useAsync(() => (facts ? getUniversitiesByCountry(facts.uni, 3, [dest.name, facts.capital]) : Promise.resolve([])), [facts?.uni]);
  if (!loading && !error && !data?.length) return null;
  const hasPage = uniCountryByLabel(dest.country);

  return (
    <section id="study-here" className="container scroll-mt-32 pb-24">
      <div className="rounded-3xl bg-sand p-8 md:p-10">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-3xl/[1.15] text-brown">Staying longer? Study in {dest.country}</h2>
            <p className="mt-2 text-[0.95rem] text-muted">A few universities to start with, if a trip turns into a semester.</p>
          </div>
          {hasPage && (
            <Link to={`/universities?country=${encodeURIComponent(dest.country)}`} className="shrink-0 text-sm text-brown underline decoration-line underline-offset-4 hover:decoration-brown">
              See all universities in {dest.country}
            </Link>
          )}
        </div>
        {error ? (
          <ErrorNote what="universities" onRetry={retry} />
        ) : (
          <div className="grid gap-3 md:grid-cols-3">
            {(data ?? Array.from({ length: 3 })).map((u, i) =>
              u ? (
                <a key={u.name} href={u.url} target="_blank" rel="noreferrer" className="flex min-w-0 items-center gap-3 rounded-2xl bg-white p-4 transition-shadow hover:shadow-[0_6px_20px_rgba(61,43,31,.08)]">
                  <UniMonogram name={u.name} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.95rem] text-brown">{u.name}</span>
                    <span className="block truncate text-xs text-muted">{u.domain}<span className="sr-only"> (opens in a new tab)</span></span>
                  </span>
                </a>
              ) : (
                <div key={i} className="h-[72px] animate-pulse rounded-2xl bg-white/60" />
              ),
            )}
          </div>
        )}
      </div>
    </section>
  );
}
