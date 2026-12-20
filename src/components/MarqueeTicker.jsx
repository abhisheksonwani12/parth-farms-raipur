const TICKER_ITEMS = [
  'PARTH FARMS • A UNIT OF PARTH INDIA HOTELS & RESORTS PVT. LTD.',
  'NEAR URJA PARK • VIP ROAD / DUMARTARA, RAIPUR (CG 492015)',
  'PRIVATE SWIMMING POOL + KIDS SPLASH ZONE',
  'EXPANSIVE CELEBRATION LAWNS • 150+ GUESTS',
  'AIR-CONDITIONED SUITES • 24/7 POWER BACKUP • AMPLE PARKING',
  '12 MINS FROM SWAMI VIVEKANANDA AIRPORT, RAIPUR',
];

export default function MarqueeTicker() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="w-full bg-[#142318] text-[#FBF9F5]/90 py-3 overflow-hidden border-y border-white/10">
      <div className="animate-marquee flex items-center gap-8 text-[11px] font-mono tracking-[0.2em] uppercase whitespace-nowrap">
        {repeated.map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-8">
            <span>{text}</span>
            <span className="text-[#EAB308]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
