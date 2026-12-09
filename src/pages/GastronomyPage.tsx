import React, { useState } from 'react';
import { Utensils, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';

export const GastronomyPage: React.FC = () => {
  const { gastronomy, t } = useApp();
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = ['all', 'Main Dish', 'Soup & Street Food', 'Tea & Beverages', 'Pastry & Bread', 'Coastal Specialty'];

  const filtered = gastronomy.filter((g) => categoryFilter === 'all' || g.category === categoryFilter);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Utensils className="w-3.5 h-3.5" />
          <span>Culinary Heritage & Flavors</span>
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display">
          Taste of Morocco
        </h1>
        <p className="text-sm sm:text-base text-[#5C544D] dark:text-[#BDBDBD] mt-2 max-w-2xl">
          Discover slow-cooked clay tagines, Friday royal couscous, Fassi pastilla, honeyed chebakia, Atlantic seafood, and Moroccan mint tea hospitality.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              categoryFilter === cat
                ? 'bg-[#FF7900] text-white'
                : 'bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10 text-[#5C544D] dark:text-[#BDBDBD] hover:border-[#FF7900]'
            }`}
          >
            {cat === 'all' ? t.common.all : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((dish) => (
          <div
            key={dish.id}
            className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden">
                <MoroccanImage src={dish.image} alt={dish.name} className="w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 start-4 end-4 text-white">
                  <p className="text-[11px] font-semibold text-[#E5A644]">{dish.category}</p>
                  <h2 className="text-xl font-bold">{dish.name}</h2>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <p className="text-xs font-semibold text-[#FF7900]">{dish.origin}</p>
                <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">{dish.description}</p>
                <div className="pt-2 border-t border-black/5 dark:border-white/10 space-y-1.5 text-xs">
                  <p className="text-[#5C544D] dark:text-[#D9B98C]">
                    <strong className="text-[#171412] dark:text-white">Key Ingredients:</strong>{' '}
                    {dish.keyIngredients.join(' · ')}
                  </p>
                  <p className="text-[#5C544D] dark:text-[#BDBDBD] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#FF7900] shrink-0" />
                    <span>Recommended: {dish.recommendedRegions.join(', ')}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
