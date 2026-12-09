import React, { useMemo, useState } from 'react';
import { Calendar, Compass, Heart, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';

export const PackagesPage: React.FC = () => {
  const { packages, regions, openBookingModal, toggleFavorite, isFavorite, t } = useApp();
  const [regionFilter, setRegionFilter] = useState('all');
  const [budgetFilter, setBudgetFilter] = useState('all');
  const [durationFilter, setDurationFilter] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(packages[0]?.id || null);

  const filtered = useMemo(() => {
    return packages.filter((pkg) => {
      if (regionFilter !== 'all' && pkg.regionId !== regionFilter) return false;
      if (budgetFilter !== 'all' && pkg.budgetTier !== budgetFilter) return false;
      if (durationFilter === 'short' && pkg.durationDays > 4) return false;
      if (durationFilter === 'long' && pkg.durationDays <= 4) return false;
      return true;
    });
  }, [packages, regionFilter, budgetFilter, durationFilter]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5" />
          <span>Multi-Day Itineraries & Demo Planner</span>
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display">
          Morocco Travel Packages
        </h1>
        <p className="text-sm sm:text-base text-[#5C544D] dark:text-[#BDBDBD] mt-2 max-w-2xl">
          Inspect curated day-by-day journeys across Morocco’s imperial cities, Sahara sand seas, Atlas peaks, and Atlantic coast, and save or submit a demo booking request.
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-2xl p-4 sm:p-5 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] mb-8 grid grid-cols-1 md:grid-cols-3 gap-3">
        <select
          value={regionFilter}
          onChange={(e) => setRegionFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
        >
          <option value="all">{t.hero.allRegions}</option>
          {regions.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>

        <select
          value={budgetFilter}
          onChange={(e) => setBudgetFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
        >
          <option value="all">All Budget Tiers</option>
          <option value="Luxury">Luxury</option>
          <option value="Signature">Signature</option>
          <option value="Explorer">Explorer</option>
        </select>

        <select
          value={durationFilter}
          onChange={(e) => setDurationFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
        >
          <option value="all">All Trip Lengths</option>
          <option value="short">Short Escapes (3–4 Days)</option>
          <option value="long">Grand Journeys (5–10 Days)</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-black/15 dark:border-white/15">
          <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD]">{t.common.noResults}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filtered.map((pkg) => {
            const isOpen = expandedId === pkg.id;
            const favKey = `package:${pkg.id}`;
            const saved = isFavorite(favKey);

            return (
              <div
                key={pkg.id}
                className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-4 relative min-h-[220px]">
                    <MoroccanImage src={pkg.image} alt={pkg.title} className="w-full h-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute bottom-3 start-4 text-xs font-semibold text-[#FF7900] tabular-nums">
                      {pkg.durationDays} Days · {pkg.budgetTier} Tier
                    </span>
                  </div>

                  <div className="lg:col-span-8 p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-[#E5A644]">
                            {pkg.regionFocus} · {pkg.season}
                          </p>
                          <h2 className="text-2xl font-bold font-serif-display mt-0.5">{pkg.title}</h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(favKey)}
                          className={`px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                            saved
                              ? 'bg-[#FF7900] border-[#FF7900] text-white'
                              : 'border-black/15 dark:border-white/15 hover:border-[#FF7900]'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-white' : ''}`} />
                          <span>{saved ? t.common.saved : 'Save Trip'}</span>
                        </button>
                      </div>

                      <p className="text-xs text-[#5C544D] dark:text-[#D9B98C] mt-2">
                        Stops: {pkg.citiesCovered.join(' → ')}
                      </p>
                      <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] mt-3 leading-relaxed">{pkg.summary}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/10 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : pkg.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7900] hover:underline cursor-pointer"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>{isOpen ? 'Hide Day-by-Day Itinerary' : 'View Day-by-Day Itinerary'}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => openBookingModal({ type: 'package', itemId: pkg.id, itemTitle: pkg.title })}
                        className="px-5 py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {t.common.requestBooking}
                      </button>
                    </div>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-black/10 dark:border-white/10 bg-[#FAF7F2] dark:bg-[#12100E] p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-3">
                      <h3 className="text-sm font-bold text-[#FF7900] uppercase tracking-wider">Day-by-Day Plan</h3>
                      <div className="space-y-3">
                        {pkg.itinerary.map((step) => (
                          <div
                            key={step.day}
                            className="p-3.5 rounded-xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10"
                          >
                            <p className="text-xs font-bold text-[#E5A644] tabular-nums">
                              Day {step.day} · {step.title}
                            </p>
                            <p className="text-xs sm:text-sm text-[#5C544D] dark:text-[#BDBDBD] mt-1">{step.details}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl p-5 bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10 h-fit">
                      <h3 className="text-sm font-bold mb-3">Included Highlights</h3>
                      <ul className="space-y-2 text-xs text-[#5C544D] dark:text-[#BDBDBD]">
                        {pkg.included.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#FF7900] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-[11px] text-[#5C544D] dark:text-[#BDBDBD] mt-4 pt-3 border-t border-black/10 dark:border-white/10">
                        {t.common.demoNotice}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
