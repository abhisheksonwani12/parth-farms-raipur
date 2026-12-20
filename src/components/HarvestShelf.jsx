import { useState } from 'react';
import { Plus, Eye, Check } from 'lucide-react';
import { CATEGORIES, HARVEST_ITEMS } from '../data/farmData';

export default function HarvestShelf({ onAddToCart, onQuickView }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [addedId, setAddedId] = useState(null);

  const filteredItems =
    activeCategory === 'all'
      ? HARVEST_ITEMS
      : HARVEST_ITEMS.filter((item) => item.category === activeCategory);

  const handleAdd = (item) => {
    onAddToCart(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1000);
  };

  return (
    <section
      id="shelf"
      className="py-20 sm:py-28 px-4 sm:px-8 bg-[#F3EFE6] border-y border-[#142318]/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#2F5233] mb-2">
            THE PROPERTY CATALOG
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl text-[#142318]">
            Every space, <span className="italic">tailored to you.</span>
          </h2>
        </div>

        {/* Filterable Category Pills with Live Counts */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? HARVEST_ITEMS.length
                : HARVEST_ITEMS.filter((i) => i.category === cat.id).length;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-[#7A1C24] text-white shadow-md'
                    : 'bg-white text-[#142318] border border-[#142318]/15 hover:border-[#142318]/40'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[10px] font-mono ${
                    isActive
                      ? 'bg-white text-[#7A1C24]'
                      : 'bg-[#F3EFE6] text-[#142318]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => {
            const isAdded = addedId === item.id;
            return (
              <article
                key={item.id}
                className="group bg-white rounded-3xl overflow-hidden border border-[#142318]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 overflow-hidden bg-[#E9E4D8]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#142318]/80 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {item.badge}
                    </span>
                    <button
                      onClick={() => onQuickView(item)}
                      aria-label={`Quick view ${item.name}`}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#142318] flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow cursor-pointer hover:bg-white"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-5">
                    <p className="font-mono text-[10px] tracking-widest uppercase text-[#4A5D4E]">
                      {item.origin} • {item.harvestTime}
                    </p>
                    <h3 className="font-serif text-2xl text-[#142318] mt-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#4A5D4E] mt-2 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-[#142318]/5">
                  <div>
                    <span className="font-mono text-base font-bold text-[#142318]">
                      ₹{item.price}
                    </span>
                    <span className="block text-[11px] text-[#4A5D4E]">
                      {item.unit}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAdd(item)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                      isAdded
                        ? 'bg-[#2F5233] text-white'
                        : 'bg-[#142318] text-white hover:bg-[#7A1C24]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
