import { useState } from 'react';
import { Plus, Heart, Check } from 'lucide-react';
import { CURATED_CARDS, HARVEST_ITEMS } from '../data/farmData';

export default function PickHarvestSection({ onAddToCart, onQuickView }) {
  const [likedIds, setLikedIds] = useState([]);
  const [addedId, setAddedId] = useState(null);

  const toggleLike = (id) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAdd = (item) => {
    onAddToCart(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <section
      id="pick-harvest"
      className="py-20 sm:py-28 px-4 sm:px-8 bg-[#FBF9F5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#2F5233] mb-2">
              CURATED GETAWAYS &amp; CELEBRATIONS
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#142318] tracking-tight">
              Pick a Vibe
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#4A5D4E] leading-relaxed">
            Tap any card to inspect the space &amp; inclusions, or hit{' '}
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#142318] text-white text-xs align-middle mx-0.5">
              +
            </span>{' '}
            to add it to your booking plan.
          </p>
        </div>

        {/* Fanned / Tilted Vibrant Cards Row (Noolam "Pick a Silk" style) */}
        <div className="flex gap-5 overflow-x-auto pb-8 pt-4 px-2 no-scrollbar snap-x snap-mandatory">
          {CURATED_CARDS.map((card, idx) => {
            const product = HARVEST_ITEMS.find((i) => i.id === card.itemId);
            if (!product) return null;
            const isLiked = likedIds.includes(product.id);
            const isAdded = addedId === product.id;
            const tiltClass =
              idx % 2 === 0 ? '-rotate-2 hover:rotate-0' : 'rotate-2 hover:rotate-0';

            return (
              <div
                key={card.id}
                style={{ backgroundColor: card.bg }}
                className={`snap-center shrink-0 w-[260px] sm:w-[275px] rounded-3xl p-4 text-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between ${tiltClass}`}
              >
                {/* Header */}
                <div
                  onClick={() => onQuickView(product)}
                  className="cursor-pointer"
                >
                  <p className="font-sans font-extrabold text-xl sm:text-2xl leading-none tracking-tight uppercase">
                    {card.title}
                  </p>
                  <p className="text-xs text-white/80 mt-1">{card.subtitle}</p>
                </div>

                {/* Product Photo */}
                <div
                  onClick={() => onQuickView(product)}
                  className="my-4 h-52 rounded-2xl overflow-hidden bg-black/20 cursor-pointer group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                {/* Footer Price & Controls */}
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <p className="font-mono text-sm font-bold">
                      ₹{product.price}
                    </p>
                    <p className="text-[10px] text-white/75">{product.unit}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleLike(product.id)}
                      aria-label={`Save ${product.name}`}
                      className={`w-9 h-9 rounded-full flex items-center justify-center border transition cursor-pointer ${
                        isLiked
                          ? 'bg-white text-rose-600 border-white'
                          : 'bg-white/15 text-white border-white/25 hover:bg-white/25'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`}
                      />
                    </button>
                    <button
                      onClick={() => handleAdd(product)}
                      aria-label={`Add ${product.name} to basket`}
                      className="w-9 h-9 rounded-full bg-[#142318] hover:bg-black text-white flex items-center justify-center shadow-md transition cursor-pointer"
                    >
                      {isAdded ? (
                        <Check className="w-4 h-4 text-[#4ADE80]" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
