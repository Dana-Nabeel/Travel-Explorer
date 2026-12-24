import { Heart } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { DESTINATIONS } from "../data/destinations";
import { useFavorites } from "../context/Favorites";
import { useToast } from "../context/Toast";
import { useWeatherBatch } from "../hooks/useWeatherBatch";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import DestinationCard from "../components/DestinationCard";
import usePageTitle from "../hooks/usePageTitle";

export default function Favorites() {
  usePageTitle("Favorites");
  const { ids, clear, restore } = useFavorites();
  const toast = useToast();
  const clearAll = () => {
    const before = ids;
    clear();
    toast({ message: `Cleared ${before.length} favorites`, action: { label: "Undo", onClick: () => restore(before) } });
  };
  const favs = ids.map((id) => DESTINATIONS.find((d) => d.id === id)).filter(Boolean);
  const weather = useWeatherBatch(favs);
  const root = useRef(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from(".dest-card, .fav-empty", { autoAlpha: 0, y: 40, duration: 0.8, stagger: 0.08, delay: 0.25, ease: "power3.out", clearProps: "all" });
  }, { scope: root });

  const countries = new Set(favs.map((d) => d.country)).size;

  return (
    <div ref={root} className="min-h-screen bg-cream pb-24 pt-36">
      <div className="container">
        <header className="fav-head mb-12">
          <h1 className="font-serif text-5xl/[1.1] text-brown md:text-6xl/[1.1]">Your favorites</h1>
          <p className="mt-3 max-w-xl text-[0.95rem]/relaxed text-muted">
            {favs.length
              ? `${favs.length} destination${favs.length > 1 ? "s" : ""} across ${countries} countr${countries > 1 ? "ies" : "y"} — your next journey starts here.`
              : "Tap the heart on any destination to keep it here."}
          </p>
          {favs.length > 0 && (
            <button onClick={clearAll} className="mt-6 cursor-pointer text-xs text-muted underline-offset-4 hover:text-brown hover:underline">
              Clear all
            </button>
          )}
        </header>

        {favs.length ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {favs.map((d) => <DestinationCard key={d.id} dest={d} weather={weather[d.id]} />)}
          </div>
        ) : (
          <div className="fav-empty mx-auto max-w-md rounded-3xl border border-dashed border-line bg-white/60 p-12 text-center">
            <Heart size={48} strokeWidth={1.25} className="mx-auto mb-4 text-tan" aria-hidden />
            <p className="mb-6 font-serif text-2xl text-brown">No favorites yet</p>
            <Link to={{ pathname: "/", hash: "#destinations" }} className="inline-block rounded-full bg-brown px-8 py-3 text-sm capitalize tracking-[2px] text-white transition-colors hover:bg-gold">
              Browse destinations
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
