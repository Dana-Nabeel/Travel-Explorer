import { forwardRef, useEffect, useState } from "react";
import Map, { NavigationControl, AttributionControl } from "react-map-gl/maplibre";
import { setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import { getMapStyle } from "./mapStyle";

// MapLibre builds its worker URL at runtime, which Vite can't see: hand it the bundled worker instead.
setWorkerUrl(workerUrl);

/** MapLibre map with the warm Horizons style. Children are react-map-gl markers/popups. */
const BaseMap = forwardRef(function BaseMap({ children, className = "", ...props }, ref) {
  const [style, setStyle] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { getMapStyle().then(setStyle).catch(() => setFailed(true)); }, []);

  if (failed) return <div className={`grid place-items-center bg-sand text-sm text-muted ${className}`}>The map couldn't load. Check your connection and reload the page.</div>;
  if (!style) return <div className={`animate-pulse bg-sand ${className}`} />;
  return (
    <div className={className}>
      <Map
        ref={ref}
        mapStyle={style}
        attributionControl={false}
        cooperativeGestures
        dragRotate={false}
        touchPitch={false}
        style={{ width: "100%", height: "100%" }}
        {...props}
      >
        <NavigationControl position="top-right" showCompass={false} />
        <AttributionControl compact position="bottom-right" />
        {children}
      </Map>
    </div>
  );
});
export default BaseMap;
