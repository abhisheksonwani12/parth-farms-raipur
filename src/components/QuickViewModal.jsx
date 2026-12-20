import { X, Plus, MapPin, Clock } from 'lucide-react';

export default function QuickViewModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full bg-[#FBF9F5] rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 border border-[#142318]/10"
      >
        <button
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#142318] flex items-center justify-center shadow cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="h-64 md:h-full bg-[#E9E4D8]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="inline-block font-mono text-[10px] tracking-widest uppercase bg-[#142318] text-white px-2.5 py-1 rounded-full">
              {product.badge}
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#142318] mt-3">
              {product.name}
            </h3>
            <p className="font-mono text-lg font-bold text-[#7A1C24] mt-1">
              ₹{product.price}{' '}
              <span className="text-xs font-normal text-[#4A5D4E]">
                / {product.unit}
              </span>
            </p>

            <p className="text-sm text-[#4A5D4E] mt-4 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-5 pt-4 border-t border-[#142318]/10 space-y-2 text-xs text-[#4A5D4E]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#2F5233]" />
                <span>Zone: {product.origin}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#2F5233]" />
                <span>{product.harvestTime}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#142318] hover:bg-[#7A1C24] text-white text-xs font-semibold tracking-widest uppercase transition shadow-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add to Event Plan</span>
          </button>
        </div>
      </div>
    </div>
  );
}
