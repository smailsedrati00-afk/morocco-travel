import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Search, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';

export const RegionsPage: React.FC = () => {
  const { regions, t, toggleFavorite, isFavorite } = useApp();
  const [query, setQuery] = useState('');

  const filtered = regions.filter((r) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      r.name.toLowerCase().includes(q) ||
      r.capital.toLowerCase().includes(q) ||
      r.cities.some((c) => c.toLowerCase().includes(q)) ||
      r.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-2">
            Kingdom of Morocco · 12 Administrative Regions
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display">
            Explore All Moroccan Regions
          </h1>
          <p className="text-sm sm:text-base text-[#5C544D] dark:text-[#BDBDBD] mt-2 max-w-2xl">
            From Rif mountain coastlines in Tanger-Tetouan-Al Hoceima down to the turquoise Saharan lagoon of Dakhla-Oued Ed-Dahab.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#FF7900] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter regions or cities..."
            className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-black/15 dark:border-white/15">
          <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD]">{t.common.noResults}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((region, idx) => {
            const favKey = `region:${region.id}`;
            const saved = isFavorite(favKey);
            return (
              <div
                key={region.id}
                className="group rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] hover:border-[#FF7900] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <MoroccanImage
                      src={region.image}
                      alt={region.name}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <button
                      type="button"
                      onClick={() => toggleFavorite(favKey)}
                      aria-label={t.common.saveFavorite}
                      className={`absolute top-3 end-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
                        saved ? 'bg-[#FF7900] text-white' : 'bg-black/50 text-white hover:bg-[#FF7900]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} />
                    </button>
                    <div className="absolute bottom-3 start-4 end-4 text-white">
                      <p className="text-xs font-semibold text-[#E5A644] tabular-nums">
                        {String(idx + 1).padStart(2, '0')} · Capital: {region.capital}
                      </p>
                      <h2 className="text-xl font-bold">{region.name}</h2>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] line-clamp-3">{region.description}</p>
                    <div className="text-xs text-[#5C544D] dark:text-[#D9B98C] pt-2 border-t border-black/5 dark:border-white/10 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#FF7900] shrink-0" />
                      <span className="truncate">{region.cities.join(' · ')}</span>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <Link
                    to={`/regions/${region.slug}`}
                    className="w-full py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Explore {region.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
