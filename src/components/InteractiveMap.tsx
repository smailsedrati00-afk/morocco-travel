import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useNavigate } from 'react-router-dom';
import { Search, Layers, Compass, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

type MarkerCategory = 'all' | 'region' | 'city' | 'monument' | 'nature';

export interface MapMarkerItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<MarkerCategory, 'all'>;
  lat: number;
  lng: number;
  route: string;
  regionId: string;
}

interface InteractiveMapProps {
  heightClass?: string;
  initialCategory?: MarkerCategory;
  focusRegionId?: string;
  focusCoords?: { lat: number; lng: number; zoom?: number };
  compact?: boolean;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  heightClass = 'h-[540px]',
  initialCategory = 'all',
  focusRegionId,
  focusCoords,
  compact = false,
}) => {
  const { regions, cities, monuments, natureSites, theme } = useApp();
  const navigate = useNavigate();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  const [category, setCategory] = useState<MarkerCategory>(initialCategory);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMarker, setSelectedMarker] = useState<MapMarkerItem | null>(null);

  const allMarkers = useMemo<MapMarkerItem[]>(() => {
    const rMarkers: MapMarkerItem[] = regions.map((r) => ({
      id: `region-${r.id}`,
      name: r.name,
      subtitle: `Region · Capital: ${r.capital}`,
      category: 'region',
      lat: r.coordinates.lat,
      lng: r.coordinates.lng,
      route: `/regions/${r.slug}`,
      regionId: r.id,
    }));

    const cMarkers: MapMarkerItem[] = cities.map((c) => ({
      id: `city-${c.id}`,
      name: c.name,
      subtitle: `City · ${c.regionName}`,
      category: 'city',
      lat: c.coordinates.lat,
      lng: c.coordinates.lng,
      route: `/cities/${c.slug}`,
      regionId: c.regionId,
    }));

    const mMarkers: MapMarkerItem[] = monuments.map((m) => ({
      id: `monument-${m.id}`,
      name: m.name,
      subtitle: `Monument · ${m.city}`,
      category: 'monument',
      lat: m.coordinates.lat,
      lng: m.coordinates.lng,
      route: `/monuments/${m.slug}`,
      regionId: m.regionId,
    }));

    const nMarkers: MapMarkerItem[] = natureSites.map((n) => ({
      id: `nature-${n.id}`,
      name: n.name,
      subtitle: `${n.category} · ${n.regionName}`,
      category: 'nature',
      lat: n.coordinates.lat,
      lng: n.coordinates.lng,
      route: `/nature/${n.slug}`,
      regionId: n.regionId,
    }));

    return [...rMarkers, ...cMarkers, ...mMarkers, ...nMarkers];
  }, [regions, cities, monuments, natureSites]);

  const filteredMarkers = useMemo(() => {
    return allMarkers.filter((m) => {
      if (focusRegionId && m.regionId !== focusRegionId) return false;
      if (category !== 'all' && m.category !== category) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        return m.name.toLowerCase().includes(q) || m.subtitle.toLowerCase().includes(q);
      }
      return true;
    });
  }, [allMarkers, category, searchTerm, focusRegionId]);

  const nearbyMarkers = useMemo(() => {
    if (!selectedMarker) return [];
    return allMarkers
      .filter((m) => m.id !== selectedMarker.id)
      .map((m) => {
        const dLat = m.lat - selectedMarker.lat;
        const dLng = m.lng - selectedMarker.lng;
        return { ...m, dist: Math.hypot(dLat, dLng) };
      })
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 4);
  }, [selectedMarker, allMarkers]);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const initialLat = focusCoords?.lat ?? 30.8;
    const initialLng = focusCoords?.lng ?? -7.5;
    const initialZoom = focusCoords?.zoom ?? 5;

    const map = L.map(mapContainerRef.current, {
      center: [initialLat, initialLng],
      zoom: initialZoom,
      scrollWheelZoom: false,
    });

    const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    L.tileLayer(tileUrl, {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // Re-center if focusCoords changes
  useEffect(() => {
    if (mapRef.current && focusCoords) {
      mapRef.current.setView([focusCoords.lat, focusCoords.lng], focusCoords.zoom ?? 8);
    }
  }, [focusCoords]);

  // Render markers cleanly via circleMarkers (never broken default png icon paths!)
  useEffect(() => {
    const group = layerGroupRef.current;
    const map = mapRef.current;
    if (!group || !map) return;

    group.clearLayers();

    const colorMap: Record<Exclude<MarkerCategory, 'all'>, string> = {
      region: '#FF7900',
      city: '#E5A644',
      monument: '#FFFFFF',
      nature: '#22C55E',
    };

    filteredMarkers.forEach((m) => {
      const fill = colorMap[m.category];
      const radius = m.category === 'region' ? 9 : m.category === 'city' ? 6.5 : 5.5;

      const marker = L.circleMarker([m.lat, m.lng], {
        radius,
        color: '#0B0B0B',
        weight: 2,
        fillColor: fill,
        fillOpacity: 0.92,
      });

      const popupEl = document.createElement('div');
      popupEl.className = 'min-w-[190px] p-1';
      popupEl.innerHTML = `
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#FF7900;font-weight:600;margin-bottom:2px;">${m.category}</div>
        <div style="font-size:14px;font-weight:700;margin-bottom:3px;">${m.name}</div>
        <div style="font-size:12px;opacity:0.8;margin-bottom:8px;">${m.subtitle}</div>
        <button id="popup-btn-${m.id}" style="background:#FF7900;color:#fff;border:none;border-radius:6px;padding:6px 10px;font-size:12px;font-weight:600;cursor:pointer;width:100%;">
          Open Details
        </button>
      `;

      marker.bindPopup(popupEl);
      marker.on('click', () => {
        setSelectedMarker(m);
      });
      marker.on('popupopen', () => {
        const btn = document.getElementById(`popup-btn-${m.id}`);
        if (btn) {
          btn.onclick = () => navigate(m.route);
        }
      });

      marker.addTo(group);
    });
  }, [filteredMarkers, navigate, theme]);

  return (
    <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-[#D9B98C]/15 bg-white dark:bg-[#171412]">
      {!compact && (
        <div className="p-4 border-b border-black/10 dark:border-[#D9B98C]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#FF7900] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search Moroccan cities, regions, monuments..."
              className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-black/5 dark:bg-[#0B0B0B] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#FF7900]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'region', 'city', 'monument', 'nature'] as MarkerCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold capitalize transition-colors whitespace-nowrap cursor-pointer ${
                  category === cat
                    ? 'bg-[#FF7900] text-white'
                    : 'bg-black/5 dark:bg-white/5 text-[#5C544D] dark:text-[#BDBDBD] hover:text-[#171412] dark:hover:text-white'
                }`}
              >
                {cat === 'all' ? `All (${allMarkers.length})` : cat}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4">
        <div className={compact ? 'lg:col-span-4' : 'lg:col-span-3'}>
          <div ref={mapContainerRef} className={`w-full ${heightClass}`} />
        </div>

        {!compact && (
          <div className="p-5 border-t lg:border-t-0 lg:border-s border-black/10 dark:border-[#D9B98C]/15 flex flex-col justify-between gap-4 bg-[#FAF7F2] dark:bg-[#12100E]">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#FF7900] mb-3">
                <Layers className="w-4 h-4" />
                <span>Map Legend & Nearby</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs mb-5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#FF7900] inline-block border border-black" />
                  <span>12 Regions</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#E5A644] inline-block border border-black" />
                  <span>Cities</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-white inline-block border border-black" />
                  <span>Monuments</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#22C55E] inline-block border border-black" />
                  <span>Nature</span>
                </div>
              </div>

              {selectedMarker ? (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF7900]">
                      {selectedMarker.category}
                    </p>
                    <h4 className="text-base font-bold mt-0.5">{selectedMarker.name}</h4>
                    <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] mt-1">{selectedMarker.subtitle}</p>
                    <button
                      onClick={() => navigate(selectedMarker.route)}
                      className="mt-3 w-full py-2 rounded-lg bg-[#FF7900] text-white text-xs font-semibold hover:bg-[#e56d00] transition-colors cursor-pointer"
                    >
                      Open Page
                    </button>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#5C544D] dark:text-[#D9B98C] mb-2">
                      Nearby Attractions
                    </p>
                    <div className="space-y-2">
                      {nearbyMarkers.map((near) => (
                        <button
                          key={near.id}
                          onClick={() => {
                            setSelectedMarker(near);
                            mapRef.current?.flyTo([near.lat, near.lng], 9, { duration: 0.6 });
                          }}
                          className="w-full text-start p-2.5 rounded-lg bg-white dark:bg-[#171412] hover:border-[#FF7900] border border-black/10 dark:border-white/10 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold truncate">{near.name}</p>
                            <p className="text-[11px] text-[#5C544D] dark:text-[#BDBDBD] truncate">{near.subtitle}</p>
                          </div>
                          <MapPin className="w-3.5 h-3.5 text-[#FF7900] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl border border-dashed border-black/15 dark:border-white/15 text-center">
                  <Compass className="w-6 h-6 text-[#FF7900] mx-auto mb-2" />
                  <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">
                    Click any marker across Morocco to inspect details, jump to its dedicated page, and discover nearby attractions.
                  </p>
                </div>
              )}
            </div>

            <p className="text-[11px] text-[#5C544D] dark:text-[#BDBDBD] tabular-nums">
              Showing {filteredMarkers.length} Moroccan locations
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
