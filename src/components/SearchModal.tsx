import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from './MoroccanImage';

type SearchTypeFilter = 'all' | 'region' | 'city' | 'monument' | 'nature' | 'experience' | 'hotel' | 'package' | 'food' | 'blog';

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    regions,
    cities,
    monuments,
    natureSites,
    experiences,
    hotels,
    packages,
    gastronomy,
    blogArticles,
    t,
  } = useApp();

  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<SearchTypeFilter>('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const items: {
      id: string;
      title: string;
      subtitle: string;
      type: Exclude<SearchTypeFilter, 'all'>;
      regionId: string;
      image: string;
      route: string;
    }[] = [
      ...regions.map((r) => ({
        id: `r-${r.id}`,
        title: r.name,
        subtitle: `Region · Capital: ${r.capital}`,
        type: 'region' as const,
        regionId: r.id,
        image: r.image,
        route: `/regions/${r.slug}`,
      })),
      ...cities.map((c) => ({
        id: `c-${c.id}`,
        title: c.name,
        subtitle: `City · ${c.regionName}`,
        type: 'city' as const,
        regionId: c.regionId,
        image: c.image,
        route: `/cities/${c.slug}`,
      })),
      ...monuments.map((m) => ({
        id: `m-${m.id}`,
        title: m.name,
        subtitle: `Monument · ${m.city}`,
        type: 'monument' as const,
        regionId: m.regionId,
        image: m.image,
        route: `/monuments/${m.slug}`,
      })),
      ...natureSites.map((n) => ({
        id: `n-${n.id}`,
        title: n.name,
        subtitle: `${n.category} · ${n.regionName}`,
        type: 'nature' as const,
        regionId: n.regionId,
        image: n.image,
        route: `/nature/${n.slug}`,
      })),
      ...experiences.map((e) => ({
        id: `e-${e.id}`,
        title: e.title,
        subtitle: `Experience · ${e.location}`,
        type: 'experience' as const,
        regionId: e.regionId,
        image: e.image,
        route: `/experiences`,
      })),
      ...hotels.map((h) => ({
        id: `h-${h.id}`,
        title: h.name,
        subtitle: `${h.category} · ${h.city}`,
        type: 'hotel' as const,
        regionId: h.regionId,
        image: h.image,
        route: `/hotels`,
      })),
      ...packages.map((p) => ({
        id: `p-${p.id}`,
        title: p.title,
        subtitle: `Package · ${p.durationDays} Days`,
        type: 'package' as const,
        regionId: p.regionId,
        image: p.image,
        route: `/packages`,
      })),
      ...gastronomy.map((g) => ({
        id: `g-${g.id}`,
        title: g.name,
        subtitle: `Gastronomy · ${g.category}`,
        type: 'food' as const,
        regionId: 'all',
        image: g.image,
        route: `/gastronomy`,
      })),
      ...blogArticles.map((b) => ({
        id: `b-${b.id}`,
        title: b.title,
        subtitle: `Blog · ${b.category}`,
        type: 'blog' as const,
        regionId: 'all',
        image: b.image,
        route: `/blog/${b.slug}`,
      })),
    ];

    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (regionFilter !== 'all' && item.regionId !== regionFilter && item.regionId !== 'all') return false;
      if (q) {
        return item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q);
      }
      return true;
    });
  }, [query, typeFilter, regionFilter, regions, cities, monuments, natureSites, experiences, hotels, packages, gastronomy, blogArticles]);

  if (!isSearchOpen) return null;

  const go = (route: string) => {
    setIsSearchOpen(false);
    navigate(route);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-start justify-center p-4 sm:pt-16">
      <div className="w-full max-w-3xl rounded-2xl bg-[#FAF7F2] dark:bg-[#171412] border border-black/15 dark:border-[#D9B98C]/20 shadow-2xl overflow-hidden flex flex-col max-h-[82vh]">
        <div className="p-4 border-b border-black/10 dark:border-white/10 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#FF7900] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.nav.searchPlaceholder}
            className="flex-1 bg-transparent text-base focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label={t.common.close}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-4 py-3 border-b border-black/10 dark:border-white/10 flex flex-wrap items-center gap-2 bg-black/[0.02] dark:bg-[#0B0B0B]/60">
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#171412] border border-black/10 dark:border-white/15 text-xs font-medium focus:outline-none focus:border-[#FF7900]"
          >
            <option value="all">{t.hero.allRegions}</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>

          <div className="flex flex-wrap gap-1.5">
            {(['all', 'region', 'city', 'monument', 'nature', 'experience', 'hotel', 'package', 'food', 'blog'] as SearchTypeFilter[]).map(
              (tFilter) => (
                <button
                  key={tFilter}
                  type="button"
                  onClick={() => setTypeFilter(tFilter)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-colors cursor-pointer ${
                    typeFilter === tFilter
                      ? 'bg-[#FF7900] text-white'
                      : 'bg-black/5 dark:bg-white/5 text-[#5C544D] dark:text-[#BDBDBD]'
                  }`}
                >
                  {tFilter}
                </button>
              )
            )}
          </div>
        </div>

        {/* Results */}
        <div className="p-4 overflow-y-auto space-y-2">
          {results.length === 0 ? (
            <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] text-center py-8">{t.common.noResults}</p>
          ) : (
            results.slice(0, 30).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.route)}
                className="w-full text-start p-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-between gap-4 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <MoroccanImage src={item.image} alt={item.title} className="w-12 h-12 rounded-lg shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate group-hover:text-[#FF7900] transition-colors">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] truncate">{item.subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#FF7900] shrink-0 rtl:rotate-180" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
