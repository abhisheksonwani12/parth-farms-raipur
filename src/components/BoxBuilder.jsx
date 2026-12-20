import { useState } from 'react';
import { Sparkles, Check, RotateCcw } from 'lucide-react';
import { HARVEST_ITEMS } from '../data/farmData';

export default function BoxBuilder({ onAddCustomBox }) {
  const [selectedIds, setSelectedIds] = useState([
    'pool-day-pass',
    'ac-villa-suite',
  ]);
  const [boxAdded, setBoxAdded] = useState(false);

  const toggleItem = (id) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const selectedProducts = selectedIds
    .map((id) => HARVEST_ITEMS.find((p) => p.id === id))
    .filter(Boolean);

  const rawTotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  const discountedTotal =
    selectedProducts.length === 3 ? Math.round(rawTotal * 0.88) : rawTotal;
  const isComplete = selectedProducts.length === 3;

  const handleWeaveBox = () => {
    if (!isComplete) return;
    onAddCustomBox({
      id: `custom-plan-${selectedIds.join('-')}`,
      name: `Custom Event Plan (${selectedProducts.map((p) => p.name.split(' ')[0]).join(' + ')})`,
      unit: '3-experience package • 12% off',
      price: discountedTotal,
      image: selectedProducts[0].image,
    });
    setBoxAdded(true);
    setTimeout(() => setBoxAdded(false), 1600);
  };

  return (
    <section
      id="box-builder"
      className="py-20 sm:py-28 px-4 sm:px-8 bg-white border-t border-[#142318]/10 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#7A1C24] mb-2">
          COMBINE ANY THREE • 12% PACKAGE SAVINGS
        </p>
        <h2 className="font-serif text-4xl sm:text-6xl text-[#142318]">
          Three experiences, <span className="italic">one getaway.</span>
        </h2>

        {/* Animated Flowing Weave Threads (Noolam "Three silks, one weave" homage) */}
        <div className="relative my-10 h-32 sm:h-40 flex items-center justify-center">
          <svg
            viewBox="0 0 900 160"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            {[0, 1, 2].map((slot) => {
              const item = selectedProducts[slot];
              const stroke = item ? item.accent : '#D6D3C9';
              const yOffset = slot === 0 ? 35 : slot === 1 ? 80 : 125;
              const ctrlY = slot === 0 ? 115 : slot === 1 ? 30 : 65;

              return (
                <path
                  key={slot}
                  d={`M 0 ${yOffset} Q 300 ${ctrlY}, 450 80 T 900 ${160 - yOffset}`}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={item ? 2.75 : 1.25}
                  strokeDasharray={item ? 'none' : '6 6'}
                  className="transition-all duration-500"
                />
              );
            })}
          </svg>

          {/* Center Selected Preview Badges */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 sm:gap-5 pointer-events-none">
            {[0, 1, 2].map((slot) => {
              const item = selectedProducts[slot];
              return (
                <div
                  key={slot}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 shadow-lg overflow-hidden transition-all duration-300 flex items-center justify-center bg-[#FBF9F5] ${
                    item
                      ? 'border-[#142318] scale-105'
                      : 'border-dashed border-[#142318]/25 scale-95'
                  }`}
                >
                  {item ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-mono text-[10px] text-[#4A5D4E]">
                      0{slot + 1}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Circular Swatch Picker */}
        <p className="font-serif italic text-lg text-[#4A5D4E] mb-5">
          Choose {3 - selectedProducts.length > 0 ? `${3 - selectedProducts.length} more` : 'your'} space or add-on
          {3 - selectedProducts.length === 1 ? '' : 's'} to bundle
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-2xl mx-auto">
          {HARVEST_ITEMS.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <button
                key={item.id}
                onClick={() => toggleItem(item.id)}
                title={`${item.name} — ₹${item.price}`}
                className={`group relative w-14 h-14 sm:w-16 sm:h-16 rounded-full p-1 transition-all cursor-pointer ${
                  isSelected
                    ? 'ring-2 ring-[#7A1C24] ring-offset-2 scale-110'
                    : 'opacity-80 hover:opacity-100 hover:scale-105'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full rounded-full object-cover"
                />
                {isSelected && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#7A1C24] text-white flex items-center justify-center shadow">
                    <Check className="w-3 h-3" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Breakdown + CTA */}
        <div className="mt-10 inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-8 bg-[#FBF9F5] border border-[#142318]/10 rounded-3xl px-6 py-4 shadow-sm">
          <div className="text-left">
            <p className="font-mono text-[10px] tracking-widest uppercase text-[#4A5D4E]">
              PACKAGE ESTIMATE {isComplete ? '(12% BUNDLE APPLIED)' : `(${selectedProducts.length}/3 SELECTED)`}
            </p>
            <div className="flex items-baseline gap-2.5 mt-0.5">
              <span className="font-serif text-3xl font-semibold text-[#142318]">
                ₹{discountedTotal}
              </span>
              {isComplete && (
                <span className="font-mono text-xs line-through text-[#4A5D4E]">
                  ₹{rawTotal}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {selectedIds.length > 0 && (
              <button
                onClick={() => setSelectedIds([])}
                aria-label="Reset box"
                className="w-10 h-10 rounded-full border border-[#142318]/15 hover:bg-white flex items-center justify-center text-[#4A5D4E] transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={handleWeaveBox}
              disabled={!isComplete}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition ${
                isComplete
                  ? 'bg-[#7A1C24] hover:bg-[#5E141B] text-white shadow-lg cursor-pointer'
                  : 'bg-[#E5E0D5] text-[#8A857B] cursor-not-allowed'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {boxAdded
                  ? 'Added to Your Plan!'
                  : isComplete
                  ? 'Add Custom Package'
                  : `${3 - selectedProducts.length} More to Bundle`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
