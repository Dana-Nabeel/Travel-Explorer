// Static catalogue. Photos & descriptions come from the Wikivoyage / Wikipedia APIs,
// live weather comes from Open-Meteo (both free, no API key).
export const CATEGORIES = ["all", "beaches", "mountains", "culture", "cities", "nature"];

export const DESTINATIONS = [
  { id: "santorini", name: "Santorini", country: "Greece", region: "Europe", category: "beaches", lat: 36.39, lon: 25.46, wiki: "Santorini", tags: ["sunsets", "islands", "romance"] },
  { id: "bali", name: "Bali", country: "Indonesia", region: "Asia", category: "beaches", lat: -8.34, lon: 115.09, wiki: "Bali", tags: ["temples", "surf", "wellness"] },
  { id: "phuket", name: "Phuket", country: "Thailand", region: "Asia", category: "beaches", lat: 7.88, lon: 98.39, wiki: "Phuket", tags: ["islands", "nightlife", "diving"] },
  { id: "amalfi", name: "Amalfi Coast", country: "Italy", region: "Europe", category: "beaches", lat: 40.63, lon: 14.6, wiki: "Amalfi_Coast", tags: ["coastline", "food", "villages"] },
  { id: "zanzibar", name: "Zanzibar", country: "Tanzania", region: "Africa", category: "beaches", lat: -6.16, lon: 39.2, wiki: "Zanzibar", tags: ["spices", "history", "reefs"] },
  { id: "tulum", name: "Tulum", country: "Mexico", region: "Americas", category: "beaches", lat: 20.21, lon: -87.46, wiki: "Tulum", tags: ["ruins", "cenotes", "yoga"] },

  { id: "swiss-alps", name: "Swiss Alps", country: "Switzerland", region: "Europe", category: "mountains", lat: 46.56, lon: 7.9, wiki: "Swiss_Alps", tags: ["hiking", "skiing", "trains"] },
  { id: "banff", name: "Banff", country: "Canada", region: "Americas", category: "mountains", lat: 51.18, lon: -115.57, wiki: "Banff_National_Park", tags: ["lakes", "wildlife", "hiking"] },
  { id: "zermatt", name: "Zermatt", country: "Switzerland", region: "Europe", category: "mountains", lat: 46.02, lon: 7.75, wiki: "Zermatt", tags: ["matterhorn", "skiing", "car-free"] },
  { id: "chamonix", name: "Chamonix", country: "France", region: "Europe", category: "mountains", lat: 45.92, lon: 6.87, wiki: "Chamonix", tags: ["mont blanc", "climbing", "skiing"] },
  { id: "queenstown", name: "Queenstown", country: "New Zealand", region: "Oceania", category: "mountains", lat: -45.03, lon: 168.66, wiki: "Queenstown_(New_Zealand)", tags: ["adventure", "lakes", "wine"] },

  { id: "kyoto", name: "Kyoto", country: "Japan", region: "Asia", category: "culture", lat: 35.01, lon: 135.77, wiki: "Kyoto", tags: ["temples", "gardens", "tea"] },
  { id: "rome", name: "Rome", country: "Italy", region: "Europe", category: "culture", lat: 41.9, lon: 12.5, wiki: "Rome", tags: ["history", "art", "food"] },
  { id: "marrakesh", name: "Marrakesh", country: "Morocco", region: "Africa", category: "culture", lat: 31.63, lon: -8.01, wiki: "Marrakesh", tags: ["souks", "riads", "spices"] },
  { id: "cusco", name: "Cusco", country: "Peru", region: "Americas", category: "culture", lat: -13.53, lon: -71.97, wiki: "Cusco", tags: ["inca", "andes", "markets"] },
  { id: "istanbul", name: "Istanbul", country: "Türkiye", region: "Europe", category: "culture", lat: 41.01, lon: 28.98, wiki: "Istanbul", tags: ["bazaars", "mosques", "bosphorus"] },
  { id: "petra", name: "Petra", country: "Jordan", region: "Middle East", category: "culture", lat: 30.33, lon: 35.44, wiki: "Petra", tags: ["ancient", "desert", "unesco"] },

  { id: "paris", name: "Paris", country: "France", region: "Europe", category: "cities", lat: 48.86, lon: 2.35, wiki: "Paris", tags: ["museums", "cafés", "fashion"] },
  { id: "tokyo", name: "Tokyo", country: "Japan", region: "Asia", category: "cities", lat: 35.68, lon: 139.69, wiki: "Tokyo", tags: ["food", "neon", "shopping"] },
  { id: "barcelona", name: "Barcelona", country: "Spain", region: "Europe", category: "cities", lat: 41.39, lon: 2.17, wiki: "Barcelona", tags: ["gaudí", "beaches", "tapas"] },
  { id: "london", name: "London", country: "United Kingdom", region: "Europe", category: "cities", lat: 51.51, lon: -0.13, wiki: "London", tags: ["theatre", "museums", "parks"] },
  { id: "seville", name: "Seville", country: "Spain", region: "Europe", category: "cities", lat: 37.39, lon: -5.98, wiki: "Seville", tags: ["flamenco", "tapas", "palaces"] },

  { id: "cappadocia", name: "Cappadocia", country: "Türkiye", region: "Europe", category: "nature", lat: 38.64, lon: 34.83, wiki: "Cappadocia", tags: ["balloons", "valleys", "caves"] },
  { id: "machu-picchu", name: "Machu Picchu", country: "Peru", region: "Americas", category: "nature", lat: -13.16, lon: -72.55, wiki: "Machu_Picchu", tags: ["trekking", "inca", "clouds"] },
  { id: "ha-long", name: "Ha Long Bay", country: "Vietnam", region: "Asia", category: "nature", lat: 20.91, lon: 107.18, wiki: "Ha_Long_Bay", tags: ["cruises", "karsts", "kayaking"] },
  { id: "patagonia", name: "Patagonia", country: "Chile", region: "Americas", category: "nature", lat: -50.94, lon: -73.41, wiki: "Torres_del_Paine_National_Park", tags: ["glaciers", "trekking", "wild"] },
];

export const EXPERIENCES = [
  { category: "beaches", name: "Beaches", image: "Santorini" },
  { category: "mountains", name: "Mountains", image: "Banff_National_Park" },
  { category: "culture", name: "Culture", image: "Kyoto" },
  { category: "cities", name: "Cities", image: "Paris" },
  { category: "nature", name: "Nature", image: "Cappadocia" },
];

// Wikivoyage articles used for the "Inspirational journeys" stories carousel
export const STORIES = ["Trans-Siberian_Railway", "Silk_Road", "Camino_de_Santiago", "Great_Ocean_Road", "Route_66", "Inca_Trail", "Ring_Road_(Iceland)", "Karakoram_Highway", "North_Coast_500"];

export const getDestination = (id) => DESTINATIONS.find((d) => d.id === id);
