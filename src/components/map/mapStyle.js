// OpenFreeMap "positron" vector style (free, no key), recoloured to the Horizons palette.
import { REGION_TINTS } from "../../data/mapColors";

const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

const PAINT = {
  background: { "background-color": "#f4efe6" },
  park: { "fill-color": "#e9e5d3" },
  water: { "fill-color": "#cfdad8" },
  waterway: { "line-color": "#c2d0ce" },
  landcover_wood: { "fill-color": "#e4e1cf" },
  landuse_residential: { "fill-color": "#efe8db" },
  building: { "fill-color": "#ebe3d6", "fill-outline-color": "#e0d6c6" },
  boundary_2: { "line-color": "#c4b29a" },
  boundary_3: { "line-color": "#d2c4b0" },
  boundary_disputed: { "line-color": "#c4b29a" },
};
const LABEL = { "text-color": "#6b5847", "text-halo-color": "#faf8f4", "text-halo-width": 1.2, "text-halo-blur": 0.5 };

let stylePromise;
export function getMapStyle() {
  stylePromise ??= fetch(STYLE_URL)
    .then((r) => r.json())
    .then((style) => {
      style.layers = style.layers.map((l) => {
        const paint = { ...l.paint, ...PAINT[l.id] };
        if (l.type === "symbol" && l.id.startsWith("label_")) Object.assign(paint, LABEL);
        if (l.id.startsWith("water_name")) Object.assign(paint, { "text-color": "#7f9590", "text-halo-color": "#cfdad8" });
        return { ...l, paint };
      });
      // continents, each with its own pale tint; fades out as you zoom in (the shapes are coarse)
      style.sources.continents = { type: "geojson", data: "/continents.json" };
      const at = style.layers.findIndex((l) => l.id === "water");
      style.layers.splice(at, 0, {
        id: "continent-tint",
        type: "fill",
        source: "continents",
        paint: {
          "fill-color": ["match", ["get", "r"], ...Object.entries(REGION_TINTS).flat(), "#f4efe6"],
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 2.5, 1, 5, 0],
          "fill-antialias": false,
        },
      });
      return style;
    })
    .catch((e) => { stylePromise = null; throw e; });
  return stylePromise;
}
