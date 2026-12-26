# Horizons: Travel Explorer

A travel site for finding a place, checking the weather there today, reading the guide and seeing the best months to go. Built with React, running entirely on free, keyless APIs.

**[Live demo](https://travel-explorer-amber.vercel.app)**

![Horizons home page](docs/screenshots/home.jpg)

## What you can do

- **Browse 26 destinations** in a grid or on a map, filtered by trip style (beaches, mountains, culture, cities, nature). The filter, page and view live in the URL, so links can be shared and Back works.
- **Search any city or region in the world**, not only the curated list. Every result opens its own page inside the site.
- **Open a destination page** with:
  - an overview and the essentials from the Wikivoyage guide
  - a 7-day forecast and the local time
  - **When to go**: average temperature and rainfall for each month, from five years of weather history, with a suggestion of the most comfortable months
  - a photo gallery with a keyboard-friendly lightbox
  - a map, quick facts and a currency converter
  - similar places, and a short list of universities for anyone staying longer
- **Save favorites**, with an undo toast, kept in the browser.

| Destinations | Map view |
|---|---|
| ![Destinations grid](docs/screenshots/destinations.jpg) | ![Map view with trip-style legend](docs/screenshots/map.jpg) |

| Destination page | When to go |
|---|---|
| ![Kyoto destination page](docs/screenshots/destination.jpg) | ![Monthly climate chart](docs/screenshots/when-to-go.jpg) |

## Built with

- [React 19](https://react.dev) and [React Router 7](https://reactrouter.com), bundled with [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [MapLibre GL](https://maplibre.org) through [react-map-gl](https://visgl.github.io/react-map-gl/), with a custom map style in the site's palette
- [GSAP](https://gsap.com) for the intro animation and filter transitions
- [Swiper](https://swiperjs.com) for the journeys carousel
- [Lucide](https://lucide.dev) icons

## Data sources

All free and with no API key needed.

| Data | Source |
|---|---|
| Current weather, forecast, place search | [Open-Meteo](https://open-meteo.com) |
| Monthly climate (2021 to 2025) | [Open-Meteo Historical Weather](https://open-meteo.com/en/docs/historical-weather-api) |
| Guides, summaries and photos | [Wikivoyage](https://www.wikivoyage.org) and [Wikipedia](https://www.wikipedia.org) / Wikimedia Commons |
| Map tiles | [OpenFreeMap](https://openfreemap.org), data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors |
| Continent shapes | [Natural Earth](https://www.naturalearthdata.com) (public domain) |
| Exchange rates | [open.er-api.com](https://www.exchangerate-api.com/docs/free) |
| Universities | [Hipolabs university domains list](https://github.com/Hipo/university-domains-list) |
| Your approximate city | [BigDataCloud](https://www.bigdatacloud.com) reverse geocoding |
| Flags | [flagcdn.com](https://flagcdn.com) |

## Getting started

You need [Node.js](https://nodejs.org) 20.19 or newer (or 22.12+).

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |

## Project structure

```
src/
  api/          Calls to the weather, wiki, search and currency APIs
  components/   Page sections and shared UI
    destination/  Sections of a destination page
    map/          Base map and its custom style
  context/      Favorites and toast providers
  data/         Destinations, countries, map colours
  hooks/        Data loading and page helpers
  lib/          GSAP setup and URL builders
  pages/        Routes: home, destination, place, favorites, universities
public/         Favicon, continent shapes, hosting redirects
```

## Deploying

The site is a single-page app, so every route has to serve `index.html`. The repo includes the rewrite for both common hosts:

- **Vercel**: `vercel.json`
- **Netlify**: `public/_redirects`

Build with `npm run build` and publish the `dist/` folder.

## Notes

- To show your own links in the footer, fill in `src/data/site.js`.
- The map library (MapLibre) is large, so it only loads when a map is opened.
- Motion is reduced for visitors who turn on "reduce motion" in their system settings.

---

© 2026 Developer Dana Nabeel Salem
