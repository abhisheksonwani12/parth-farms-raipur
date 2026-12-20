import { useState, useEffect, useRef } from 'react';
import { X, Users, MapPin, ArrowUpRight } from 'lucide-react';
import {
  ESTATE_ZONES,
  GATHERING_EXPERIENCES,
  GALLERY_MOMENTS,
} from '../data/farmData';

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

const MARQUEE_WORDS = [
  'PARTH FARMS · VIP ROAD, RAIPUR',
  '4BHK LUXURY VILLA',
  'PRIVATE POOL & WATERFALL',
  '200-GUEST CELEBRATION LAWN',
  '4K LED THEATRE · 2 HALLS',
  '40-CAR PARKING · @EDO.RAIPUR',
];

export default function EstateSections({ onOpenReserve, scrollY = 0 }) {
  const [activeZoneId, setActiveZoneId] = useState(ESTATE_ZONES[0].id);
  const [activeGatheringIdx, setActiveGatheringIdx] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const galleryRef = useRef(null);
  const [galleryOffset, setGalleryOffset] = useState(0);

  // Scroll-linked horizontal flow for Gallery (smoothly fed by rAF scrollY)
  useEffect(() => {
    const el = galleryRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const viewH = window.innerHeight || 900;
    const progress = Math.min(
      1,
      Math.max(0, (viewH - rect.top) / (viewH + rect.height))
    );
    setGalleryOffset((progress - 0.15) * 420);
  }, [scrollY]);

  const activeZone =
    ESTATE_ZONES.find((z) => z.id === activeZoneId) || ESTATE_ZONES[0];
  const activeGathering = GATHERING_EXPERIENCES[activeGatheringIdx];
  const repeatedMarquee = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <div className="bg-[#FAF6EE] text-[#1C2420]">
      {/* TERRACOTTA-BRONZE MARQUEE RIBBON */}
      <div className="w-full bg-[#A86F40] text-[#FAF6EE] py-3 overflow-hidden">
        <div className="animate-maira-marquee flex items-center gap-8 text-[11px] tracking-[0.26em] uppercase whitespace-nowrap font-medium">
          {repeatedMarquee.map((text, idx) => (
            <span key={idx} className="inline-flex items-center gap-8">
              <span>{text}</span>
              <span className="text-[#E8C58E]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 1: THE GROUNDS (Slop-free, snap-locked) */}
      <section id="grounds" className="snap-start scroll-mt-20 py-24 sm:py-32 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#A86F40] mb-3 font-medium">
              THE GROUNDS
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#16352E] font-normal">
              Four corners of the estate.
            </h2>
          </Reveal>

          {/* Zone Tabs */}
          <Reveal className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {ESTATE_ZONES.map((zone) => {
              const isActive = zone.id === activeZoneId;
              return (
                <button
                  key={zone.id}
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`px-5 py-2.5 rounded-full text-[11px] tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer border ${
                    isActive
                      ? 'bg-[#16352E] text-[#E8C58E] border-[#16352E] font-medium shadow-md -translate-x-1'
                      : 'bg-[#F1EAE0] text-[#555D58] border-[#A86F40]/20 hover:border-[#16352E] hover:text-[#16352E] hover:-translate-x-1'
                  }`}
                >
                  {zone.name}
                </button>
              );
            })}
          </Reveal>

          {/* Split Panel */}
          <Reveal>
            <div className="group grid grid-cols-1 lg:grid-cols-12 gap-0 bg-[#16352E] text-[#FAF6EE] rounded-3xl overflow-hidden shadow-2xl items-stretch transition-transform duration-500 ease-out hover:-translate-x-2">
              <div className="lg:col-span-7 h-[320px] sm:h-[420px] lg:h-full lg:min-h-[440px] relative overflow-hidden">
                <img
                  key={activeZone.id}
                  src={activeZone.image}
                  alt={activeZone.name}
                  className="w-full h-full object-cover animate-fade-slide transition-transform duration-700 group-hover:scale-105 group-hover:-translate-x-1.5"
                />
                <span className="absolute bottom-5 left-5 px-4 py-1.5 rounded-full bg-[#FAF6EE]/95 text-[#16352E] text-[10px] tracking-[0.22em] uppercase font-semibold shadow">
                  {activeZone.tag}
                </span>
              </div>

              <div
                key={`info-${activeZone.id}`}
                className="lg:col-span-5 p-8 sm:p-11 flex flex-col justify-between animate-fade-slide"
              >
                <div>
                  <p className="text-[10px] tracking-[0.24em] uppercase text-[#E8C58E] flex items-center gap-2">
                    <Users className="w-3.5 h-3.5" />
                    {activeZone.capacity}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF6EE] mt-3">
                    {activeZone.name}
                  </h3>

                  <div className="flex flex-wrap gap-2 mt-7 pt-6 border-t border-[#E8C58E]/20">
                    {activeZone.highlights.map((item) => (
                      <span
                        key={item}
                        className="px-3.5 py-1.5 rounded-full bg-[#1D423A] border border-[#E8C58E]/25 text-[11px] text-[#E8C58E]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E8C58E]/15 flex items-center justify-end">
                  <button
                    onClick={() => onOpenReserve({ occasion: activeZone.name })}
                    className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#E8C58E] hover:bg-[#FAF6EE] text-[#16352E] text-[10px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 hover:-translate-x-1 cursor-pointer shadow-md"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE GATHERINGS SHOWCASE (Hover-Preview Split — No Cluttered Card Grid!) */}
      <section
        id="celebrations"
        className="snap-start scroll-mt-20 py-24 sm:py-32 px-6 sm:px-12 bg-[#16352E] text-[#FAF6EE]"
      >
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-14">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#E8C58E] mb-3 font-medium">
              GATHERINGS
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#FAF6EE] font-normal">
              Weddings, pool parties &amp; stays.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Dynamic Hover-Synced Preview Photo */}
            <Reveal className="lg:col-span-5">
              <div className="relative h-[380px] sm:h-[480px] rounded-3xl overflow-hidden border border-[#E8C58E]/25 shadow-2xl">
                <img
                  key={activeGathering.id}
                  src={activeGathering.image}
                  alt={activeGathering.name}
                  className="w-full h-full object-cover animate-fade-slide"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D231F]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[10px] tracking-[0.24em] uppercase text-[#E8C58E]">
                    {activeGathering.meta}
                  </p>
                  <p className="font-serif text-3xl text-[#FAF6EE] mt-1">
                    {activeGathering.name}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right: Editorial Interactive Rows (hover shifts left!) */}
            <div className="lg:col-span-7 divide-y divide-[#E8C58E]/15 border-y border-[#E8C58E]/15">
              {GATHERING_EXPERIENCES.map((exp, idx) => {
                const isActive = idx === activeGatheringIdx;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onMouseEnter={() => setActiveGatheringIdx(idx)}
                    onFocus={() => setActiveGatheringIdx(idx)}
                    onClick={() => onOpenReserve({ occasion: exp.name })}
                    className={`w-full py-6 sm:py-7 flex items-center justify-between gap-4 text-left transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer hover:-translate-x-3 ${
                      isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span className="text-xs tracking-[0.2em] text-[#E8C58E] font-medium">
                        {exp.num}
                      </span>
                      <div>
                        <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF6EE] font-normal">
                          {exp.name}
                        </h3>
                        <p className="text-[11px] tracking-[0.16em] uppercase text-[#E8C58E]/75 mt-1">
                          {exp.meta}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'bg-[#E8C58E] border-[#E8C58E] text-[#16352E]'
                          : 'border-[#E8C58E]/35 text-[#E8C58E]'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SCROLL-FLOW EVENINGS AT PARTH FARMS (8 Cards) */}
      <section
        id="gallery"
        ref={galleryRef}
        className="snap-start scroll-mt-20 py-24 sm:py-32 overflow-hidden bg-[#FAF6EE]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 mb-12">
          <Reveal>
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#A86F40] mb-2 font-medium">
              SERENE AMBIENCE
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#16352E]">
              Evenings at{' '}
              <span className="font-script text-6xl sm:text-7xl text-[#A86F40] font-normal">
                Parth Farms
              </span>
            </h2>
          </Reveal>
        </div>

        {/* Scroll-driven horizontal flow track (8 cards, hover shifts left) */}
        <div
          style={{ transform: `translate3d(${-galleryOffset}px, 0, 0)` }}
          className="flex gap-6 px-6 sm:px-12 will-change-transform"
        >
          {GALLERY_MOMENTS.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightbox(item)}
              className="group shrink-0 w-[280px] sm:w-[340px] h-[380px] sm:h-[430px] relative rounded-3xl overflow-hidden border border-[#16352E]/15 shadow-lg cursor-pointer hover:-translate-x-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 group-hover:-translate-x-1.5 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16352E]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 transition-transform duration-300 group-hover:-translate-x-1">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#E8C58E]">
                  {item.subtitle}
                </p>
                <h3 className="font-serif text-2xl text-[#FAF6EE] mt-1">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: HOST YOUR NEXT GATHERING WITH MINIMAL GENERATED GRAPHIC BG */}
      <section className="snap-start relative py-24 sm:py-32 px-6 sm:px-12 bg-[#16352E] text-[#FAF6EE] overflow-hidden">
        <img
          src="/images/cta-bg.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-85"
        />
        <div className="pointer-events-none absolute inset-0 bg-[#16352E]/35" />

        <Reveal className="relative z-10 max-w-3xl mx-auto text-center">
          <img
            src="/images/parth-logo.png"
            alt="Parth Farms"
            className="h-20 w-auto object-contain mx-auto mb-7 drop-shadow-md"
          />
          <h2 className="font-serif text-4xl sm:text-6xl text-[#FAF6EE] leading-[1.06]">
            Host your next gathering{' '}
            <span className="italic text-[#E8C58E]">at Parth Farms.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#FAF6EE]/85 mt-4 tracking-wide">
            VIP Road, near Energy Park, Fundahar Chowk · Raipur
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenReserve({})}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#E8C58E] hover:bg-[#FAF6EE] text-[#16352E] text-[11px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 hover:-translate-x-1.5 cursor-pointer shadow-xl"
            >
              <span>Request Dates</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="tel:+917999134126"
              className="px-7 py-3.5 rounded-full border border-[#E8C58E]/55 hover:border-[#E8C58E] hover:bg-white/5 hover:-translate-x-1 text-[#FAF6EE] text-[11px] tracking-[0.2em] uppercase transition-all duration-300"
            >
              +91 79991 34126
            </a>
          </div>
        </Reveal>
      </section>

      {/* PERSISTENT #142F29 FOOTER */}
      <footer className="bg-[#142F29] text-[#FAF6EE] border-t border-[#E8C58E]/15 py-10 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src="/images/parth-logo.png"
              alt="Parth Farms Logo"
              className="h-11 w-auto object-contain shrink-0"
            />
            <div>
              <p className="text-xs tracking-[0.28em] uppercase text-[#E8C58E]">
                PARTH FARMS · @PARTHFARMS
              </p>
              <p className="text-[11px] text-[#FAF6EE]/80 mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E8C58E]" />
                VIP Road, near Energy Park, Fundahar Chowk, Raipur 492012
              </p>
            </div>
          </div>
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#E8C58E]/75">
            PARTH INDIA HOTELS &amp; RESORTS PVT. LTD.
          </p>
        </div>
      </footer>

      {/* Gallery Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-[#16352E]/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-slide"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full rounded-3xl overflow-hidden bg-[#FAF6EE] text-[#16352E] border border-[#E8C58E]/40 shadow-2xl"
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#FAF6EE]/90 text-[#16352E] flex items-center justify-center cursor-pointer shadow"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={lightbox.image}
              alt={lightbox.title}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-6">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#A86F40]">
                {lightbox.subtitle}
              </p>
              <h3 className="font-serif text-3xl text-[#16352E] mt-1">
                {lightbox.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
