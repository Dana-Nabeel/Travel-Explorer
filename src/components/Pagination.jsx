import { ArrowLeft, ArrowRight } from "lucide-react";
export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const btn = "flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border px-3 text-sm tracking-[1px] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <nav aria-label="Destinations pages" className="mt-14 flex items-center justify-center gap-2">
      <button className={`${btn} border-line bg-white text-muted hover:border-brown hover:text-brown`} disabled={page === 0} onClick={() => onChange(page - 1)} aria-label="Previous page"><ArrowLeft size={16} aria-hidden /></button>
      {Array.from({ length: pages }, (_, i) => (
        <button
          key={i}
          onClick={() => onChange(i)}
          aria-current={i === page ? "page" : undefined}
          className={`${btn} font-serif text-lg ${i === page ? "border-brown bg-brown text-white" : "border-line bg-white text-muted hover:border-brown hover:text-brown"}`}
        >
          {String(i + 1).padStart(2, "0")}
        </button>
      ))}
      <button className={`${btn} border-line bg-white text-muted hover:border-brown hover:text-brown`} disabled={page === pages - 1} onClick={() => onChange(page + 1)} aria-label="Next page"><ArrowRight size={16} aria-hidden /></button>
    </nav>
  );
}
