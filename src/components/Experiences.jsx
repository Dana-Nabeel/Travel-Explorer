import { CategoryIcon } from "./icons";
import { DESTINATIONS, EXPERIENCES } from "../data/destinations";
import { usePlace } from "../hooks/usePlace";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

export default function Experiences({ onPick }) {
  return (
    <section id="experiences" className="scroll-mt-20 py-24">
      <div className="container">
        <SectionHeader title="Travel by mood" text="Pick the kind of trip you want and the list above narrows to match." />
        <Reveal stagger={0.1} y={50} className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {EXPERIENCES.map((exp) => (
            <ExperienceCard key={exp.category} exp={exp} count={DESTINATIONS.filter((d) => d.category === exp.category).length} onClick={() => onPick(exp.category)} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function ExperienceCard({ exp, count, onClick }) {
  const place = usePlace(exp.image, 500);
  return (
    <button onClick={onClick} className={`group relative block h-56 w-full cursor-pointer overflow-hidden rounded-2xl bg-tan/40 text-left transition-all duration-200 hover:shadow-lg ${place ? "" : "animate-pulse"}`}>
      {place?.image && <img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" src={place.image} alt="" loading="lazy" />}
      <div className="absolute inset-0 flex flex-col items-center justify-end bg-linear-to-b from-[#2b3b2e]/0 to-black/60 p-5">
        <CategoryIcon category={exp.category} size={26} strokeWidth={1.5} className="mb-2" />
        <div className="font-serif text-lg tracking-[0.5px] text-white">{exp.name}</div>
        <div className="text-[.62rem] tracking-[1px] text-white/65">{count} destinations</div>
      </div>
    </button>
  );
}
