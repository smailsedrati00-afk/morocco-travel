import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Calendar, Trash2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AuthAccountPage: React.FC = () => {
  const {
    favorites,
    toggleFavorite,
    regions,
    cities,
    monuments,
    natureSites,
    packages,
    bookings,
    deleteBookingRequest,
    t,
  } = useApp();

  const resolvedFavorites = favorites
    .map((key) => {
      const [kind, id] = key.split(':');
      if (kind === 'region') {
        const r = regions.find((x) => x.id === id);
        return r ? { key, kind: 'Region', title: r.name, route: `/regions/${r.slug}` } : null;
      }
      if (kind === 'city') {
        const c = cities.find((x) => x.id === id);
        return c ? { key, kind: 'City', title: c.name, route: `/cities/${c.slug}` } : null;
      }
      if (kind === 'monument') {
        const m = monuments.find((x) => x.id === id);
        return m ? { key, kind: 'Monument', title: m.name, route: `/monuments/${m.slug}` } : null;
      }
      if (kind === 'nature') {
        const n = natureSites.find((x) => x.id === id);
        return n ? { key, kind: 'Nature', title: n.name, route: `/nature/${n.slug}` } : null;
      }
      if (kind === 'package') {
        const p = packages.find((x) => x.id === id);
        return p ? { key, kind: 'Package', title: p.title, route: '/packages' } : null;
      }
      return null;
    })
    .filter(Boolean) as { key: string; kind: string; title: string; route: string }[];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div>
        <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-1">
          Local Trip Planner · No Sign-In Required
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold font-serif-display">
          Saved Destinations & Trip Requests
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-serif-display flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#FF7900]" />
              <span>Saved Destinations & Trips ({resolvedFavorites.length})</span>
            </h2>
          </div>

          {resolvedFavorites.length === 0 ? (
            <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] py-6">
              You haven’t saved any destinations yet. Tap the heart icon on any city, region, monument, or package.
            </p>
          ) : (
            <div className="space-y-2.5">
              {resolvedFavorites.map((item) => (
                <div
                  key={item.key}
                  className="p-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/10 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-[11px] font-semibold text-[#FF7900] uppercase">{item.kind}</p>
                    <Link to={item.route} className="text-sm font-bold hover:underline">
                      {item.title}
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={item.route}
                      className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#FF7900]"
                      aria-label="Open"
                    >
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(item.key)}
                      aria-label="Remove Favorite"
                      className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-serif-display flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#FF7900]" />
              <span>Demo Booking Requests ({bookings.length})</span>
            </h2>
          </div>

          <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">{t.common.demoNotice}</p>

          {bookings.length === 0 ? (
            <div className="py-6 space-y-3">
              <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD]">No demo trip requests submitted yet.</p>
              <Link
                to="/packages"
                className="inline-block px-4 py-2 rounded-xl bg-[#FF7900] text-white text-xs font-semibold"
              >
                Explore Travel Packages
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/10 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold text-[#FF7900] uppercase">
                      {b.id} · {b.type} · {b.status}
                    </p>
                    <h3 className="text-sm font-bold">{b.itemTitle}</h3>
                    <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] tabular-nums">
                      Date: {b.travelDate} · Travelers: {b.travelers} · {b.fullName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteBookingRequest(b.id)}
                    aria-label="Delete Request"
                    className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
