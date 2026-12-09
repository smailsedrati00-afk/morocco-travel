import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Search,
  Sun,
  Moon,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Language } from '../types';

export const Navbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    language,
    setLanguage,
    t,
    setIsSearchOpen,
  } = useApp();
  const [moreOpen, setMoreOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryLinks = [
    { to: '/', label: t.nav.home },
    { to: '/regions', label: t.nav.destinations },
    { to: '/cities', label: t.nav.cities },
    { to: '/experiences', label: t.nav.experiences },
    { to: '/monuments', label: t.nav.monuments },
    { to: '/nature', label: t.nav.nature },
  ];

  const secondaryLinks = [
    { to: '/hotels', label: t.nav.hotels },
    { to: '/gastronomy', label: t.nav.gastronomy },
    { to: '/packages', label: t.nav.packages },
    { to: '/map', label: t.nav.map },
    { to: '/blog', label: t.nav.blog },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
    { code: 'ar', label: 'العربية' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 dark:border-white/10 bg-[#FAF7F2]/90 dark:bg-[#0B0B0B]/90 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          aria-label="MOROCCO TRAVEL Home"
        >
          <span className="w-8 h-8 rounded-lg bg-[#FF7900] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6" />
            </svg>
          </span>
          <span className="text-base sm:text-lg font-bold tracking-tight text-[#171412] dark:text-white">
            MOROCCO <span className="text-[#FF7900]">TRAVEL</span>
          </span>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav className="hidden xl:flex items-center gap-5 text-[13px] font-medium">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#FF7900] text-[#FF7900] font-semibold'
                    : 'border-transparent text-[#5C544D] dark:text-[#BDBDBD] hover:text-[#171412] dark:hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          {/* More Dropdown for Hotels, Blog, Gastronomy, Packages, Map, About, Contact, Admin */}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              className="flex items-center gap-1 py-1.5 text-[#5C544D] dark:text-[#BDBDBD] hover:text-[#171412] dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.nav.more}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {moreOpen && (
              <div className="absolute top-full start-0 pt-2 w-56 z-50">
                <div className="rounded-xl bg-white dark:bg-[#171412] border border-black/10 dark:border-[#D9B98C]/15 shadow-2xl p-2 space-y-0.5">
                  {secondaryLinks.map((sub) => (
                    <NavLink
                      key={sub.to}
                      to={sub.to}
                      onClick={() => setMoreOpen(false)}
                      className={({ isActive }) =>
                        `block px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          isActive
                            ? 'bg-[#FF7900]/15 text-[#FF7900]'
                            : 'text-[#5C544D] dark:text-[#BDBDBD] hover:bg-black/5 dark:hover:bg-white/5 hover:text-[#171412] dark:hover:text-white'
                        }`
                      }
                    >
                      {sub.label}
                    </NavLink>
                  ))}
                  <div className="my-1 border-t border-black/10 dark:border-white/10" />
                  <NavLink
                    to="/admin"
                    onClick={() => setMoreOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-[#E5A644] hover:bg-[#E5A644]/10 transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{t.nav.admin}</span>
                  </NavLink>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label={t.common.search}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5C544D] dark:text-[#BDBDBD] hover:text-[#FF7900] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Language Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-label="Language Selector"
              className="h-9 px-2.5 rounded-full flex items-center gap-1.5 text-xs font-semibold text-[#5C544D] dark:text-[#BDBDBD] hover:text-[#FF7900] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="uppercase">{language}</span>
            </button>
            {langOpen && (
              <div className="absolute top-full end-0 mt-2 w-28 rounded-xl bg-white dark:bg-[#171412] border border-black/10 dark:border-[#D9B98C]/15 shadow-xl p-1.5 z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setLanguage(lang.code);
                      setLangOpen(false);
                    }}
                    className={`w-full text-start px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      language === lang.code
                        ? 'bg-[#FF7900] text-white'
                        : 'text-[#5C544D] dark:text-[#BDBDBD] hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark / Light Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Dark or Light Mode"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5C544D] dark:text-[#BDBDBD] hover:text-[#FF7900] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Primary CTA */}
          <Link
            to="/packages"
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.nav.planTrip}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="xl:hidden w-10 h-10 rounded-lg flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-black/10 dark:border-white/10 bg-[#FAF7F2] dark:bg-[#0B0B0B] px-4 py-5 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            {[...primaryLinks, ...secondaryLinks].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FF7900] text-white'
                      : 'bg-black/5 dark:bg-[#171412] text-[#171412] dark:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="pt-3 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-2">
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 px-4 rounded-xl border border-[#E5A644]/40 text-[#E5A644] text-sm font-medium"
            >
              {t.nav.admin}
            </Link>
            <Link
              to="/packages"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-3 rounded-full bg-[#FF7900] text-white text-sm font-semibold"
            >
              {t.nav.planTrip}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
