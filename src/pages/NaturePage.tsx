import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mountain, Search, MapPin, ArrowRight, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NatureCategory } from '../types';
import { MoroccanImage } from '../components/MoroccanImage';

const NATURE_CATEGORIES: ('all' | NatureCategory)[] = [
  'all',
  'Deserts',
  'Mountains',
  'Waterfalls',
  'Valleys',
  'Beaches',
  'National Parks',
];

export const NaturePage: React.FC = () => {
  const { natureSites, t, toggleFavorite, isFavorite } = useApp();
  const [category, setCategory] = useState<'all' | NatureCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return natureSites.filter((site) => {
      if (category !== 'all' && site.category !== category) return false;
      if (q) {
        return (
          site.name.toLowerCase().includes(q) ||
          site.regionName.toLowerCase().includes(q) ||
          site.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [natureSites, category, query]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Mountain className="w-3.5 h-3.5" />
            <span>Natural Wonders & Landscapes</span>
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display">
            Nature & Landscapes of Morocco
          </h1>
          <p className="text-sm sm:text-base text-[#5C544D] dark:text-[#BDBDBD] mt-2 max-w-2xl">
            Traverse golden Sahara ergs, scale 4,167-meter High Atlas ridges, swim beneath mountain waterfalls, and unwind in Atlantic surf lagoons.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#FF7900] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search desert, mountain, beach..."
            className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {NATURE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              category === cat
                ? 'bg-[#FF7900] text-white'
                : 'bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10 text-[#5C544D] dark:text-[#BDBDBD] hover:border-[#FF7900]'
            }`}
          >
            {cat === 'all' ? `${t.common.all} (${natureSites.length})` : cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-black/15 dark:border-white/15">
          <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD]">{t.common.noResults}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((site) => {
            const favKey = `nature:${site.id}`;
            const saved = isFavorite(favKey);
            return (
              <div
                key={site.id}
                className="group rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] hover:border-[#FF7900] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <MoroccanImage
                      src={site.image}
                      alt={site.name}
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
                        {site.category} · {site.elevationOrCoast}
                      </p>
                      <h2 className="text-lg font-bold">{site.name}</h2>
                    </div>
                  </div>
                  <div className="p-5 space-y-2.5">
                    <p className="text-xs font-medium text-[#FF7900] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>
                        {site.regionName} · {site.bestSeason}
                      </span>
                    </p>
                    <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] line-clamp-3">{site.description}</p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <Link
                    to={`/nature/${site.slug}`}
                    className="w-full py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Explore Landscape</span>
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
