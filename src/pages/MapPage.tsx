import React from 'react';
import { Compass } from 'lucide-react';
import { InteractiveMap } from '../components/InteractiveMap';

export const MapPage: React.FC = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div>
        <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-1 flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5" />
          <span>Leaflet & OpenStreetMap Explorer</span>
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold font-serif-display">Interactive Morocco Map</h1>
        <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] mt-1.5 max-w-2xl">
          Filter across all 12 regions, 50+ cities, 23 historical wonders, and natural sanctuaries. Click any pin to view nearby attractions and open its full guide.
        </p>
      </div>

      <InteractiveMap heightClass="h-[620px]" />
    </div>
  );
};
