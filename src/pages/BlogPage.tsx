import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BlogCategory } from '../types';
import { MoroccanImage } from '../components/MoroccanImage';

const BLOG_CATEGORIES: ('all' | BlogCategory)[] = [
  'all',
  'Travel Guides',
  'Moroccan Culture',
  'Food',
  'Adventure',
  'Hidden Gems',
  'Travel Tips',
  'Photography',
  'Historical Places',
];

export const BlogPage: React.FC = () => {
  const { blogArticles, t } = useApp();
  const [category, setCategory] = useState<'all' | BlogCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogArticles.filter((art) => {
      if (category !== 'all' && art.category !== category) return false;
      if (q) {
        return (
          art.title.toLowerCase().includes(q) ||
          art.excerpt.toLowerCase().includes(q) ||
          art.author.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [blogArticles, category, query]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Stories, Guides & Local Insights</span>
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display">
            Morocco Travel Blog
          </h1>
          <p className="text-sm sm:text-base text-[#5C544D] dark:text-[#BDBDBD] mt-2 max-w-2xl">
            In-depth seasonal itineraries, Amazigh cultural traditions, culinary secrets, photography notebooks, and architectural field notes.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#FF7900] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles or authors..."
            className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {BLOG_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              category === cat
                ? 'bg-[#FF7900] text-white'
                : 'bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10 text-[#5C544D] dark:text-[#BDBDBD] hover:border-[#FF7900]'
            }`}
          >
            {cat === 'all' ? t.common.all : cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-black/15 dark:border-white/15">
          <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD]">{t.common.noResults}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((art) => (
            <Link
              key={art.id}
              to={`/blog/${art.slug}`}
              className="group rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] hover:border-[#FF7900] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden relative">
                  <MoroccanImage
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[#5C544D] dark:text-[#D9B98C]">
                    <span className="font-semibold text-[#FF7900]">{art.category}</span>
                    <span>·</span>
                    <span>{art.readingTime}</span>
                  </div>
                  <h2 className="text-lg font-bold group-hover:text-[#FF7900] transition-colors line-clamp-2">
                    {art.title}
                  </h2>
                  <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] line-clamp-3">{art.excerpt}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs text-[#5C544D] dark:text-[#BDBDBD]">
                <span>
                  {art.author} · {art.publishedAt}
                </span>
                <ArrowRight className="w-4 h-4 text-[#FF7900] rtl:rotate-180" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
