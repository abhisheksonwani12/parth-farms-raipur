import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { CHAPTERS } from './data/farmData';
import ReserveDrawer from './components/ReserveDrawer';
import EstateSections from './components/EstateSections';

export default function App() {
  const heroContainerRef = useRef(null);
  const [smoothProgress, setSmoothProgress] = useState(0);
  const [smoothScrollY, setSmoothScrollY] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [isReserveOpen, setIsReserveOpen] = useState(false);
  const [reserveOptions, setReserveOptions] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openReserve = (opts = {}) => {
    setReserveOptions(opts);
    setIsReserveOpen(true);
    setIsMenuOpen(false);
  };

  // Lock background page scroll when Menu or Reserve drawer is open
  useEffect(() => {
    if (isMenuOpen || isReserveOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen, isReserveOpen]);

  // Buttery requestAnimationFrame lerp smoothing for 5-chapter scroll flow & gallery flow
  useEffect(() => {
    let rafId = null;
    let currentY = window.scrollY;
    let currentHeroP = 0;

    const tick = () => {
      const targetY = window.scrollY;
      currentY += (targetY - currentY) * 0.12;
      if (Math.abs(targetY - currentY) < 0.15) currentY = targetY;

      const el = heroContainerRef.current;
      const maxHeroScroll = el ? Math.max(1, el.offsetHeight - window.innerHeight) : 1;
      const targetHeroP = Math.min(1, Math.max(0, currentY / maxHeroScroll));
      currentHeroP += (targetHeroP - currentHeroP) * 0.16;

      const docMax =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setScrollRatio(Math.min(1, Math.max(0, currentY / docMax)));
      setSmoothScrollY(currentY);
      setSmoothProgress(currentHeroP);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const scrollToChapter = (fraction) => {
    setIsMenuOpen(false);
    const el = heroContainerRef.current;
    if (!el) return;
    const maxScroll = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: maxScroll * fraction,
      behavior: 'smooth',
    });
  };

  const totalChapters = CHAPTERS.length - 1;
  const chapterFloat = smoothProgress * totalChapters;
  const activeIndex = Math.min(
    CHAPTERS.length - 1,
    Math.round(chapterFloat)
  );
  const isPastHero = smoothProgress > 0.96;

  const getLayerStyle = (idx) => {
    const dist = Math.abs(chapterFloat - idx);
    const opacity = Math.max(0, 1 - dist * 1.05);
    const localProgress = Math.min(1, Math.max(-1, chapterFloat - idx));
    const scale = 1.02 + (localProgress + 1) * 0.05;
    return {
      opacity,
      transform: `scale(${scale.toFixed(4)})`,
    };
  };

  const getCopyStyle = (idx) => {
    const dist = Math.abs(chapterFloat - idx);
    const opacity = Math.max(0, 1 - dist * 1.75);
    const shift = (chapterFloat - idx) * -28;
    return {
      opacity,
      transform: `translate3d(0, ${shift.toFixed(1)}px, 0)`,
      pointerEvents: opacity > 0.35 ? 'auto' : 'none',
    };
  };

  return (
    <div className="bg-[#FAF6EE] text-[#1C2420]">
      {/* TOP SCROLL PROGRESS LINE */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none">
        <div
          style={{ width: `${scrollRatio * 100}%` }}
          className="h-full bg-gradient-to-r from-[#A86F40] via-[#E8C58E] to-[#A86F40]"
        />
      </div>

      {/* MINIMALIST GLASS NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 py-4 transition-colors duration-300 ${
          isPastHero
            ? 'bg-[#FAF6EE]/92 backdrop-blur-lg border-b border-[#16352E]/10 text-[#16352E] shadow-xs'
            : 'bg-gradient-to-b from-[#0E241F]/70 via-[#0E241F]/25 to-transparent text-[#FAF6EE]'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <nav className="hidden md:flex items-center gap-7 text-[11px] tracking-[0.2em] uppercase font-medium">
            <a href="#grounds" className="hover:opacity-70 transition">
              Grounds
            </a>
            <a href="#celebrations" className="hover:opacity-70 transition">
              Gatherings
            </a>
            <a href="#gallery" className="hover:opacity-70 transition">
              Gallery
            </a>
          </nav>

          <button
            onClick={() => scrollToChapter(0)}
            className="mx-auto md:mx-0 flex items-center group cursor-pointer"
            aria-label="Parth Farms Home"
          >
            <img
              src="/images/parth-logo.png"
              alt="Parth Farms"
              className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => openReserve({})}
              className={`hidden sm:inline-flex items-center gap-1.5 px-5 py-2 rounded-full border text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer ${
                isPastHero
                  ? 'border-[#16352E] text-[#16352E] hover:bg-[#16352E] hover:text-[#E8C58E]'
                  : 'border-[#E8C58E]/80 text-[#FAF6EE] hover:bg-[#E8C58E] hover:text-[#16352E]'
              }`}
            >
              <span>Enquire</span>
            </button>
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer ${
                isPastHero
                  ? 'border-[#16352E]/25 text-[#16352E] hover:bg-[#16352E]/10'
                  : 'border-white/35 text-white hover:bg-white/15 backdrop-blur-xs'
              }`}
            >
              <span>Menu</span>
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* SILKY 5-SCREEN SCROLL-FLOW HERO WITH CHAPTER SCROLL LOCKS */}
      <section
        id="top"
        ref={heroContainerRef}
        className="relative h-[500vh] bg-[#16352E]"
      >
        {/* Invisible 100vh snap-lock anchors for each of the 5 chapters */}
        {CHAPTERS.map((ch, idx) => (
          <div
            key={`snap-${ch.id}`}
            style={{ top: `${idx * 100}vh` }}
            className="pointer-events-none absolute inset-x-0 h-screen snap-start snap-always"
            aria-hidden="true"
          />
        ))}

        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#16352E]">
          {/* 5 Smoothly Crossfading Architectural Scenes */}
          {CHAPTERS.map((ch, idx) => (
            <div
              key={ch.id}
              style={getLayerStyle(idx)}
              className="absolute inset-0 will-change-transform"
            >
              <img
                src={ch.image}
                alt={ch.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* Rich Bottom & Left Scrims so Text is Always Crisp */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B201C]/90 via-[#0B201C]/35 to-[#0B201C]/25" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B201C]/75 via-[#0B201C]/25 to-transparent" />

          {/* Bottom-Left Anchored Chapter Copy */}
          {CHAPTERS.map((ch, idx) => (
            <div
              key={ch.id}
              style={getCopyStyle(idx)}
              className="absolute inset-x-0 bottom-14 sm:bottom-20 z-20 px-6 sm:px-12 will-change-transform"
            >
              <div className="max-w-7xl mx-auto">
                <div className="max-w-2xl">
                  <p className="text-[11px] tracking-[0.28em] uppercase text-[#E8C58E] font-medium mb-3">
                    {ch.eyebrow}
                  </p>
                  <h1 className="font-serif text-5xl sm:text-7xl lg:text-[76px] leading-[0.98] text-[#FAF6EE] font-normal tracking-tight">
                    {ch.headline}
                  </h1>
                  <p className="text-sm sm:text-base text-[#FAF6EE]/90 mt-4 max-w-lg leading-relaxed font-light">
                    {ch.subcopy}
                  </p>

                  {idx === 0 && (
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <button
                        onClick={() => openReserve({})}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E8C58E] hover:bg-[#FAF6EE] text-[#16352E] text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 hover:-translate-x-1 cursor-pointer shadow-lg"
                      >
                        <span>Plan Your Gathering</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Right-Edge Vertical Roman Numeral Chapter Indicator */}
          <aside className="absolute right-5 sm:right-10 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-3">
            {CHAPTERS.map((ch, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={ch.id}
                  onClick={() => scrollToChapter(ch.navTarget)}
                  aria-label={`Jump to Chapter ${ch.roman}`}
                  className={`font-serif text-xs sm:text-sm transition cursor-pointer ${
                    isActive
                      ? 'text-[#FAF6EE] scale-115 font-semibold'
                      : 'text-[#E8C58E]/55 hover:text-[#E8C58E]'
                  }`}
                >
                  {ch.roman}
                </button>
              );
            })}
            <div className="w-px h-14 bg-[#E8C58E]/25 mt-1 relative overflow-hidden">
              <div
                style={{ height: `${Math.max(10, smoothProgress * 100)}%` }}
                className="w-full bg-[#E8C58E]"
              />
            </div>
          </aside>
        </div>
      </section>

      {/* MAIN SCROLL-FLOW SECTIONS */}
      <EstateSections onOpenReserve={openReserve} scrollY={smoothScrollY} />

      {/* FULL-SCREEN #16352E LUXURY MENU OVERLAY */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#16352E] text-[#E8C58E] flex flex-col justify-between p-6 sm:p-12 overflow-y-auto animate-fade-slide">
          <div className="flex items-center justify-between">
            <img
              src="/images/parth-logo.png"
              alt="Parth Farms"
              className="h-12 w-auto object-contain"
            />
            <button
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E8C58E]/40 text-[#E8C58E] hover:bg-[#E8C58E] hover:text-[#16352E] text-xs tracking-[0.2em] uppercase transition cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 py-10">
            <nav className="flex flex-col gap-4 font-serif text-3xl sm:text-5xl">
              <button
                onClick={() => scrollToChapter(0)}
                className="text-left hover:text-[#FAF6EE] hover:-translate-x-2 transition-all duration-300 cursor-pointer"
              >
                The Sanctuary
              </button>
              <a
                href="#grounds"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-[#FAF6EE] hover:-translate-x-2 transition-all duration-300"
              >
                The Grounds
              </a>
              <a
                href="#celebrations"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-[#FAF6EE] hover:-translate-x-2 transition-all duration-300"
              >
                Gatherings
              </a>
              <a
                href="#gallery"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-[#FAF6EE] hover:-translate-x-2 transition-all duration-300"
              >
                Evenings
              </a>
              <button
                onClick={() => openReserve({})}
                className="text-left hover:text-[#FAF6EE] hover:-translate-x-2 transition-all duration-300 cursor-pointer inline-flex items-center gap-3"
              >
                <span>Enquire</span>
                <ArrowUpRight className="w-6 h-6" />
              </button>
            </nav>

            <div className="flex flex-col justify-end text-[#FAF6EE]/85 text-sm space-y-4 border-t md:border-t-0 md:border-l border-[#E8C58E]/20 pt-8 md:pt-0 md:pl-10">
              <p className="font-script text-4xl text-[#E8C58E]">
                Escape. Relax. Celebrate.
              </p>
              <p className="text-xs leading-relaxed text-[#FAF6EE]/80">
                VIP Road, near Energy Park, Fundahar Chowk
                <br />
                Raipur, Chhattisgarh 492012
              </p>
              <div className="flex items-center gap-2 text-xs text-[#E8C58E]">
                <Phone className="w-4 h-4" />
                <span>+91-79991 34126 | +91 91099 54258</span>
              </div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#E8C58E]/70">
                @parthfarms · @edo.raipur
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] tracking-[0.26em] uppercase text-[#E8C58E]/70 border-t border-[#E8C58E]/15 pt-5">
            <span>PARTH FARMS · RAIPUR</span>
            <span>PARTH INDIA HOTELS &amp; RESORTS PVT. LTD.</span>
          </div>
        </div>
      )}

      <ReserveDrawer
        isOpen={isReserveOpen}
        onClose={() => setIsReserveOpen(false)}
        initialOptions={reserveOptions}
      />
    </div>
  );
}
