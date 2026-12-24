import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { DESTINATIONS, getDestination } from "../data/destinations";
import { COUNTRIES, CURRENCY_BY_CODE } from "../data/countries";
import { getClimate, getForecast } from "../api/weather";
import { getGallery, getGuide } from "../api/wiki";
import { useAsync } from "../hooks/useAsync";
import { usePlace } from "../hooks/usePlace";
import { useWeatherBatch } from "../hooks/useWeatherBatch";
import usePageTitle from "../hooks/usePageTitle";
import DestinationHero from "../components/destination/DestinationHero";
import FactsStrip from "../components/destination/FactsStrip";
import Overview from "../components/destination/Overview";
import GuideTabs from "../components/destination/GuideTabs";
import Forecast from "../components/destination/Forecast";
import Climate from "../components/destination/Climate";
import Gallery from "../components/destination/Gallery";
import MapSection from "../components/destination/MapSection";
import StudyHere from "../components/destination/StudyHere";
import DestinationCard from "../components/DestinationCard";
import Reveal from "../components/Reveal";
import NotFound from "./NotFound";
import SectionNav from "../components/destination/SectionNav";
import { uniCountryByLabel } from "../data/uniCountries";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "guide", label: "Travel guide" },
  { id: "forecast", label: "Weather" },
  { id: "climate", label: "When to go" },
  { id: "photos", label: "Photos" },
  { id: "map", label: "Map" },
  { id: "similar", label: "Similar places" },
  { id: "study-here", label: "Study here" },
];

export default function DestinationPage() {
  const { id } = useParams();
  const dest = getDestination(id);
  return dest ? <PlaceView key={dest.id} dest={dest} /> : <NotFound />;
}

/**
 * The full place page. Works for a catalogue destination, or for any place found through search
 * (dest.custom = true: no curated tags/category, no favorites, no "similar" list).
 */
export function PlaceView({ dest }) {
  usePageTitle(dest.name);
  const facts = COUNTRIES[dest.country];
  const uniCountry = facts?.uni ?? uniCountryByLabel(dest.country)?.api ?? dest.country;
  const place = usePlace(dest.wiki, 1280);
  const weather = useAsync(() => getForecast(dest.lat, dest.lon), [dest.id, dest.lat, dest.lon]);
  const climate = useAsync(() => getClimate(dest.lat, dest.lon), [dest.id, dest.lat, dest.lon]);
  const guide = useAsync(() => getGuide(dest.wiki), [dest.id]);
  const gallery = useAsync(() => getGallery(dest.wiki), [dest.id]);

  const intro = guide.data?.intro?.length ? guide.data.intro : place?.extract ? [place.extract] : null;

  return (
    <>
      <DestinationHero dest={dest} place={place} facts={facts} current={weather.data?.current} />
      <FactsStrip dest={dest} facts={facts} timezone={weather.data?.timezone} />
      <SectionNav sections={SECTIONS} />
      <Overview dest={dest} intro={intro} current={weather.data?.current} loading={guide.loading && !place} currency={CURRENCY_BY_CODE[facts?.code ?? uniCountryByLabel(dest.country)?.code]} />
      <GuideTabs sections={guide.data?.sections} url={place?.url} loading={guide.loading} />
      <Forecast daily={weather.data?.daily} timezone={weather.data?.timezone} error={weather.error} onRetry={weather.retry} />
      <Climate data={climate.data} error={climate.error} onRetry={climate.retry} name={dest.name} />
      <Gallery photos={gallery.data} loading={gallery.loading} name={dest.name} />
      <MapSection dest={dest} />
      {!dest.custom && <Similar dest={dest} />}
      <StudyHere dest={dest} facts={facts ?? { uni: uniCountry }} />
      {!dest.custom && <PrevNext dest={dest} />}
    </>
  );
}

function Similar({ dest }) {
  const list = DESTINATIONS.filter((d) => d.category === dest.category && d.id !== dest.id).slice(0, 3);
  const weather = useWeatherBatch(list);
  if (!list.length) return null;
  return (
    <section id="similar" className="container scroll-mt-32 py-24">
      <Reveal className="mb-10">
        <h2 className="font-serif text-4xl/[1.1] text-brown md:text-5xl/[1.1]">More {dest.category} trips</h2>
      </Reveal>
      <Reveal stagger={0.1} className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {list.map((d) => <DestinationCard key={d.id} dest={d} weather={weather[d.id]} />)}
      </Reveal>
    </section>
  );
}

function PrevNext({ dest }) {
  const i = DESTINATIONS.findIndex((d) => d.id === dest.id);
  const prev = DESTINATIONS[(i - 1 + DESTINATIONS.length) % DESTINATIONS.length];
  const next = DESTINATIONS[(i + 1) % DESTINATIONS.length];
  return (
    <nav className="grid border-t border-line md:grid-cols-2" aria-label="More destinations">
      {[[prev, "Previous"], [next, "Next"]].map(([d, label], k) => (
        <Link key={d.id} to={`/destination/${d.id}`} className={`group bg-cream px-8 py-12 transition-colors hover:bg-sand md:px-16 ${k ? "text-right md:border-l md:border-line" : ""}`}>
          <span className={`mb-2 flex items-center gap-1.5 text-xs text-tan ${k ? "justify-end" : ""}`}>{!k && <ArrowLeft size={14} aria-hidden />}{label}{k ? <ArrowRight size={14} aria-hidden /> : null}</span>
          <span className="font-serif text-4xl text-brown transition-colors group-hover:text-gold">{d.name}</span>
          <span className="block text-sm text-muted">{d.country}</span>
        </Link>
      ))}
    </nav>
  );
}
