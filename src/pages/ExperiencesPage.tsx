import React, { useMemo, useState } from 'react';
import { Compass, Clock, MapPin, Search, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';

export const ExperiencesPage: React.FC = () => {
  const { experiences, regions, openBookingModal, t } = useApp();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(experiences.map((e) => e.category)))],
    [experiences]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return experiences.filter((exp) => {
      if (categoryFilter !== 'all' && exp.category !== categoryFilter) return false;
      if (difficultyFilter !== 'all' && exp.difficulty !== difficultyFilter) return false;
      if (regionFilter !== 'all' && exp.regionId !== regionFilter) return false;
      if (q) {
        return (
          exp.title.toLowerCase().includes(q) ||
          exp.location.toLowerCase().includes(q) ||
          exp.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [experiences, query, categoryFilter, difficultyFilter, regionFilter]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>15 Cultural & Adventure Experiences</span>
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display">
          Experiences in Morocco
        </h1>
        <p className="text-sm sm:text-base text-[#5C544D] dark:text-[#BDBDBD] mt-2 max-w-2xl">
          From sunrise hot air balloons and Sahara nomad camps to cooking classes, hammams, surfing in Taghazout, and kitesurfing in Dakhla.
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
              placeholder="Search experience or city..."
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
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
            >
              <option value="all">All Difficulty Levels</option>
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Challenging">Challenging</option>
              <option value="All Levels">All Levels</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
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
          {filtered.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] flex flex-col justify-between hover:border-[#FF7900] transition-colors"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <MoroccanImage src={exp.image} alt={exp.title} className="w-full h-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 start-4 end-4 text-white">
                    <p className="text-[11px] font-semibold text-[#FF7900] uppercase">{exp.category}</p>
                    <h2 className="text-lg font-bold">{exp.title}</h2>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C544D] dark:text-[#D9B98C]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#FF7900]" />
                      {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#FF7900]" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5 text-[#FF7900]" />
                      {exp.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD]">{exp.description}</p>
                  <ul className="text-xs text-[#5C544D] dark:text-[#BDBDBD] space-y-1 pt-2 border-t border-black/5 dark:border-white/10">
                    {exp.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => openBookingModal({ type: 'experience', itemId: exp.id, itemTitle: exp.title })}
                  className="w-full py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {t.common.requestBooking}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
