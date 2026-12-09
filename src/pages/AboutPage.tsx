import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, MapPin, Landmark, Mountain, ArrowRight } from 'lucide-react';
import { MoroccanImage } from '../components/MoroccanImage';
import { useApp } from '../context/AppContext';

export const AboutPage: React.FC = () => {
  const { regions, cities, monuments, natureSites, siteImages } = useApp();

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider">
            About MOROCCO TRAVEL
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif-display leading-tight">
            Discover Morocco. Experience the Extraordinary.
          </h1>
          <p className="text-base text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">
            MOROCCO TRAVEL is a comprehensive destination showcase crafted to illuminate every corner of the Kingdom—from Tangier’s Strait of Gibraltar and Chefchaouen’s mountain alleys to Fes’s medieval guilds, the Sahara dunes of Merzouga, and Dakhla’s turquoise lagoon.
          </p>
          <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] leading-relaxed">
            Built around structured geographic data for all 12 administrative regions, interactive OpenStreetMap cartography, and authentic cultural context in English, French, and Arabic, our platform helps travelers plan meaningful journeys rooted in Moroccan hospitality.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/regions"
              className="px-6 py-3 rounded-full bg-[#FF7900] hover:bg-[#e56d00] text-white text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>Explore 12 Regions</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full border border-black/15 dark:border-white/15 hover:border-[#FF7900] text-sm font-semibold"
            >
              Contact Our Team
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden">
            <MoroccanImage src={siteImages.aitBenhaddou || ''} alt="Ait Ben Haddou" className="w-full h-full" />
          </div>
          <div className="aspect-[4/5] rounded-2xl overflow-hidden mt-8">
            <MoroccanImage src={siteImages.chefchaouen || ''} alt="Chefchaouen" className="w-full h-full" />
          </div>
        </div>
      </div>

      {/* Coverage Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]">
          <Compass className="w-6 h-6 text-[#FF7900] mb-3" />
          <p className="text-3xl font-bold tabular-nums">{regions.length}</p>
          <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] mt-1">Administrative Regions</p>
        </div>
        <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]">
          <MapPin className="w-6 h-6 text-[#FF7900] mb-3" />
          <p className="text-3xl font-bold tabular-nums">{cities.length}+</p>
          <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] mt-1">Cities & Oasis Towns</p>
        </div>
        <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]">
          <Landmark className="w-6 h-6 text-[#FF7900] mb-3" />
          <p className="text-3xl font-bold tabular-nums">{monuments.length}</p>
          <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] mt-1">Moroccan Wonders</p>
        </div>
        <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]">
          <Mountain className="w-6 h-6 text-[#FF7900] mb-3" />
          <p className="text-3xl font-bold tabular-nums">{natureSites.length}</p>
          <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] mt-1">Natural Sanctuaries</p>
        </div>
      </div>
    </div>
  );
};
