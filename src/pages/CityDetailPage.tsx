import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Heart, Landmark, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';
import { InteractiveMap } from '../components/InteractiveMap';

export const CityDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { cities, monuments, hotels, toggleFavorite, isFavorite, t } = useApp();

  const city = cities.find((c) => c.slug === slug);

  if (!city) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">City Not Found</h1>
        <Link to="/cities" className="inline-block px-5 py-2.5 rounded-full bg-[#FF7900] text-white text-sm font-semibold">
          Browse All Cities
        </Link>
      </div>
    );
  }

  const cityMonuments = monuments.filter((m) => m.city.toLowerCase().includes(city.name.toLowerCase()));
  const cityHotels = hotels.filter((h) => h.city.toLowerCase().includes(city.name.toLowerCase()));
  const favKey = `city:${city.id}`;
  const saved = isFavorite(favKey);

  return (
    <div>
      <section className="relative h-[400px] sm:h-[460px] flex items-end bg-[#0B0B0B] text-white overflow-hidden">
        <MoroccanImage src={city.image} alt={city.name} className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/55 to-black/30" />
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pb-10 relative z-10">
          <Link
            to="/cities"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9B98C] hover:text-white mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>All Moroccan Cities</span>
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-1">
                {city.regionName} · {city.category}
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold font-serif-display">{city.name}</h1>
              <p className="text-sm sm:text-base text-[#D9D4CE] mt-2 max-w-2xl">{city.tagline}</p>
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
            <div>
              <h2 className="text-2xl font-bold font-serif-display mb-2">About {city.name}</h2>
              <p className="text-base text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">{city.description}</p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-1.5">Historical Heritage</h3>
              <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">{city.history}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]">
                <h4 className="text-sm font-bold text-[#FF7900] mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Top Highlights</span>
                </h4>
                <ul className="space-y-1.5 text-sm text-[#5C544D] dark:text-[#BDBDBD]">
                  {city.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]">
                <h4 className="text-sm font-bold text-[#E5A644] mb-2 flex items-center gap-1.5">
                  <Landmark className="w-4 h-4" />
                  <span>Must-See Places</span>
                </h4>
                <ul className="space-y-1.5 text-sm text-[#5C544D] dark:text-[#BDBDBD]">
                  {city.mustSee.map((m) => (
                    <li key={m}>• {m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] space-y-4 h-fit">
            <h3 className="text-base font-bold">City Travel Essentials</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF7900] mt-0.5" />
                <div>
                  <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">Administrative Region</p>
                  <Link to={`/regions/${city.regionId}`} className="font-semibold text-[#FF7900] hover:underline">
                    {city.regionName}
                  </Link>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#FF7900] mt-0.5" />
                <div>
                  <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">Best Time to Visit</p>
                  <p className="font-semibold">{city.bestTimeToVisit}</p>
                </div>
              </div>
            </div>
            <Link
              to="/packages"
              className="block w-full text-center py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold transition-colors"
            >
              Browse Trips Including {city.name}
            </Link>
          </div>
        </div>

        {cityMonuments.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold font-serif-display mb-5">Famous Monuments in {city.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {cityMonuments.map((m) => (
                <Link
                  key={m.id}
                  to={`/monuments/${m.slug}`}
                  className="group rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] hover:border-[#FF7900] transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <MoroccanImage src={m.image} alt={m.name} className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#FF7900] font-semibold">{m.era}</p>
                    <h3 className="text-base font-bold mt-0.5">{m.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {cityHotels.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold font-serif-display mb-5">Where to Stay in {city.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {cityHotels.map((h) => (
                <Link
                  key={h.id}
                  to="/hotels"
                  className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] hover:border-[#FF7900] transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <MoroccanImage src={h.image} alt={h.name} className="w-full h-full" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#FF7900] font-semibold">{h.category}</p>
                    <h3 className="text-base font-bold mt-0.5">{h.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="text-2xl font-bold font-serif-display mb-5">Location on Map</h2>
          <InteractiveMap
            heightClass="h-[380px]"
            compact
            focusCoords={{ lat: city.coordinates.lat, lng: city.coordinates.lng, zoom: 11 }}
          />
        </div>
      </div>
    </div>
  );
};
