// Initials badge for a university (no external logo service → no 404s in the console).
const SKIP = new Set(["of", "the", "and", "de", "for", "&", "university", "college", "institute"]);

export default function UniMonogram({ name, dark = false }) {
  const words = name.split(/\s+/).filter((w) => w && !SKIP.has(w.toLowerCase()));
  const initials = (words.length ? words : name.split(/\s+/)).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return (
    <span
      aria-hidden
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-serif text-lg ${dark ? "bg-champagne/15 text-champagne ring-1 ring-champagne/30" : "bg-brown text-champagne"}`}
    >
      {initials}
    </span>
  );
}
