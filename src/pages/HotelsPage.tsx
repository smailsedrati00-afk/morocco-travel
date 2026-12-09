import React, { useMemo, useState } from 'react';
import { Building2, MapPin, Search, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HotelCategory, HotelItem } from '../types';
import { MoroccanImage } from '../components/MoroccanImage';

const HOTEL_CATEGORIES: ('all' | HotelCategory)[] = [
  'all',
  'Luxury Hotels',
  'Traditional Riads',
  'Desert Camps',
  'Beach Resorts',
  'Boutique Hotels',
  'Mountain Lodges',
  'Guest Houses',
  'Budget Hotels',
];

export const HotelsPage: React.FC = () => {
  const { hotels, regions, openBookingModal, t } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | HotelCategory>('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [budgetFilter, setBudgetFilter] = useState('all');
  const [selectedHotel, setSelectedHotel] = useState<HotelItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hotels.filter((h) => {
      if (category !== 'all' && h.category !== category) return false;
      if (regionFilter !== 'all' && h.regionId !== regionFilter) return false;
      if (budgetFilter !== 'all' && h.budgetTier !== budgetFilter) return false;
      if (q) {
        return (
          h.name.toLowerCase().includes(q) ||
          h.city.toLowerCase().includes(q) ||
          h.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [hotels, query, category, regionFilter, budgetFilter]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5" />
          <span>8 Curated Stay Categories</span>
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display">
          Hotels, Riads & Desert Camps
        </h1>
        <p className="text-sm sm:text-base text-[#5C544D] dark:text-[#BDBDBD] mt-2 max-w-2xl">
          Discover historic courtyard riads, luxury garden palaces, Sahara nomad camps, Atlas mountain lodges, and oceanfront surf retreats.
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-2xl p-4 sm:p-5 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#FF7900] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stay name or city..."
              className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
            />
          </div>
          <div className="md:col-span-4">
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
            >
              <option value="all">{t.hero.allRegions}</option>
              {regions.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={budgetFilter}
              onChange={(e) => setBudgetFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
            >
              <option value="all">All Budget Tiers</option>
              <option value="Ultra-Luxury">Ultra-Luxury</option>
              <option value="Luxury">Luxury</option>
              <option value="Mid-Range">Mid-Range</option>
              <option value="Value">Value</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {HOTEL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#FF7900] text-white'
                  : 'bg-black/5 dark:bg-white/5 text-[#5C544D] dark:text-[#BDBDBD] hover:text-[#171412] dark:hover:text-white'
              }`}
            >
              {cat === 'all' ? t.common.all : cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-black/15 dark:border-white/15">
          <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD]">{t.common.noResults}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((hotel) => (
            <div
              key={hotel.id}
              className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] flex flex-col justify-between hover:border-[#FF7900] transition-colors"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <MoroccanImage src={hotel.image} alt={hotel.name} className="w-full h-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 start-4 end-4 text-white">
                    <p className="text-[11px] font-semibold text-[#E5A644]">
                      {hotel.category} · {hotel.budgetTier} Tier
                    </p>
                    <h2 className="text-lg font-bold">{hotel.name}</h2>
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  <p className="text-xs font-medium text-[#FF7900] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>
                      {hotel.city} · {hotel.regionName}
                    </span>
                  </p>
                  <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] line-clamp-3">{hotel.description}</p>
                  <div className="pt-2 border-t border-black/5 dark:border-white/10 text-xs text-[#5C544D] dark:text-[#D9B98C]">
                    {hotel.facilities.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedHotel(hotel)}
                  className="flex-1 py-2.5 rounded-xl border border-black/15 dark:border-white/15 hover:border-[#FF7900] text-xs font-semibold transition-colors cursor-pointer"
                >
                  {t.common.viewDetails}
                </button>
                <button
                  type="button"
                  onClick={() => openBookingModal({ type: 'hotel', itemId: hotel.id, itemTitle: hotel.name })}
                  className="flex-1 py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {t.common.requestBooking}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hotel Details Modal */}
      {selectedHotel && (
        <div className="fixed inset-0 z-[105] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-[#FAF7F2] dark:bg-[#171412] border border-black/15 dark:border-[#D9B98C]/20 overflow-hidden shadow-2xl">
            <div className="relative aspect-[16/9]">
              <MoroccanImage src={selectedHotel.image} alt={selectedHotel.name} className="w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedHotel(null)}
                aria-label={t.common.close}
                className="absolute top-3 end-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#FF7900] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 start-5 end-5 text-white">
                <p className="text-xs font-semibold text-[#FF7900]">
                  {selectedHotel.category} · {selectedHotel.budgetTier} Tier
                </p>
                <h3 className="text-2xl font-bold font-serif-display">{selectedHotel.name}</h3>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-xs text-[#5C544D] dark:text-[#D9B98C]">
                {selectedHotel.city}, {selectedHotel.regionName} · {selectedHotel.architecturalStyle}
              </p>
              <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">{selectedHotel.description}</p>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF7900] mb-2">Facilities</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {selectedHotel.facilities.map((f) => (
                    <div key={f} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#FF7900]" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-[#5C544D] dark:text-[#BDBDBD]">
                Note: Live nightly pricing and real-time room inventory are not connected. Submit a demo inquiry to add this stay to your itinerary.
              </p>
              <button
                type="button"
                onClick={() => {
                  const target = selectedHotel;
                  setSelectedHotel(null);
                  openBookingModal({ type: 'hotel', itemId: target.id, itemTitle: target.name });
                }}
                className="w-full py-3 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-sm font-semibold cursor-pointer"
              >
                {t.common.requestBooking}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
