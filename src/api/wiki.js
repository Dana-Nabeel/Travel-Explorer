// Wikivoyage / Wikipedia REST "page summary" API — free, no key, CORS enabled.
const cache = new Map();

const isPhoto = (url = "") => url && !/\.(svg|png|gif)(\?|$)/i.test(url) && !/(map|flag|locator|districts)/i.test(url);

// thumbnails are 330px by default; Wikimedia also serves standard steps like 500 / 960 / 1280px
const resize = (url, width) => url.replace(/\/\d+px-/, `/${width}px-`);

async function summary(site, title) {
  const res = await fetch(`https://en.${site}.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
  if (!res.ok) throw new Error(`${site} ${res.status}`);
  return res.json();
}

/** Returns { title, extract, image, url } using Wikivoyage first, Wikipedia as fallback. */
export function getPlace(title, width = 960) {
  const key = `${title}@${width}`;
  if (!cache.has(key)) {
    const job = (async () => {
      let voy = null;
      try { voy = await summary("wikivoyage", title); } catch { /* fall through */ }
      let thumb = voy?.thumbnail?.source;
      let extract = voy?.extract;
      let url = voy?.content_urls?.desktop?.page;

      if (!isPhoto(thumb) || !extract) {
        try {
          const wp = await summary("wikipedia", title);
          if (!isPhoto(thumb) && isPhoto(wp?.thumbnail?.source)) thumb = wp.thumbnail.source;
          extract ||= wp?.extract;
          url ||= wp?.content_urls?.desktop?.page;
        } catch { /* ignore */ }
      }
      return {
        title: voy?.title ?? title.replace(/_/g, " "),
        extract: extract ?? "",
        image: isPhoto(thumb) && thumb.includes("/thumb/") ? resize(thumb, width) : isPhoto(thumb) ? thumb : null,
        url,
      };
    })();
    job.catch(() => cache.delete(key));
    cache.set(key, job);
  }
  return cache.get(key);
}

const GUIDE_SECTIONS = ["Understand", "Get in", "Get around", "See", "Do", "Eat", "Stay safe"];
const VOY_API = "https://en.wikivoyage.org/w/api.php?format=json&formatversion=2&origin=*";

const paragraphs = (text, max) =>
  text
    .replace(/^===+.*===+$/gm, "") // drop sub-headings
    .split("\n")
    .map((p) => p.trim())
    .filter((p) => p.length > 60) // skip list fragments / one-liners
    .slice(0, max);

/** Wikivoyage article split into { intro, sections: [{ title, paragraphs }] }. */
export async function getGuide(title) {
  const res = await fetch(`${VOY_API}&action=query&prop=extracts&explaintext=1&exsectionformat=wiki&redirects=1&titles=${encodeURIComponent(title)}`);
  const data = await res.json();
  const text = data?.query?.pages?.[0]?.extract ?? "";
  const parts = text.split(/^== (.+?) ==$/m); // [intro, title1, body1, title2, body2, …]
  const sections = [];
  for (let i = 1; i < parts.length; i += 2) {
    const name = parts[i].trim();
    if (GUIDE_SECTIONS.includes(name)) {
      const paras = paragraphs(parts[i + 1] ?? "", 4);
      if (paras.length) sections.push({ title: name, paragraphs: paras });
    }
  }
  sections.sort((a, b) => GUIDE_SECTIONS.indexOf(a.title) - GUIDE_SECTIONS.indexOf(b.title));
  return { intro: paragraphs(parts[0] ?? "", 3), sections };
}

/** Photos used in the Wikivoyage article (JPEGs only — skips logos, icons, maps). */
export async function getGallery(title, limit = 12) {
  const res = await fetch(`${VOY_API}&action=query&generator=images&gimlimit=50&redirects=1&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=900&titles=${encodeURIComponent(title)}`);
  const data = await res.json();
  return (data?.query?.pages ?? [])
    .map((p) => ({ title: p.title, info: p.imageinfo?.[0] }))
    .filter(({ title, info }) => info?.mime === "image/jpeg" && info.width >= 800 && !/(map|logo|icon|flag|locator|banner)/i.test(title))
    .slice(0, limit)
    .map(({ title, info }) => ({
      src: info.thumburl,
      caption: title.replace(/^File:/, "").replace(/\.[a-z]+$/i, "").replace(/[_-]+/g, " "),
      page: info.descriptionurl,
    }));
}
