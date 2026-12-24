import { Heart } from "lucide-react";
import { WeatherIcon } from "./icons";
import { Link } from "react-router-dom";
import { usePlace } from "../hooks/usePlace";
import { useFavorites } from "../context/Favorites";
import { useToast } from "../context/Toast";

export function HeartButton({ id, name, className = "" }) {
  const { has, toggle } = useFavorites();
  const toast = useToast();
  const fav = has(id);

  const onClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(id);
    toast(
      fav
        ? { message: `Removed ${name} from favorites`, action: { label: "Undo", onClick: () => toggle(id) } }
        : { message: `Saved ${name} to favorites`, action: { label: "View favorites", to: "/favorites" } },
    );
  };
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={fav ? `Remove ${name} from favorites` : `Save ${name} to favorites`}
      aria-pressed={fav}
      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-lg transition-all duration-300 active:scale-90 ${fav ? "bg-gold text-white" : "bg-cream/90 text-brown hover:bg-[#c9a89a]"} ${className}`}
    >
      <Heart size={17} strokeWidth={1.75} fill={fav ? "currentColor" : "none"} aria-hidden />
    </button>
  );
}

export default function DestinationCard({ dest, weather }) {
  const place = usePlace(dest.wiki, 500);

  return (
    <article className="dest-card group relative h-full overflow-hidden rounded-3xl bg-white shadow-[0_4px_20px_rgba(61,43,31,.07)] transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(61,43,31,.12)]">
      <Link to={`/destination/${dest.id}`} className="block h-full" aria-label={`Explore ${dest.name}`}>
        <div className="relative h-56 overflow-hidden bg-sand">
          {place?.image ? (
            <img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]" src={place.image} alt={dest.name} loading="lazy" />
          ) : (
            <div className={`h-full w-full ${place ? "bg-linear-to-br from-tan to-muted" : "animate-pulse bg-tan/30"}`} />
          )}
          <div className="absolute left-4 top-4 rounded-full bg-cream/80 px-3 py-1.5 text-sm capitalize tracking-[1.5px] text-muted backdrop-blur-sm">{dest.region}</div>
        </div>

        <div className="p-6">
          <div className="mt-1 text-sm text-tan">{dest.country}</div>
          <h3 className="mb-2 font-serif text-2xl capitalize text-brown">{dest.name}</h3>
          {place ? (
            <p className="mb-3.5 line-clamp-2 min-h-10 text-sm/relaxed text-muted">{place.extract}</p>
          ) : (
            <div className="mb-3.5 min-h-10 space-y-2 pt-1" aria-label="Loading description">
              <div className="h-3 w-full animate-pulse rounded-full bg-sand" />
              <div className="h-3 w-2/3 animate-pulse rounded-full bg-sand" />
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {dest.tags.map((t) => (
              <span key={t} className="rounded-full bg-sand px-2.5 py-1 text-xs capitalize tracking-[1px] text-muted">{t}</span>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-line/60 pt-4 text-sm text-muted">
            <span className="flex items-center gap-1.5">
              {weather ? (
                <><WeatherIcon name={weather.icon} size={16} /><span>{weather.temp}°C</span><span className="capitalize opacity-75">{weather.label}</span></>
              ) : weather === false ? (
                "Weather unavailable"
              ) : (
                <span className="h-3 w-28 animate-pulse rounded-full bg-sand" aria-label="Loading weather" />
              )}
            </span>
            <span className="text-sm text-brown underline decoration-line underline-offset-4 transition-colors group-hover:decoration-gold">View guide</span>
          </div>
        </div>
      </Link>
      <HeartButton id={dest.id} name={dest.name} className="absolute right-4 top-4" />
    </article>
  );
}
