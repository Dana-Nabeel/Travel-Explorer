import { Navigate, useSearchParams } from "react-router-dom";
import { DESTINATIONS } from "../data/destinations";
import { PlaceView } from "./DestinationPage";
import NotFound from "./NotFound";

/** /place?name=Amman&lat=31.95&lon=35.93&country=Jordan&region=Amman — any city found through search. */
export default function PlacePage() {
  const [params] = useSearchParams();
  const name = params.get("name");
  const lat = parseFloat(params.get("lat"));
  const lon = parseFloat(params.get("lon"));
  const country = params.get("country") ?? "";
  if (!name || Number.isNaN(lat) || Number.isNaN(lon)) return <NotFound />;

  // if we have a curated page for it, use that instead
  const curated = DESTINATIONS.find((d) => d.name.toLowerCase() === name.toLowerCase());
  if (curated) return <Navigate to={`/destination/${curated.id}`} replace />;

  const dest = {
    id: `place-${lat.toFixed(3)},${lon.toFixed(3)}`,
    name,
    country,
    region: params.get("region") || "",
    lat,
    lon,
    wiki: name.replace(/ /g, "_"),
    tags: [],
    custom: true,
  };
  return <PlaceView key={dest.id} dest={dest} />;
}

