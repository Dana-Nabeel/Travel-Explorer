import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Keyboard, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { STORIES } from "../data/destinations";
import { usePlace } from "../hooks/usePlace";
import SectionHeader from "./SectionHeader";

export default function Inspiration() {
  return (
    <section id="inspiration" className="scroll-mt-16 overflow-hidden bg-sand py-24">
      <div className="container">
        <SectionHeader title="Great overland journeys" text="Long routes worth planning a whole trip around, from the Wikivoyage itinerary guides. Drag to browse." />
      </div>

      <div className="relative">
        <Swiper
          className="stories-swiper pb-14!"
          modules={[Autoplay, EffectCoverflow, Keyboard, Pagination]}
          effect="coverflow"
          coverflowEffect={{ rotate: 0, stretch: 0, depth: 160, modifier: 1, scale: 0.88, slideShadows: false }}
          centeredSlides
          loop
          grabCursor
          slidesPerView={1.15}
          spaceBetween={16}
          breakpoints={{ 640: { slidesPerView: 1.6 }, 1024: { slidesPerView: 2.3 }, 1440: { slidesPerView: 2.8 } }}
          autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          keyboard={{ enabled: true }}
          pagination={{ clickable: true, dynamicBullets: true }}
          speed={800}
        >
          {STORIES.map((t, i) => (
            <SwiperSlide key={t}>
              {({ isActive }) => <StoryCard title={t} index={i} active={isActive} />}
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}

function StoryCard({ title, index, active }) {
  const place = usePlace(title, 960);
  return (
    <article className={`group relative h-[440px] overflow-hidden rounded-3xl bg-tan/40 transition-shadow duration-500 ${active ? "shadow-[0_30px_70px_rgba(61,43,31,.3)]" : ""} ${place ? "" : "animate-pulse"}`}>
      {place?.image && <img src={place.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />}
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent" />
      <div className={`absolute inset-x-0 bottom-0 p-8 text-white transition-all duration-700 ${active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-70"}`}>
        <h3 className="mb-3 font-serif text-3xl font-light md:text-4xl">{place?.title ?? title.replace(/_/g, " ")}</h3>
        {place ? (
          <p className={`mb-5 line-clamp-3 text-sm/relaxed text-white/75 transition-all duration-700 ${active ? "max-h-24" : "max-h-0 md:max-h-24"}`}>{place.extract}</p>
        ) : (
          <div className="mb-5 space-y-2"><div className="h-3 w-full rounded-full bg-white/20" /><div className="h-3 w-4/5 rounded-full bg-white/20" /></div>
        )}
        {place?.url && (
          <a href={place.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs text-champagne hover:text-white">
            Read the route guide
          </a>
        )}
      </div>
    </article>
  );
}
