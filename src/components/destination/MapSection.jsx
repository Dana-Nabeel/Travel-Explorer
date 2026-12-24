import { lazy, Suspense } from "react";
import Reveal from "../Reveal";

const PlaceMap = lazy(() => import("./PlaceMap"));

export default function MapSection({ dest }) {
  return (
    <section id="map" className="container grid scroll-mt-32 items-center gap-12 py-24 lg:grid-cols-[1fr_1.6fr]">
      <Reveal>
        <h2 className="mb-5 font-serif text-4xl/[1.1] text-brown md:text-5xl/[1.1]">On the map</h2>
        <p className="mb-8 text-sm/[1.9] text-muted">
          {dest.name} is in {[dest.region, dest.country].filter(Boolean).reverse().join(", ")}. Zoom out to see what's around it (Ctrl + scroll, or two fingers on a phone), or open the full map to plan routes.
        </p>
        <a
          href={`https://www.openstreetmap.org/?mlat=${dest.lat}&mlon=${dest.lon}#map=11/${dest.lat}/${dest.lon}`}
          target="_blank"
          rel="noreferrer"
          className="inline-block rounded-full border border-brown px-7 py-3 text-sm text-brown transition-colors hover:bg-brown hover:text-white"
        >
          Open in OpenStreetMap
        </a>
      </Reveal>
      <Reveal delay={120} className="h-[420px] overflow-hidden rounded-3xl shadow-[0_20px_60px_rgba(61,43,31,.12)]">
        <Suspense fallback={<div className="h-full w-full animate-pulse bg-sand" />}>
          <PlaceMap dest={dest} />
        </Suspense>
      </Reveal>
    </section>
  );
}
