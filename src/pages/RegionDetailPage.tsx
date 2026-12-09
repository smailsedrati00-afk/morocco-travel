import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Mountain,
  Waves,
  Landmark,
  Utensils,
  Compass,
  Heart,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';
import { InteractiveMap } from '../components/InteractiveMap';

export const RegionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { regions, cities, monuments, natureSites, toggleFavorite, isFavorite, t } = useApp();

  const region = regions.find((r) => r.slug === slug);

  if (!region) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">Region Not Found</h1>
        <Link to="/regions" className="inline-block px-5 py-2.5 rounded-full bg-[#FF7900] text-white text-sm font-semibold">
          Browse All 12 Regions
        </Link>
      </div>
    );
  }

  const regionCities = cities.filter((c) => c.regionId === region.id);
  const regionMonuments = monuments.filter((m) => m.regionId === region.id);
  const regionNature = natureSites.filter((n) => n.regionId === region.id);
  const favKey = `region:${region.id}`;
  const saved = isFavorite(favKey);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[420px] sm:h-[480px] flex items-end bg-[#0B0B0B] text-white overflow-hidden">
        <MoroccanImage src={region.image} alt={region.name} className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/55 to-black/30" />
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pb-10 relative z-10">
          <Link
            to="/regions"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9B98C] hover:text-white mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>All 12 Regions</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-1">
                Capital: {region.capital} · Best Season: {region.bestSeason}
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold font-serif-display">{region.name}</h1>
              <p className="text-sm sm:text-base text-[#D9D4CE] mt-2 max-w-2xl">{region.tagline}</p>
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
        {/* Intro & Geography */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-bold font-serif-display">Region Introduction</h2>
            <p className="text-base text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">{region.description}</p>
            <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">
              <strong className="text-[#171412] dark:text-white">Geography:</strong> {region.geography}
            </p>
            <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">
              <strong className="text-[#171412] dark:text-white">Local Culture:</strong> {region.localCulture}
            </p>
          </div>

          <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] space-y-4">
            <h3 className="text-base font-bold text-[#FF7900]">Regional Snapshot</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#FF7900] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">Recommended Season</p>
                  <p className="font-semibold">{region.bestSeason}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Utensils className="w-4 h-4 text-[#FF7900] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">Traditional Food</p>
                  <p className="font-medium">{region.traditionalFood.join(' · ')}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Compass className="w-4 h-4 text-[#FF7900] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">Recommended Activities</p>
                  <ul className="space-y-1 mt-1 text-xs">
                    {region.recommendedActivities.map((act) => (
                      <li key={act}>• {act}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cities in Region */}
        <div>
          <h2 className="text-2xl font-bold font-serif-display mb-5">Cities & Towns ({regionCities.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {regionCities.map((city) => (
              <Link
                key={city.id}
                to={`/cities/${city.slug}`}
                className="group rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] hover:border-[#FF7900] transition-colors"
              >
                <div className="aspect-[16/10] relative overflow-hidden">
                  <MoroccanImage
                    src={city.image}
                    alt={city.name}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 start-3 text-sm font-bold text-white flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#FF7900]" />
                    <span>{city.name}</span>
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] line-clamp-2">{city.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Beaches, Mountains & Monuments */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]">
            <h3 className="text-base font-bold flex items-center gap-2 mb-3">
              <Landmark className="w-4 h-4 text-[#FF7900]" />
              <span>Historical Monuments</span>
            </h3>
            <ul className="space-y-2 text-sm text-[#5C544D] dark:text-[#BDBDBD]">
              {region.monuments.map((m) => (
                <li key={m}>• {m}</li>
              ))}
            </ul>
            {regionMonuments.length > 0 && (
              <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/10 flex flex-wrap gap-2">
                {regionMonuments.map((rm) => (
                  <Link key={rm.id} to={`/monuments/${rm.slug}`} className="text-xs font-semibold text-[#FF7900] hover:underline">
                    {rm.name} →
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]">
            <h3 className="text-base font-bold flex items-center gap-2 mb-3">
              <Mountain className="w-4 h-4 text-[#FF7900]" />
              <span>Mountains & Nature</span>
            </h3>
            <ul className="space-y-2 text-sm text-[#5C544D] dark:text-[#BDBDBD]">
              {[...region.mountains, ...region.naturalAttractions].map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            {regionNature.length > 0 && (
              <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/10 flex flex-wrap gap-2">
                {regionNature.map((rn) => (
                  <Link key={rn.id} to={`/nature/${rn.slug}`} className="text-xs font-semibold text-[#FF7900] hover:underline">
                    {rn.name} →
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]">
            <h3 className="text-base font-bold flex items-center gap-2 mb-3">
              <Waves className="w-4 h-4 text-[#FF7900]" />
              <span>Beaches & Coastlines</span>
            </h3>
            {region.beaches.length > 0 ? (
              <ul className="space-y-2 text-sm text-[#5C544D] dark:text-[#BDBDBD]">
                {region.beaches.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD]">
                Inland mountain & oasis region celebrated for waterfalls, alpine lakes, and Saharan valleys.
              </p>
            )}
          </div>
        </div>

        {/* Photo Gallery */}
        <div>
          <h2 className="text-2xl font-bold font-serif-display mb-5">Photo Gallery</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {region.gallery.map((img, i) => (
              <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden border border-black/10 dark:border-white/10">
                <MoroccanImage src={img} alt={`${region.name} Gallery ${i + 1}`} className="w-full h-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Regional Map */}
        <div>
          <h2 className="text-2xl font-bold font-serif-display mb-5">Interactive Region Map</h2>
          <InteractiveMap
            heightClass="h-[420px]"
            focusRegionId={region.id}
            focusCoords={{ lat: region.coordinates.lat, lng: region.coordinates.lng, zoom: 7 }}
          />
        </div>
      </div>
    </div>
  );
};
