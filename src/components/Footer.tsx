import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Check, MapPin, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { t, subscribeNewsletter } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subscribeNewsletter(email)) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-[#F2ECE3] dark:bg-[#0B0B0B] text-[#171412] dark:text-white relative overflow-hidden">
      <div className="absolute inset-0 moroccan-zellij-bg opacity-40 pointer-events-none" />
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-black/10 dark:border-white/10">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#FF7900] flex items-center justify-center text-white">
                <Compass className="w-5 h-5" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                MOROCCO <span className="text-[#FF7900]">TRAVEL</span>
              </span>
            </Link>
            <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD] max-w-md leading-relaxed">
              {t.footer.tagline} Exploring Morocco’s 12 regions, imperial medinas, Sahara sand seas, Atlas peaks, and Atlantic coastlines.
            </p>

            <div className="pt-2">
              <h4 className="text-sm font-semibold mb-1">{t.footer.newsletterTitle}</h4>
              <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] mb-3">{t.footer.newsletterSub}</p>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-[#FF7900] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.footer.emailPlaceholder}
                    className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.common.subscribe}
                </button>
              </form>
              {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
              {subscribed && (
                <p className="text-xs text-emerald-500 mt-2 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>{t.footer.subscribedMsg}</span>
                </p>
              )}
            </div>
          </div>

          {/* Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h4 className="font-semibold mb-4 text-[#E5A644]">{t.footer.exploreHeading}</h4>
              <ul className="space-y-2.5 text-[#5C544D] dark:text-[#BDBDBD]">
                <li><Link to="/regions" className="hover:text-[#FF7900] transition-colors">12 Regions</Link></li>
                <li><Link to="/cities" className="hover:text-[#FF7900] transition-colors">Moroccan Cities</Link></li>
                <li><Link to="/monuments" className="hover:text-[#FF7900] transition-colors">Moroccan Wonders</Link></li>
                <li><Link to="/nature" className="hover:text-[#FF7900] transition-colors">Nature & Sahara</Link></li>
                <li><Link to="/gastronomy" className="hover:text-[#FF7900] transition-colors">Taste of Morocco</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[#E5A644]">{t.footer.planHeading}</h4>
              <ul className="space-y-2.5 text-[#5C544D] dark:text-[#BDBDBD]">
                <li><Link to="/experiences" className="hover:text-[#FF7900] transition-colors">Experiences</Link></li>
                <li><Link to="/hotels" className="hover:text-[#FF7900] transition-colors">Riads & Hotels</Link></li>
                <li><Link to="/packages" className="hover:text-[#FF7900] transition-colors">Travel Packages</Link></li>
                <li><Link to="/map" className="hover:text-[#FF7900] transition-colors">Interactive Map</Link></li>
                <li><Link to="/blog" className="hover:text-[#FF7900] transition-colors">Travel Blog</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[#E5A644]">{t.footer.companyHeading}</h4>
              <ul className="space-y-2.5 text-[#5C544D] dark:text-[#BDBDBD]">
                <li><Link to="/about" className="hover:text-[#FF7900] transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-[#FF7900] transition-colors">Contact</Link></li>
                <li><Link to="/saved" className="hover:text-[#FF7900] transition-colors">Saved Trips & Requests</Link></li>
                <li><Link to="/admin" className="hover:text-[#FF7900] transition-colors">Admin Dashboard</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C544D] dark:text-[#BDBDBD]">
          <p>{t.footer.rights}</p>
          <a href="/image-credits.html" className="hover:text-[#FF7900] transition-colors">Photo credits</a>
          <p className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#FF7900]" />
            <span>Kingdom of Morocco · Tanger to Dakhla</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
