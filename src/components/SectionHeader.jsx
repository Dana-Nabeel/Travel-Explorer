import { Link } from "react-router-dom";

/**
 * Section title row: a plain sentence-case heading on the left, one line of context under it,
 * and an optional action (link or any node) on the right.
 */
export default function SectionHeader({ title, text, action, dark = false, as: H = "h2", className = "mb-10" }) {
  return (
    <div className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-2xl">
        <H className={`font-serif text-4xl/[1.1] md:text-5xl/[1.1] ${dark ? "font-light text-white" : "text-brown"}`}>{title}</H>
        {text && <p className={`mt-3 text-[0.95rem]/relaxed ${dark ? "text-white/60" : "text-muted"}`}>{text}</p>}
      </div>
      {action &&
        (action.to ? (
          <Link to={action.to} className={`shrink-0 self-start rounded-full border px-5 py-2.5 text-sm transition-colors md:self-auto ${dark ? "border-white/30 text-white hover:bg-white hover:text-brown" : "border-line text-brown hover:border-brown"}`}>
            {action.label}
          </Link>
        ) : (
          <div className="shrink-0">{action}</div>
        ))}
    </div>
  );
}
