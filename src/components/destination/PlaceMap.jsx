import { Marker } from "react-map-gl/maplibre";
import BaseMap from "../map/BaseMap";

/** One-pin map for a destination page (lazy-loaded: MapLibre is large). */
export default function PlaceMap({ dest }) {
  return (
    <BaseMap className="h-full w-full" initialViewState={{ longitude: dest.lon, latitude: dest.lat, zoom: 9 }} minZoom={2}>
      <Marker longitude={dest.lon} latitude={dest.lat} anchor="bottom">
        <div className="flex flex-col items-center">
          <span className="rounded-full bg-brown px-3.5 py-1.5 text-sm text-white shadow-[0_6px_18px_rgba(61,43,31,.3)]">{dest.name}</span>
          <span className="-mt-1 h-3 w-3 rotate-45 bg-brown" />
        </div>
      </Marker>
    </BaseMap>
  );
}
