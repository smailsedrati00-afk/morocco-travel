import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Heart, ArrowRight, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';

export const CitiesPage: React.FC = () => {
  const { cities, regions, t, toggleFavorite, isFavorite } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [regionFilter, setRegionFilter] = useState(searchParams.get('region') || 'all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = ['all', 'Imperial City', 'Coastal Gem', 'Mountain Town', 'Desert Gateway', 'Cultural Hub', 'Atlantic Port'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cities.filter((city) => {
      if (regionFilter !== 'all' && city.regionId !== regionFilter) return false;
      if (categoryFilter !== 'all' && city.category !== categoryFilter) return false;
      if (q) {
        return (
          city.name.toLowerCase().includes(q) ||
          city.regionName.toLowerCase().includes(q) ||
          city.tagline.toLowerCase().includes(q) ||
          city.highlights.some((h) => h.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [cities, query, regionFilter, categoryFilter]);

  const resetFilters = () => {
    setQuery('');
    setRegionFilter('all');
    setCategoryFilter('all');
    setSearchParams({});
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-2">
          Searchable Directory · All 12 Regions
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display">
          Moroccan Cities & Destinations
        </h1>
        <p className="text-sm sm:text-base text-[#5C544D] dark:text-[#BDBDBD] mt-2 max-w-2xl">
          Browse imperial capitals, coastal surf villages, mountain medinas, and Saharan oasis gateways across Morocco.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="rounded-2xl p-4 sm:p-5 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#FF7900] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search city, highlight, or region..."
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
            <span className="text-xs text-[#5C544D] dark:text-[#BDBDBD] tabular-nums">
              {filtered.length} destinations
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="px-3.5 py-2 rounded-xl border border-black/10 dark:border-white/15 hover:border-[#FF7900] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.common.resetFilters}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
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
          <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] mb-3">{t.common.noResults}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2 rounded-full bg-[#FF7900] text-white text-xs font-semibold cursor-pointer"
          >
            {t.common.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((city) => {
            const favKey = `city:${city.id}`;
            const saved = isFavorite(favKey);
            return (
              <div
                key={city.id}
                className="group rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] hover:border-[#FF7900] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <MoroccanImage
                      src={city.image}
                      alt={city.name}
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
                    <div className="absolute bottom-3 start-3 end-3 text-white">
                      <p className="text-[11px] text-[#E5A644] font-medium">{city.category}</p>
                      <h2 className="text-lg font-bold">{city.name}</h2>
                    </div>
                  </div>

                  <div className="p-4 space-y-2.5">
                    <p className="text-xs font-medium text-[#FF7900] flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{city.regionName}</span>
                    </p>
                    <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] line-clamp-2">{city.tagline}</p>
                  </div>
                </div>

                <div className="px-4 pb-4">
                  <Link
                    to={`/cities/${city.slug}`}
                    className="w-full py-2 rounded-xl border border-black/10 dark:border-white/15 hover:bg-[#FF7900] hover:text-white hover:border-[#FF7900] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>{t.common.viewDetails}</span>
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
