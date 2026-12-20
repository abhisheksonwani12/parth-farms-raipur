import { useState, useEffect } from 'react';
import { X, CheckCircle2, Calendar, Users, Phone } from 'lucide-react';
import { GATHERING_EXPERIENCES } from '../data/farmData';

export default function ReserveDrawer({ isOpen, onClose, initialOptions }) {
  const [occasion, setOccasion] = useState(GATHERING_EXPERIENCES[0].name);
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('40');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialOptions?.occasion) {
      setOccasion(initialOptions.occasion);
    }
    if (initialOptions?.guests) {
      setGuests(initialOptions.guests);
    }
  }, [initialOptions]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2400);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#00443F]/60 backdrop-blur-sm flex justify-end"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#FFF4E5] text-[#1F1A17] h-full border-l border-[#00443F]/15 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto shadow-2xl"
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#00443F]/15">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/parth-logo.png"
                alt="Parth Farms Logo"
                className="h-10 w-auto object-contain shrink-0"
              />
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#986538]">
                  Parth Farms · Raipur
                </p>
                <h2 className="font-serif text-3xl text-[#00443F] leading-tight">
                  Plan Your Gathering
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close inquiry drawer"
              className="w-8 h-8 rounded-full border border-[#00443F]/20 hover:bg-[#00443F]/10 flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4 text-[#00443F]" />
            </button>
          </div>

          {submitted ? (
            <div className="py-20 text-center flex flex-col items-center">
              <CheckCircle2 className="w-12 h-12 text-[#00443F] mb-4" />
              <h3 className="font-serif text-3xl text-[#00443F]">
                Enquiry Received
              </h3>
              <p className="text-xs text-[#504641] mt-3 max-w-xs leading-relaxed">
                Our team at Parth Farms will reach out shortly to share date
                availability and arrange a private walkthrough for{' '}
                <span className="font-semibold text-[#00443F]">{occasion}</span>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#986538] mb-2">
                  Type of Gathering
                </label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full bg-[#F7F7EF] border border-[#00443F]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#1F1A17] focus:outline-none focus:border-[#00443F]"
                >
                  {GATHERING_EXPERIENCES.map((exp) => (
                    <option key={exp.id} value={exp.name}>
                      {exp.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-[#986538] mb-1.5">
                    <Calendar className="w-3 h-3" /> Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#F7F7EF] border border-[#00443F]/20 rounded-xl px-3 py-2.5 text-xs text-[#1F1A17] focus:outline-none focus:border-[#00443F]"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-[#986538] mb-1.5">
                    <Users className="w-3 h-3" /> Guests
                  </label>
                  <input
                    type="number"
                    min="2"
                    max="250"
                    required
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-[#F7F7EF] border border-[#00443F]/20 rounded-xl px-3 py-2.5 text-xs text-[#1F1A17] focus:outline-none focus:border-[#00443F]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase text-[#986538] mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F7F7EF] border border-[#00443F]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#1F1A17] placeholder:text-[#504641]/50 focus:outline-none focus:border-[#00443F]"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase text-[#986538] mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98XXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#F7F7EF] border border-[#00443F]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#1F1A17] placeholder:text-[#504641]/50 focus:outline-none focus:border-[#00443F]"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 rounded-full bg-[#00443F] hover:bg-[#004C51] text-[#FEC98B] text-[11px] font-semibold tracking-[0.22em] uppercase transition cursor-pointer shadow-md"
              >
                Request Callback &amp; Dates
              </button>

              <div className="pt-3 flex items-center justify-center gap-2 text-[11px] text-[#504641]">
                <Phone className="w-3.5 h-3.5 text-[#00443F]" />
                <span>Direct: +91 79991 34126 | +91 91099 54258</span>
              </div>
            </form>
          )}
        </div>

        <p className="text-[10px] tracking-[0.18em] uppercase text-[#504641]/75 pt-5 border-t border-[#00443F]/10 mt-5">
          VIP Road, near Energy Park, Fundahar Chowk · Raipur 492012
        </p>
      </aside>
    </div>
  );
}
