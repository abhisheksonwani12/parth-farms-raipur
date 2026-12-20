import { ShoppingBasket, Compass, Sparkles } from 'lucide-react';

export default function Navbar({
  cartCount,
  onOpenCart,
  experienceMode,
  onToggleExperience,
}) {
  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-8 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Brand Pill */}
        <a
          href="#estate"
          className="pointer-events-auto flex items-center gap-2.5 bg-[#142318]/80 backdrop-blur-md text-[#FBF9F5] border border-white/15 px-4 py-2 rounded-full shadow-lg hover:bg-[#142318] transition"
        >
          <span className="w-2 h-2 rounded-full bg-[#EAB308] animate-pulse" />
          <span className="font-serif text-lg tracking-wide font-semibold">
            PARTH FARMS
          </span>
        </a>

        {/* Center Navigation Pill */}
        <nav className="pointer-events-auto hidden md:flex items-center gap-1 bg-[#142318]/75 backdrop-blur-md text-[#FBF9F5]/85 border border-white/15 px-2 py-1.5 rounded-full shadow-lg text-xs font-medium tracking-wide">
          <a
            href="#estate"
            className="px-3.5 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition"
          >
            The Property
          </a>
          <a
            href="#pick-harvest"
            className="px-3.5 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition"
          >
            Pick a Vibe
          </a>
          <a
            href="#shelf"
            className="px-3.5 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition"
          >
            Spaces
          </a>
          <a
            href="#motion"
            className="px-3.5 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition"
          >
            In Motion
          </a>
          <a
            href="#box-builder"
            className="px-3.5 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition"
          >
            Plan Event
          </a>
        </nav>

        {/* Right Controls: Experience CTA + Basket */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={onToggleExperience}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition shadow-lg cursor-pointer ${
              experienceMode
                ? 'bg-white text-[#142318] hover:bg-[#F3EFE6]'
                : 'bg-[#EAB308] text-[#142318] hover:bg-[#FACC15]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{experienceMode ? 'Exit Tour' : 'Experience'}</span>
          </button>

          <button
            onClick={onOpenCart}
            aria-label="Open booking plan"
            className="relative flex items-center gap-2 bg-[#142318]/85 backdrop-blur-md text-[#FBF9F5] border border-white/15 px-3.5 py-2 rounded-full shadow-lg hover:bg-[#142318] transition cursor-pointer"
          >
            <ShoppingBasket className="w-4 h-4 text-[#EAB308]" />
            <span className="text-xs font-semibold hidden sm:inline">My Plan</span>
            {cartCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-[11px] font-bold rounded-full bg-[#EAB308] text-[#142318]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
