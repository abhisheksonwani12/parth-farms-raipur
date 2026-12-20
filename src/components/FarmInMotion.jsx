import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, X } from 'lucide-react';
import { FARM_REELS } from '../data/farmData';

export default function FarmInMotion() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [autoPlay, setAutoPlay] = useState(true);
  const [openReel, setOpenReel] = useState(null);

  useEffect(() => {
    if (!autoPlay || openReel) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FARM_REELS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [autoPlay, openReel]);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? FARM_REELS.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i + 1) % FARM_REELS.length);

  return (
    <section id="motion" className="py-20 sm:py-28 px-4 sm:px-8 bg-[#FBF9F5] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#2F5233] mb-2">
              PROPERTY SHOWCASE
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#142318]">
              Parth Farms, <span className="italic">in motion.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <p className="max-w-xs text-xs text-[#4A5D4E] leading-relaxed">
              Five perspectives across our VIP Road sanctuary — pool deck,
              celebration lawns, AC suites, and dining wing. Tap the center card.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={prev}
                aria-label="Previous reel"
                className="w-9 h-9 rounded-full border border-[#142318]/20 hover:bg-[#142318] hover:text-white flex items-center justify-center transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setAutoPlay((p) => !p)}
                aria-label={autoPlay ? 'Pause carousel' : 'Play carousel'}
                className="w-10 h-10 rounded-full bg-[#142318] text-white hover:bg-[#7A1C24] flex items-center justify-center transition shadow cursor-pointer"
              >
                {autoPlay ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
              </button>
              <button
                onClick={next}
                aria-label="Next reel"
                className="w-9 h-9 rounded-full border border-[#142318]/20 hover:bg-[#142318] hover:text-white flex items-center justify-center transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 3D Perspective Coverflow Stage */}
        <div className="relative h-[420px] sm:h-[460px] flex items-center justify-center">
          {FARM_REELS.map((reel, idx) => {
            const offset = idx - activeIndex;
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            // Wrap around smoothly for visual symmetry
            let displayOffset = offset;
            if (offset > FARM_REELS.length / 2) displayOffset -= FARM_REELS.length;
            if (offset < -FARM_REELS.length / 2) displayOffset += FARM_REELS.length;

            const scale = isCenter ? 1 : Math.max(0.76, 1 - Math.abs(displayOffset) * 0.12);
            const translateX = displayOffset * 230;
            const zIndex = 20 - Math.abs(displayOffset);
            const opacity = Math.abs(displayOffset) > 2 ? 0 : 1 - Math.abs(displayOffset) * 0.18;

            return (
              <div
                key={reel.id}
                onClick={() => (isCenter ? setOpenReel(reel) : setActiveIndex(idx))}
                style={{
                  transform: `translateX(${translateX}px) scale(${scale})`,
                  zIndex,
                  opacity,
                }}
                className="absolute w-[250px] sm:w-[270px] h-[390px] sm:h-[430px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ease-out cursor-pointer border border-black/10 bg-[#142318]"
              >
                <img
                  src={reel.image}
                  alt={reel.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-white/85 uppercase">
                  <span>REEL 0{idx + 1}</span>
                  <span>{reel.duration}</span>
                </div>

                {isCenter && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-white/90 text-[#142318] flex items-center justify-center shadow-xl hover:scale-110 transition">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                )}

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="font-mono text-[10px] tracking-widest uppercase text-[#EAB308]">
                    {reel.location}
                  </p>
                  <h3 className="font-serif text-2xl mt-0.5">{reel.title}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Story Modal */}
      {openReel && (
        <div
          onClick={() => setOpenReel(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-3xl overflow-hidden bg-[#142318] text-white shadow-2xl border border-white/15"
          >
            <button
              onClick={() => setOpenReel(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="h-[440px] relative">
              <img
                src={openReel.image}
                alt={openReel.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#142318] via-transparent to-transparent" />
            </div>
            <div className="p-6">
              <p className="font-mono text-[10px] tracking-widest uppercase text-[#EAB308]">
                {openReel.location} • {openReel.duration}
              </p>
              <h3 className="font-serif text-3xl mt-1">{openReel.title}</h3>
              <p className="text-sm text-white/80 mt-2 leading-relaxed">
                {openReel.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
