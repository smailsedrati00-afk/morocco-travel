import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Search,
  MapPin,
  Calendar,
  Users,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Map as MapIcon,
  Award,
  Sparkles,
  Mountain,
  Utensils,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';
import { InteractiveMap } from '../components/InteractiveMap';

const HERO_SLIDES = [
  {
    imageKey: 'heroSahara',
    label: 'Merzouga · Erg Chebbi Sahara',
    route: '/monuments/merzouga-sahara',
  },
  {
    imageKey: 'aitBenhaddou',
    label: 'Ouarzazate · Ait Ben Haddou',
    route: '/monuments/ait-ben-haddou',
  },
  {
    imageKey: 'heroChefchaouen',
    label: 'Rif Mountains · Chefchaouen',
    route: '/cities/chefchaouen',
  },
  {
    imageKey: 'heroAtlas',
    label: 'High Atlas · Toubkal Peaks',
    route: '/nature/high-atlas',
  },
  {
    imageKey: 'koutoubia',
    label: 'Marrakech · Koutoubia Sunset',
    route: '/cities/marrakech',
  },
];

export const HomePage: React.FC = () => {
  const {
    t,
    regions,
    cities,
    monuments,
    experiences,
    gastronomy,
    packages,
    natureSites,
    siteImages,
    openBookingModal,
  } = useApp();
  const navigate = useNavigate();
  const heroSlides = HERO_SLIDES.map((slide) => ({
    ...slide,
    image: siteImages[slide.imageKey] || '',
  }));

  const [slideIndex, setSlideIndex] = useState(0);
  const [searchCity, setSearchCity] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState(2);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCity.trim()) params.set('q', searchCity.trim());
    if (selectedRegion !== 'all') params.set('region', selectedRegion);
    if (travelDate) params.set('date', travelDate);
    if (travelers) params.set('travelers', String(travelers));
    navigate(`/cities?${params.toString()}`);
  };

  const featuredCities = [
    cities.find((c) => c.id === 'marrakech'),
    cities.find((c) => c.id === 'chefchaouen'),
    cities.find((c) => c.id === 'merzouga'),
    cities.find((c) => c.id === 'fes'),
    cities.find((c) => c.id === 'essaouira'),
  ].filter(Boolean);

  const featuredExperiences = experiences.slice(0, 4);
  const featuredWonders = monuments.slice(0, 4);

  return (
    <div className="bg-[#FAF7F2] dark:bg-[#0B0B0B] text-[#171412] dark:text-white">
      {/* HERO SECTION — Recreating the reference dark cinematic composition */}
      <section className="relative min-h-[680px] lg:min-h-[760px] flex flex-col justify-end overflow-hidden bg-[#0B0B0B] text-white">
        {/* Background Image Slider */}
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.label}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === slideIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <MoroccanImage src={slide.image} alt={slide.label} className="w-full h-full scale-[1.02]" />
          </div>
        ))}

        {/* Cinematic Gradient Scrim & Moroccan Topographic Curves */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/95 via-[#0B0B0B]/65 to-[#0B0B0B]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/50" />
        <div className="absolute inset-0 moroccan-topo-bg opacity-60 pointer-events-none" />

        {/* Right Handwritten Accent & Slider Controls */}
        <div className="hidden md:flex flex-col items-end gap-4 absolute top-24 end-8 lg:end-14 z-20">
          <span className="font-script-accent text-3xl lg:text-4xl text-white/90 -rotate-6 drop-shadow">
            {t.hero.scriptBadge}
          </span>
        </div>

        <div className="absolute end-4 sm:end-8 bottom-48 sm:bottom-52 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
            aria-label="Previous Slide"
            className="w-10 h-10 rounded-full bg-black/50 hover:bg-[#FF7900] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer backdrop-blur-sm"
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => setSlideIndex((prev) => (prev + 1) % heroSlides.length)}
            aria-label="Next Slide"
            className="w-10 h-10 rounded-full bg-black/50 hover:bg-[#FF7900] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer backdrop-blur-sm"
          >
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>

        {/* Hero Main Content */}
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <p className="text-xs sm:text-sm tracking-[0.2em] text-[#D9B98C] font-medium mb-3">
              {t.hero.kicker}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-5">
              {t.hero.titleLine1}{' '}
              <span className="font-script-accent text-[#FF7900] text-5xl sm:text-6xl lg:text-7xl font-normal px-1">
                {t.hero.titleAccent}
              </span>{' '}
              <span className="relative inline-block">
                {t.hero.titleLine2}
                <svg
                  viewBox="0 0 220 14"
                  className="absolute -bottom-2 inset-x-0 w-full h-3 text-[#FF7900]"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M2 10 Q110 2 218 8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#D9D4CE] max-w-xl leading-relaxed mb-7">
              {t.hero.subtitle}
            </p>

            {/* Hero Primary Action */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Link
                to="/regions"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF7900] hover:bg-[#e56d00] text-white text-sm font-semibold transition-colors shadow-lg shadow-[#FF7900]/20"
              >
                <span>{t.hero.exploreBtn}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>

              <Link
                to={heroSlides[slideIndex].route}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#D9B98C] hover:text-white ms-2 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FF7900]" />
                <span>{heroSlides[slideIndex].label}</span>
              </Link>
            </div>
          </motion.div>

          {/* Horizontal Search Bar Pill (Reference Image Pattern) */}
          <form
            onSubmit={handleHeroSearch}
            className="w-full max-w-4xl rounded-2xl lg:rounded-full bg-[#171412]/90 border border-white/15 backdrop-blur-xl p-2 sm:p-2.5 shadow-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2 items-center"
          >
            <div className="lg:col-span-4 flex items-center gap-2.5 px-3 py-2">
              <Search className="w-4 h-4 text-[#BDBDBD] shrink-0" />
              <input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                placeholder={t.hero.searchInputPlaceholder}
                className="w-full bg-transparent text-sm text-white placeholder:text-[#9E9892] focus:outline-none"
              />
            </div>

            <div className="lg:col-span-3 flex items-center gap-2 px-3 py-2 border-t sm:border-t-0 lg:border-s border-white/10">
              <MapPin className="w-4 h-4 text-[#FF7900] shrink-0" />
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                aria-label={t.hero.allRegions}
                className="w-full bg-transparent text-sm text-white focus:outline-none cursor-pointer [&>option]:bg-[#171412]"
              >
                <option value="all">{t.hero.allRegions}</option>
                {regions.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2 flex items-center gap-2 px-3 py-2 border-t lg:border-t-0 lg:border-s border-white/10">
              <Calendar className="w-4 h-4 text-[#FF7900] shrink-0" />
              <input
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                aria-label={t.hero.anyDate}
                className="w-full bg-transparent text-xs text-white focus:outline-none [color-scheme:dark]"
              />
            </div>

            <div className="lg:col-span-1 flex items-center gap-1.5 px-3 py-2 border-t lg:border-t-0 lg:border-s border-white/10">
              <Users className="w-4 h-4 text-[#FF7900] shrink-0" />
              <input
                type="number"
                min={1}
                max={20}
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                aria-label={t.hero.travelersLabel}
                className="w-10 bg-transparent text-sm text-white focus:outline-none tabular-nums"
              />
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full py-3 px-5 rounded-xl lg:rounded-full bg-[#FF7900] hover:bg-[#e56d00] text-white text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{t.hero.searchBtn}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* TOP DESTINATIONS STRIP (Reference Screenshot Signature Band) */}
      <section className="bg-[#EFE9DF] dark:bg-[#0B0B0B] py-12 border-b border-black/10 dark:border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                {t.home.topDestinationsTitle} <br />
                <span className="text-[#FF7900]">{t.home.topDestinationsAccent}</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#5C544D] dark:text-[#BDBDBD]">
                {t.home.topDestinationsSub}
              </p>
              <Link
                to="/cities"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#171412] border border-black/10 dark:border-white/15 hover:border-[#FF7900] text-xs font-semibold transition-colors"
              >
                <span>{t.home.viewAllDestinations}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FF7900] rtl:rotate-180" />
              </Link>
            </div>

            <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {featuredCities.map((city) =>
                city ? (
                  <Link
                    key={city.id}
                    to={`/cities/${city.slug}`}
                    className="group relative aspect-[4/3] sm:aspect-[16/11] rounded-xl overflow-hidden border border-black/10 dark:border-white/15 bg-[#171412]"
                  >
                    <MoroccanImage
                      src={city.image}
                      alt={city.name}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2 text-white">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <MapPin className="w-3.5 h-3.5 text-[#FF7900] shrink-0" />
                        <span className="text-xs sm:text-sm font-semibold truncate">{city.name}</span>
                      </div>
                      <span className="text-[10px] text-[#E5A644] shrink-0 hidden sm:inline">
                        {city.category.split(' ')[0]}
                      </span>
                    </div>
                  </Link>
                ) : null
              )}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST PILLARS + UNFORGETTABLE EXPERIENCES (Reference Screenshot Lower Band) */}
      <section className="py-14 bg-[#FAF7F2] dark:bg-[#0E0D0C] relative overflow-hidden">
        <div className="absolute inset-0 moroccan-topo-bg opacity-40 pointer-events-none" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Trust Card with Sunset Silhouette */}
            <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] flex flex-col justify-between">
              <div className="p-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="w-10 h-10 mx-auto rounded-full bg-[#FF7900]/15 text-[#FF7900] flex items-center justify-center mb-2.5">
                    <Compass className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold">{t.home.trustedTitle}</p>
                  <p className="text-[11px] text-[#5C544D] dark:text-[#BDBDBD] mt-0.5">{t.home.trustedSub}</p>
                </div>
                <div>
                  <div className="w-10 h-10 mx-auto rounded-full bg-[#FF7900]/15 text-[#FF7900] flex items-center justify-center mb-2.5">
                    <MapIcon className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold">{t.home.supportTitle}</p>
                  <p className="text-[11px] text-[#5C544D] dark:text-[#BDBDBD] mt-0.5">{t.home.supportSub}</p>
                </div>
                <div>
                  <div className="w-10 h-10 mx-auto rounded-full bg-[#FF7900]/15 text-[#FF7900] flex items-center justify-center mb-2.5">
                    <Award className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold">{t.home.curatedTitle}</p>
                  <p className="text-[11px] text-[#5C544D] dark:text-[#BDBDBD] mt-0.5">{t.home.curatedSub}</p>
                </div>
              </div>

              <div className="relative h-32 overflow-hidden">
                <MoroccanImage src={siteImages.heroSahara || ''} alt="Sahara Sunset Horizon" className="w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-[#FF7900]/20 to-transparent" />
                <div className="absolute bottom-3 start-4 end-4 flex items-center justify-between text-white text-xs">
                  <span className="font-semibold">Tanger to Dakhla</span>
                  <Link to="/map" className="text-[#FF7900] font-semibold hover:underline">
                    Open Atlas →
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Experiences Row */}
            <div className="lg:col-span-8 flex flex-col justify-between gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold">
                    {t.home.experiencesTitle} <span className="text-[#FF7900]">{t.home.experiencesAccent}</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5C544D] dark:text-[#BDBDBD] mt-1">
                    {t.home.experiencesSub}
                  </p>
                </div>
                <Link
                  to="/experiences"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#171412] border border-black/10 dark:border-white/15 hover:border-[#FF7900] text-xs font-semibold self-start sm:self-auto whitespace-nowrap"
                >
                  <span>{t.home.exploreExperiences}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF7900] rtl:rotate-180" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {featuredExperiences.map((exp) => (
                  <Link
                    key={exp.id}
                    to="/experiences"
                    className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-black/10 dark:border-white/15 bg-[#171412]"
                  >
                    <MoroccanImage
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <div className="absolute bottom-3 inset-x-3 text-white">
                      <p className="text-[10px] font-semibold text-[#FF7900] uppercase tracking-wider truncate">
                        {exp.category}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold line-clamp-1 mt-0.5">{exp.title}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL 12 REGIONS OF MOROCCO */}
      <section className="py-16 border-t border-black/10 dark:border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-1">
                Complete Territory Showcase
              </p>
              <h2 className="text-3xl font-bold font-serif-display">{t.home.regionsTitle}</h2>
              <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] mt-1.5 max-w-2xl">{t.home.regionsSub}</p>
            </div>
            <Link
              to="/regions"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7900] hover:underline whitespace-nowrap"
            >
              <span>All 12 Regions</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {regions.map((region, i) => (
              <Link
                key={region.id}
                to={`/regions/${region.slug}`}
                className="group rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] hover:border-[#FF7900] transition-colors flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <MoroccanImage
                    src={region.image}
                    alt={region.name}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 start-3 text-xs font-semibold text-[#E5A644] tabular-nums">
                    {String(i + 1).padStart(2, '0')} · {region.capital}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold group-hover:text-[#FF7900] transition-colors">{region.name}</h3>
                    <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] mt-1.5 line-clamp-2">{region.tagline}</p>
                  </div>
                  <p className="text-[11px] text-[#5C544D] dark:text-[#D9B98C] mt-3 pt-3 border-t border-black/5 dark:border-white/10 tabular-nums">
                    {region.cities.length} Cities · {region.bestSeason}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MOROCCAN WONDERS & MONUMENTS */}
      <section className="py-16 bg-[#F2ECE3] dark:bg-[#110F0D] border-t border-black/10 dark:border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-1">
                23 Iconic Landmarks
              </p>
              <h2 className="text-3xl font-bold font-serif-display">{t.home.wondersTitle}</h2>
              <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] mt-1.5 max-w-2xl">{t.home.wondersSub}</p>
            </div>
            <Link
              to="/monuments"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold whitespace-nowrap"
            >
              <span>{t.home.viewAllWonders}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredWonders.map((mon) => (
              <Link
                key={mon.id}
                to={`/monuments/${mon.slug}`}
                className="group rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] hover:border-[#FF7900] transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <MoroccanImage
                    src={mon.image}
                    alt={mon.name}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 start-3 end-3 text-white">
                    <p className="text-[11px] text-[#E5A644] font-medium">
                      {mon.city} {mon.unesco ? '· UNESCO' : ''}
                    </p>
                    <h3 className="text-base font-bold">{mon.name}</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] line-clamp-2">{mon.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NATURE & GASTRONOMY SPLIT */}
      <section className="py-16 border-t border-black/10 dark:border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Nature Highlight */}
          <div className="rounded-2xl p-6 sm:p-8 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#FF7900] mb-2">
                <Mountain className="w-4 h-4" />
                <span>Natural Morocco</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif-display">{t.home.natureTitle}</h2>
              <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] mt-2">{t.home.natureSub}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {natureSites.slice(0, 4).map((site) => (
                <Link
                  key={site.id}
                  to={`/nature/${site.slug}`}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden"
                >
                  <MoroccanImage
                    src={site.image}
                    alt={site.name}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-2.5 inset-x-3 text-white">
                    <p className="text-[10px] text-[#FF7900] font-semibold uppercase">{site.category}</p>
                    <p className="text-xs font-bold truncate">{site.name}</p>
                  </div>
                </Link>
              ))}
            </div>

            <Link
              to="/nature"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7900] hover:underline self-start"
            >
              <span>Explore Deserts, Mountains, Waterfalls & Beaches</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          {/* Gastronomy Highlight */}
          <div className="rounded-2xl p-6 sm:p-8 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#FF7900] mb-2">
                <Utensils className="w-4 h-4" />
                <span>Culinary Heritage</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif-display">{t.home.gastronomyTitle}</h2>
              <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] mt-2">{t.home.gastronomySub}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {gastronomy.slice(0, 4).map((dish) => (
                <Link
                  key={dish.id}
                  to="/gastronomy"
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden"
                >
                  <MoroccanImage
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-2.5 inset-x-3 text-white">
                    <p className="text-[10px] text-[#E5A644] font-semibold uppercase">{dish.category}</p>
                    <p className="text-xs font-bold truncate">{dish.name}</p>
                  </div>
                </Link>
              ))}
            </div>

            <Link
              to="/gastronomy"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7900] hover:underline self-start"
            >
              <span>Discover Taste of Morocco</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* CURATED PACKAGES & INTERACTIVE MAP */}
      <section className="py-16 bg-[#F2ECE3] dark:bg-[#110F0D] border-t border-black/10 dark:border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Packages */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-1">
                  Itineraries & Demo Planner
                </p>
                <h2 className="text-3xl font-bold font-serif-display">{t.home.packagesTitle}</h2>
                <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] mt-1">{t.home.packagesSub}</p>
              </div>
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7900] hover:underline whitespace-nowrap"
              >
                <span>View All {packages.length} Packages</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {packages.slice(0, 3).map((pkg) => (
                <div
                  key={pkg.id}
                  className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] relative overflow-hidden">
                      <MoroccanImage src={pkg.image} alt={pkg.title} className="w-full h-full" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute bottom-3 start-3 text-xs font-semibold text-[#FF7900] tabular-nums">
                        {pkg.durationDays} Days · {pkg.budgetTier}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold">{pkg.title}</h3>
                      <p className="text-xs text-[#5C544D] dark:text-[#D9B98C] mt-1">
                        {pkg.citiesCovered.join(' · ')}
                      </p>
                      <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] mt-3 line-clamp-2">{pkg.summary}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openBookingModal({ type: 'package', itemId: pkg.id, itemTitle: pkg.title })}
                      className="flex-1 py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {t.common.requestBooking}
                    </button>
                    <Link
                      to="/packages"
                      className="px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 text-xs font-semibold hover:border-[#FF7900] transition-colors"
                    >
                      Itinerary
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Map Preview */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>OpenStreetMap · Leaflet</span>
                </p>
                <h2 className="text-3xl font-bold font-serif-display">{t.home.mapTitle}</h2>
                <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] mt-1">{t.home.mapSub}</p>
              </div>
              <Link
                to="/map"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold whitespace-nowrap"
              >
                <span>{t.home.openFullMap}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
            <InteractiveMap heightClass="h-[460px]" />
          </div>
        </div>
      </section>
    </div>
  );
};
