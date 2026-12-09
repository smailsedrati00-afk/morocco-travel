import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Compass, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';
import { InteractiveMap } from '../components/InteractiveMap';

export const NatureDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { natureSites, toggleFavorite, isFavorite, t } = useApp();

  const site = natureSites.find((n) => n.slug === slug);

  if (!site) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">Natural Site Not Found</h1>
        <Link to="/nature" className="inline-block px-5 py-2.5 rounded-full bg-[#FF7900] text-white text-sm font-semibold">
          Explore Moroccan Nature
        </Link>
      </div>
    );
  }

  const favKey = `nature:${site.id}`;
  const saved = isFavorite(favKey);

  return (
    <div>
      <section className="relative h-[400px] sm:h-[460px] flex items-end bg-[#0B0B0B] text-white overflow-hidden">
        <MoroccanImage src={site.image} alt={site.name} className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/55 to-black/30" />
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pb-10 relative z-10">
          <Link to="/nature" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9B98C] hover:text-white mb-4">
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>Nature & Landscapes</span>
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-1">
                {site.category} · {site.elevationOrCoast}
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold font-serif-display">{site.name}</h1>
              <p className="text-sm text-[#D9D4CE] mt-2 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#FF7900]" />
                <span>{site.regionName}</span>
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
          <div className="lg:col-span-2 space-y-5">
            <h2 className="text-2xl font-bold font-serif-display">Landscape Overview</h2>
            <p className="text-base text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">{site.description}</p>
            <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">
              <strong className="text-[#171412] dark:text-white">Ecology & Terrain:</strong> {site.ecologyAndLandscape}
            </p>
          </div>

          <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] space-y-4">
            <h3 className="text-base font-bold text-[#FF7900]">Field Notes</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#FF7900] mt-0.5" />
                <div>
                  <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">Best Season</p>
                  <p className="font-semibold">{site.bestSeason}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Compass className="w-4 h-4 text-[#FF7900] mt-0.5" />
                <div>
                  <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">Recommended Activities</p>
                  <ul className="space-y-1 mt-1 text-xs">
                    {site.activities.map((a) => (
                      <li key={a}>• {a}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {site.gallery.map((img, idx) => (
            <div key={idx} className="aspect-[16/10] rounded-xl overflow-hidden border border-black/10 dark:border-white/10">
              <MoroccanImage src={img} alt={`${site.name} ${idx + 1}`} className="w-full h-full" />
            </div>
          ))}
        </div>

        <InteractiveMap
          heightClass="h-[380px]"
          compact
          focusCoords={{ lat: site.coordinates.lat, lng: site.coordinates.lng, zoom: 10 }}
        />
      </div>
    </div>
  );
};
