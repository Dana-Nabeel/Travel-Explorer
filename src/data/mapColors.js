// Map colours. Category colours were checked with the dataviz palette validator against the map's
// land colour (no failures; colour is never the only cue — there is a legend and name labels too).
export const CATEGORY_COLORS = {
  beaches: "#2aa6a6", // sea teal
  mountains: "#3d5aa8", // slate blue
  culture: "#8f3a17", // brick
  cities: "#bd4f86", // rose
  nature: "#a39016", // olive gold
};

// Very pale continent tints, close to the cream land colour so they never compete with the pins.
export const REGION_TINTS = {
  Europe: "#ece0c9",
  Asia: "#e2e3c8",
  "Middle East": "#f1dfbb",
  Africa: "#ecd2bd",
  Americas: "#d9e2d2",
  Oceania: "#d8e2e6",
};
