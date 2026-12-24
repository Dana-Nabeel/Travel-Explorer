import Reveal from "./Reveal";

export default function Banner() {
  return (
    <section className="relative flex h-120 items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=85)] bg-cover bg-center" />
      <div className="absolute inset-0 bg-linear-to-r from-[#2d3b2e]/80 to-brown/50" />
      <Reveal stagger={0.15} className="relative z-10 p-8 text-center text-white">
        <h2 className="mb-5 font-serif text-5xl/[1.15] font-light md:text-6xl/[1.1]">The world awaits your curiosity</h2>
        <p className="mx-auto max-w-120 text-sm/[1.85] opacity-80">From sun-drenched coastlines to ancient mountain temples — every destination holds a universe of discovery.</p>
      </Reveal>
    </section>
  );
}
