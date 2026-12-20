import { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBasket, CheckCircle2 } from 'lucide-react';

export default function BasketDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
}) {
  const [checkedOut, setCheckedOut] = useState(false);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClear();
      setCheckedOut(false);
      onClose();
    }, 2200);
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#FBF9F5] h-full shadow-2xl flex flex-col justify-between border-l border-[#142318]/10"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#142318]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBasket className="w-5 h-5 text-[#7A1C24]" />
            <h2 className="font-serif text-2xl text-[#142318]">
              Your Event &amp; Stay Plan
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close basket"
            className="w-8 h-8 rounded-full hover:bg-[#142318]/10 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="w-14 h-14 text-[#2F5233] mb-4" />
              <h3 className="font-serif text-3xl text-[#142318]">
                Inquiry Reserved!
              </h3>
              <p className="text-sm text-[#4A5D4E] mt-2 max-w-xs">
                Our hospitality team at Parth India Hotels &amp; Resorts Pvt. Ltd.
                will confirm availability for your VIP Road dates shortly.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-serif text-2xl text-[#142318]">
                Your plan is empty
              </p>
              <p className="text-xs text-[#4A5D4E] mt-2 max-w-xs">
                Select a stay, pool day-out, or celebration lawn package to
                build your estimate.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 bg-white p-3.5 rounded-2xl border border-[#142318]/10 shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-lg text-[#142318] leading-tight truncate">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#4A5D4E] hover:text-[#7A1C24] transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#4A5D4E] mt-0.5">
                      {item.unit}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 bg-[#F3EFE6] rounded-full px-2 py-1">
                        <button
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-5 h-5 rounded-full hover:bg-white flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs font-semibold w-4 text-center">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="w-5 h-5 rounded-full hover:bg-white flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#142318]">
                        ₹{item.price * item.qty}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="p-6 border-t border-[#142318]/10 bg-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-wider font-mono text-[#4A5D4E]">
                Private Parking &amp; Backup
              </span>
              <span className="text-xs font-mono text-[#2F5233] font-semibold">
                INCLUDED
              </span>
            </div>
            <div className="flex items-center justify-between mb-5">
              <span className="font-serif text-2xl text-[#142318]">Estimate</span>
              <span className="font-mono text-xl font-bold text-[#142318]">
                ₹{subtotal}
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-full bg-[#142318] hover:bg-[#7A1C24] text-white text-xs font-semibold tracking-widest uppercase transition shadow-lg cursor-pointer"
            >
              Request Date &amp; Booking
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
