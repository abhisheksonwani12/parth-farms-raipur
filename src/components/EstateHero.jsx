import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
  ArrowDown,
  Play,
} from 'lucide-react';
import { ESTATE_STAGES } from '../data/farmData';

export default function EstateHero({
  experienceMode,
  setExperienceMode,
  activeStageIndex,
  setActiveStageIndex,
}) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const stage = ESTATE_STAGES[activeStageIndex];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    setMouseOffset({ x, y });
  };

  const handlePrev = () => {
    setActiveStageIndex((prev) =>
      prev === 0 ? ESTATE_STAGES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveStageIndex((prev) =>
      prev === ESTATE_STAGES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="estate"
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen min-h-[700px] overflow-hidden bg-[#0E1911] text-[#FBF9F5]"
    >
      {/* Parallax Atmospheric Background */}
      <div
        className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
        style={{
          transform: `scale(1.08) translate3d(${-mouseOffset.x}px, ${-mouseOffset.y}px, 0)`,
        }}
      >
        <img
          key={stage.id}
          src={stage.image}
          alt={stage.title}
          className="w-full h-full object-cover transition-opacity duration-700"
        />
        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E1911]/55 via-[#0E1911]/20 to-[#0E1911]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1911]/60 via-transparent to-transparent" />
      </div>

      {/* Interactive Waypoint Pins on Landscape (visible in Experience Mode so hero text stays unobstructed) */}
      {experienceMode && (
        <div className="absolute inset-0 z-10 pointer-events-none hidden md:block">
          {ESTATE_STAGES.map((item, idx) => {
            const isActive = idx === activeStageIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveStageIndex(idx)}
                style={{ left: `${Math.max(48, item.pin.x)}%`, top: `${item.pin.y}%` }}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center gap-1.5 transition-all duration-300 cursor-pointer"
              >
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase backdrop-blur-md border transition ${
                    isActive
                      ? 'bg-[#EAB308] text-[#142318] border-[#EAB308] font-bold shadow-lg'
                      : 'bg-[#142318]/70 text-white/90 border-white/25 group-hover:bg-[#142318]'
                  }`}
                >
                  {item.title}
                </span>
                <span
                  className={`w-3.5 h-3.5 rounded-full border-2 transition-transform ${
                    isActive
                      ? 'bg-[#EAB308] border-white scale-125 shadow-[0_0_20px_rgba(234,179,8,0.85)]'
                      : 'bg-white/80 border-[#142318] group-hover:scale-125'
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Default Hero Typography (when Experience Drawer is closed) */}
      {!experienceMode && (
        <div className="relative z-20 h-full max-w-7xl mx-auto px-6 sm:px-12 flex flex-col justify-center pointer-events-none">
          <div className="max-w-3xl pointer-events-auto">
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#EAB308] mb-3">
              A UNIT OF PARTH INDIA HOTELS &amp; RESORTS PVT. LTD. • RAIPUR
            </p>
            <h1 className="font-serif text-6xl sm:text-8xl lg:text-9xl font-normal tracking-tight leading-[0.9] text-white">
              PARTH FARMS
            </h1>
            <p className="font-serif italic text-3xl sm:text-5xl text-white/90 mt-2">
              private villas, pool &amp; lawns
            </p>
            <p className="mt-5 max-w-xl text-sm sm:text-base text-white/80 leading-relaxed">
              Tucked near Urja Park off VIP Road in Dumartara, Raipur — an exclusive
              farmhouse retreat with a private swimming pool, AC villa suites, and
              expansive celebration lawns.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setExperienceMode(true)}
                className="inline-flex items-center gap-2.5 bg-[#EAB308] hover:bg-[#FACC15] text-[#142318] font-semibold text-xs tracking-widest uppercase px-6 py-3.5 rounded-full shadow-xl transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Explore Property</span>
              </button>
              <a
                href="#pick-harvest"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-medium text-xs tracking-widest uppercase px-6 py-3.5 rounded-full transition"
              >
                <span>Stays &amp; Events</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Everest-Style Frosted Glass Field-Data Drawer (when Experience Mode is active) */}
      {experienceMode && (
        <aside className="absolute z-30 top-24 left-4 sm:left-8 bottom-24 w-[calc(100%-2rem)] sm:w-[400px] bg-[#101C14]/75 backdrop-blur-xl border border-white/15 rounded-2xl p-6 flex flex-col justify-between shadow-2xl overflow-y-auto">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#EAB308]">
                {stage.stageLabel}
              </span>
              <button
                onClick={() => setExperienceMode(false)}
                aria-label="Close estate drawer"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl text-white mt-2 leading-none">
              {stage.title}{' '}
              <span className="italic font-normal text-white/85 block text-2xl sm:text-3xl mt-1">
                {stage.subtitle}
              </span>
            </h2>

            {/* Two Key Metrics */}
            <div className="grid grid-cols-2 gap-4 mt-5 pt-5 border-t border-white/10">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-white/55 uppercase">
                  {stage.metricA.label}
                </p>
                <p className="font-serif text-3xl text-white mt-0.5">
                  {stage.metricA.value}
                </p>
                <p className="font-mono text-[10px] text-[#EAB308]">
                  {stage.metricA.note}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-widest text-white/55 uppercase">
                  {stage.metricB.label}
                </p>
                <p className="font-serif text-3xl text-white mt-0.5">
                  {stage.metricB.value}
                </p>
                <p className="font-mono text-[10px] text-white/60">
                  {stage.metricB.note}
                </p>
              </div>
            </div>

            {/* Narrative */}
            <p className="mt-5 text-xs sm:text-sm text-white/85 leading-relaxed">
              {stage.description}
            </p>
            <p className="mt-3 text-xs text-white/65 leading-relaxed">
              {stage.subDescription}
            </p>

            {/* Field Data Table */}
            <div className="mt-5 pt-4 border-t border-white/10">
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/50 mb-3 flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-[#EAB308]" /> Field Data
              </p>
              <div className="space-y-2.5">
                {stage.fieldData.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[90px_1fr] gap-2 text-xs"
                  >
                    <span className="font-mono text-[10px] text-white/45 uppercase pt-0.5">
                      {row.label}
                    </span>
                    <span className="text-white/85">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stage Switcher */}
          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {ESTATE_STAGES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setActiveStageIndex(idx)}
                  aria-label={`Go to ${s.title}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeStageIndex
                      ? 'w-6 bg-[#EAB308]'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-8 h-8 rounded-full border border-white/20 hover:bg-white/10 flex items-center justify-center transition cursor-pointer"
                aria-label="Previous stage"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="w-8 h-8 rounded-full bg-[#EAB308] text-[#142318] hover:bg-[#FACC15] flex items-center justify-center transition cursor-pointer"
                aria-label="Next stage"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Bottom Live Property Telemetry HUD Bar */}
      <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-8 z-30">
        <div className="bg-[#101C14]/80 backdrop-blur-xl border border-white/15 rounded-xl px-4 py-2.5 shadow-2xl grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-6 text-left">
          <div>
            <p className="font-mono text-[9px] tracking-widest text-white/50 uppercase">
              ZONE
            </p>
            <p className="font-mono text-xs sm:text-sm font-semibold text-white">
              {stage.telemetry.altitude}
            </p>
          </div>
          <div>
            <p className="font-mono text-[9px] tracking-widest text-white/50 uppercase">
              ACCESS
            </p>
            <p className="font-mono text-xs sm:text-sm font-semibold text-[#4ADE80]">
              {stage.telemetry.soilMoisture}
            </p>
          </div>
          <div>
            <p className="font-mono text-[9px] tracking-widest text-white/50 uppercase">
              SETTING
            </p>
            <p className="font-mono text-xs sm:text-sm font-semibold text-white">
              {stage.telemetry.temp}
            </p>
          </div>
          <div>
            <p className="font-mono text-[9px] tracking-widest text-white/50 uppercase">
              CAPACITY
            </p>
            <p className="font-mono text-xs sm:text-sm font-semibold text-white">
              {stage.telemetry.acres}
            </p>
          </div>
          <div>
            <p className="font-mono text-[9px] tracking-widest text-white/50 uppercase">
              SUPPORT
            </p>
            <p className="font-mono text-xs sm:text-sm font-semibold text-white">
              {stage.telemetry.harvestWindow}
            </p>
          </div>
          <div>
            <p className="font-mono text-[9px] tracking-widest text-white/50 uppercase">
              LOCATION
            </p>
            <p className="font-mono text-xs sm:text-sm font-semibold text-[#EAB308]">
              {stage.telemetry.day}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
