import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Info, Sparkles, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';
import { InteractiveMap } from '../components/InteractiveMap';

export const MonumentDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { monuments, toggleFavorite, isFavorite, t } = useApp();

  const monument = monuments.find((m) => m.slug === slug);

  if (!monument) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">Monument Not Found</h1>
        <Link to="/monuments" className="inline-block px-5 py-2.5 rounded-full bg-[#FF7900] text-white text-sm font-semibold">
          Explore Moroccan Wonders
        </Link>
      </div>
    );
  }

  const favKey = `monument:${monument.id}`;
  const saved = isFavorite(favKey);

  return (
    <div>
      <section className="relative h-[420px] sm:h-[480px] flex items-end bg-[#0B0B0B] text-white overflow-hidden">
        <MoroccanImage src={monument.image} alt={monument.name} className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/55 to-black/30" />
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pb-10 relative z-10">
          <Link
            to="/monuments"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9B98C] hover:text-white mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>Moroccan Wonders</span>
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-1">
                {monument.era} {monument.unesco ? '· UNESCO World Heritage' : ''}
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold font-serif-display">{monument.name}</h1>
              <p className="text-sm text-[#D9D4CE] mt-2 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#FF7900]" />
                <span>
                  {monument.city}, {monument.regionName}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleFavorite(favKey)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer self-start md:self-end ${
                saved ? 'bg-[#FF7900] text-white' : 'bg-white/10 hover:bg-[#FF7900] border border-white/25 text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} />
              <span>{saved ? t.common.saved : t.common.saveFavorite}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold font-serif-display mb-2">Overview</h2>
              <p className="text-base text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">{monument.description}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-serif-display mb-2">Historical Background</h2>
              <p className="text-sm sm:text-base text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">
                {monument.historicalBackground}
              </p>
            </div>

            <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]">
              <h3 className="text-lg font-bold flex items-center gap-2 text-[#FF7900] mb-3">
                <Sparkles className="w-4 h-4" />
                <span>Interesting Facts</span>
              </h3>
              <ul className="space-y-2 text-sm text-[#5C544D] dark:text-[#BDBDBD]">
                {monument.interestingFacts.map((fact) => (
                  <li key={fact}>• {fact}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] space-y-4">
              <h3 className="text-base font-bold flex items-center gap-2 text-[#E5A644]">
                <Info className="w-4 h-4" />
                <span>Visitor Information</span>
              </h3>
              <div className="space-y-3 text-xs sm:text-sm">
                <div>
                  <p className="text-[#5C544D] dark:text-[#BDBDBD] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FF7900]" />
                    <span>Opening Hours</span>
                  </p>
                  <p className="font-semibold mt-0.5">{monument.visitorInfo.openingHours}</p>
                </div>
                <div>
                  <p className="text-[#5C544D] dark:text-[#BDBDBD]">Dress Code & Preparation</p>
                  <p className="font-semibold mt-0.5">{monument.visitorInfo.dressCode}</p>
                </div>
                <div>
                  <p className="text-[#5C544D] dark:text-[#BDBDBD]">Recommended Duration</p>
                  <p className="font-semibold mt-0.5">{monument.visitorInfo.recommendedDuration}</p>
                </div>
                <div>
                  <p className="text-[#5C544D] dark:text-[#BDBDBD]">Access Notes</p>
                  <p className="font-medium mt-0.5">{monument.visitorInfo.accessNotes}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]">
              <h3 className="text-base font-bold mb-3">Nearby Attractions</h3>
              <ul className="space-y-2 text-sm text-[#5C544D] dark:text-[#BDBDBD]">
                {monument.nearbyAttractions.map((n) => (
                  <li key={n}>• {n}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold font-serif-display mb-5">Photo Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {monument.gallery.map((img, i) => (
              <div key={i} className="aspect-[16/10] rounded-xl overflow-hidden border border-black/10 dark:border-white/10">
                <MoroccanImage src={img} alt={`${monument.name} photo ${i + 1}`} className="w-full h-full" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold font-serif-display mb-5">Interactive Map Location</h2>
          <InteractiveMap
            heightClass="h-[380px]"
            compact
            focusCoords={{ lat: monument.coordinates.lat, lng: monument.coordinates.lng, zoom: 12 }}
          />
        </div>
      </div>
    </div>
  );
};
