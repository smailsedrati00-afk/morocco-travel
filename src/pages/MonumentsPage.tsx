import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Landmark, MapPin, Heart, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';

export const MonumentsPage: React.FC = () => {
  const { monuments, regions, t, toggleFavorite, isFavorite } = useApp();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [unescoOnly, setUnescoOnly] = useState(false);

  const categories = ['all', 'Mosque', 'Palace', 'Kasbah', 'Medina', 'Archaeological', 'Garden', 'Natural Wonder'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return monuments.filter((m) => {
      if (categoryFilter !== 'all' && m.category !== categoryFilter) return false;
      if (regionFilter !== 'all' && m.regionId !== regionFilter) return false;
      if (unescoOnly && !m.unesco) return false;
      if (q) {
        return (
          m.name.toLowerCase().includes(q) ||
          m.city.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [monuments, query, categoryFilter, regionFilter, unescoOnly]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Landmark className="w-3.5 h-3.5" />
          <span>23 Historic & Natural Landmarks</span>
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display">
          Moroccan Wonders
        </h1>
        <p className="text-sm sm:text-base text-[#5C544D] dark:text-[#BDBDBD] mt-2 max-w-2xl">
          From the oceanfront Hassan II Mosque and UNESCO medieval medinas to Roman Volubilis, earthen Ait Ben Haddou, and towering Sahara dunes.
        </p>
      </div>

      <div className="rounded-2xl p-4 sm:p-5 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#FF7900] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search monument or city..."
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
          <div className="md:col-span-3 flex items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={unescoOnly}
                onChange={(e) => setUnescoOnly(e.target.checked)}
                className="accent-[#FF7900] w-4 h-4"
              />
              <span>UNESCO Heritage Only</span>
            </label>
            <span className="text-xs text-[#5C544D] dark:text-[#BDBDBD] tabular-nums">{filtered.length}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                categoryFilter === cat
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
          {filtered.map((mon) => {
            const favKey = `monument:${mon.id}`;
            const saved = isFavorite(favKey);
            return (
              <div
                key={mon.id}
                className="group rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] hover:border-[#FF7900] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <MoroccanImage
                      src={mon.image}
                      alt={mon.name}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <button
                      type="button"
                      onClick={() => toggleFavorite(favKey)}
                      aria-label={t.common.saveFavorite}
                      className={`absolute top-3 end-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
                        saved ? 'bg-[#FF7900] text-white' : 'bg-black/50 text-white hover:bg-[#FF7900]'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-white' : ''}`} />
                    </button>
                    <div className="absolute bottom-3 start-4 end-4 text-white">
                      <p className="text-[11px] font-semibold text-[#E5A644]">
                        {mon.category} {mon.unesco ? '· UNESCO World Heritage' : ''}
                      </p>
                      <h2 className="text-lg font-bold">{mon.name}</h2>
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <p className="text-xs font-medium text-[#FF7900] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>
                        {mon.city} · {mon.regionName}
                      </span>
                    </p>
                    <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] line-clamp-3">{mon.description}</p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <Link
                    to={`/monuments/${mon.slug}`}
                    className="w-full py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Explore Landmark</span>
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
