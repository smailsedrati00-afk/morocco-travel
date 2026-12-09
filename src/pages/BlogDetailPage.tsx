import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { blogArticles } = useApp();

  const article = blogArticles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">Article Not Found</h1>
        <Link to="/blog" className="inline-block px-5 py-2.5 rounded-full bg-[#FF7900] text-white text-sm font-semibold">
          Back to Travel Blog
        </Link>
      </div>
    );
  }

  const related = blogArticles.filter((a) => a.id !== article.id && (article.relatedIds.includes(a.id) || a.category === article.category)).slice(0, 3);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7900] hover:underline mb-4">
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          <span>Back to Travel Blog</span>
        </Link>
        <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider">{article.category}</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display mt-2 leading-tight">
          {article.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C544D] dark:text-[#BDBDBD] mt-4">
          <span className="inline-flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#FF7900]" />
            {article.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#FF7900]" />
            {article.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#FF7900]" />
            {article.readingTime}
          </span>
        </div>
      </div>

      <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10">
        <MoroccanImage src={article.image} alt={article.title} className="w-full h-full" />
      </div>

      <div className="space-y-5 text-base sm:text-lg text-[#3A342F] dark:text-[#D9D4CE] leading-relaxed">
        <p className="font-semibold text-[#171412] dark:text-white">{article.excerpt}</p>
        {article.content.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      <div className="pt-4 border-t border-black/10 dark:border-white/10 text-xs text-[#5C544D] dark:text-[#D9B98C]">
        Topics: {article.tags.join(' · ')}
      </div>

      {related.length > 0 && (
        <div className="pt-8 border-t border-black/10 dark:border-white/10">
          <h2 className="text-2xl font-bold font-serif-display mb-5">Related Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((rel) => (
              <Link
                key={rel.id}
                to={`/blog/${rel.slug}`}
                className="group rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] hover:border-[#FF7900] transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <MoroccanImage src={rel.image} alt={rel.title} className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold text-[#FF7900]">{rel.category}</p>
                  <h3 className="text-sm font-bold mt-1 line-clamp-2">{rel.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};
