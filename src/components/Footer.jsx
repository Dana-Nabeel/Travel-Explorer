import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { AUTHOR, DATA_SOURCES, SOCIAL } from "../data/site";

const linkCls = "mb-2 inline-block text-sm capitalize text-white/55 transition-all duration-300 hover:text-champagne";

export default function Footer() {
  const socials = Object.entries(SOCIAL).filter(([, url]) => url);

  return (
    <footer className="bg-brown pt-16">
      <div className="container">
        <div className="mb-12 grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="mb-2 block font-serif text-3xl/[1.2] font-light uppercase tracking-[4px] text-white">horizons</Link>
            <div className="mb-6 text-sm text-tan">Travel explorer</div>
            <p className="max-w-67.5 text-sm/[1.82] text-white/50">Bridging the world of travel and education, one destination at a time.</p>
          </div>
          <div>
            <div className="mb-4 text-sm text-tan">Discover</div>
            <ul>
              {[["destinations", "destinations"], ["experiences", "experiences"], ["inspiration", "travel stories"]].map(([id, label]) => (
                <li key={id}><Link to={{ pathname: "/", hash: `#${id}` }} className={linkCls}>{label}</Link></li>
              ))}
              <li><Link to="/favorites" className={linkCls}>favorites</Link></li>
            </ul>
          </div>
          <div>
            <div className="mb-4 text-sm text-tan">Data from</div>
            <ul>
              {DATA_SOURCES.map(([name, url]) => (
                <li key={name}><a href={url} target="_blank" rel="noreferrer" className={`${linkCls} inline-flex items-center gap-1 normal-case`}>{name}<ArrowUpRight size={13} aria-hidden /></a></li>
              ))}
            </ul>
          </div>
        </div>
        <hr className="mb-6 border-0 border-t border-white/5" />
        <div className="flex flex-col items-center justify-between gap-4 pb-6 md:flex-row">
          <div className="text-[0.72rem] text-white/35">
            © {new Date().getFullYear()} Horizons · Designed &amp; built by {AUTHOR}
          </div>
          {socials.length > 0 && (
            <div className="flex gap-6">
              {socials.map(([name, url]) => (
                <a key={name} href={url} target={url.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" className={linkCls}>{name}</a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
