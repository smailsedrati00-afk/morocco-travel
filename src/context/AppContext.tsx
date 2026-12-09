import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  BlogArticle,
  BookingRequest,
  DemoUser,
  ExperienceItem,
  GastronomyItem,
  HotelItem,
  Language,
  Monument,
  MoroccanCity,
  MoroccanRegion,
  NatureSite,
  ThemeMode,
  TravelPackage,
} from '../types';
import { TRANSLATIONS, TranslationSchema } from '../data/translations';

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface BookingModalPayload {
  type: 'package' | 'experience' | 'hotel';
  itemId: string;
  itemTitle: string;
}

interface ApiContentResponse {
  collections: {
    regions: MoroccanRegion[];
    cities: MoroccanCity[];
    monuments: Monument[];
    natureSites: NatureSite[];
    experiences: ExperienceItem[];
    gastronomy: GastronomyItem[];
    hotels: HotelItem[];
    packages: TravelPackage[];
    blogArticles: BlogArticle[];
  };
  siteImages: Record<string, string>;
}

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationSchema;

  // Dynamic CRUD stores
  regions: MoroccanRegion[];
  setRegions: React.Dispatch<React.SetStateAction<MoroccanRegion[]>>;
  cities: MoroccanCity[];
  setCities: React.Dispatch<React.SetStateAction<MoroccanCity[]>>;
  monuments: Monument[];
  setMonuments: React.Dispatch<React.SetStateAction<Monument[]>>;
  natureSites: NatureSite[];
  setNatureSites: React.Dispatch<React.SetStateAction<NatureSite[]>>;
  experiences: ExperienceItem[];
  setExperiences: React.Dispatch<React.SetStateAction<ExperienceItem[]>>;
  gastronomy: GastronomyItem[];
  setGastronomy: React.Dispatch<React.SetStateAction<GastronomyItem[]>>;
  hotels: HotelItem[];
  setHotels: React.Dispatch<React.SetStateAction<HotelItem[]>>;
  packages: TravelPackage[];
  setPackages: React.Dispatch<React.SetStateAction<TravelPackage[]>>;
  blogArticles: BlogArticle[];
  setBlogArticles: React.Dispatch<React.SetStateAction<BlogArticle[]>>;
  siteImages: Record<string, string>;
  contentError: string | null;

  // Favorites & Saved Trips
  favorites: string[];
  toggleFavorite: (key: string) => void;
  isFavorite: (key: string) => boolean;

  // Demo Auth
  currentUser: DemoUser | null;
  demoUsers: DemoUser[];
  loginDemo: (email: string, name?: string, role?: 'traveler' | 'admin') => void;
  registerDemo: (name: string, email: string) => void;
  logoutDemo: () => void;

  // Demo Bookings & Contact
  bookings: BookingRequest[];
  submitBookingRequest: (req: Omit<BookingRequest, 'id' | 'status' | 'createdAt'>) => BookingRequest;
  updateBookingStatus: (id: string, status: BookingRequest['status']) => void;
  deleteBookingRequest: (id: string) => void;
  contactMessages: ContactSubmission[];
  submitContactMessage: (msg: Omit<ContactSubmission, 'id' | 'createdAt'>) => void;
  newsletterEmails: string[];
  subscribeNewsletter: (email: string) => boolean;

  // Global UI Modals
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  bookingTarget: BookingModalPayload | null;
  openBookingModal: (payload: BookingModalPayload) => void;
  closeBookingModal: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const DEFAULT_DEMO_USERS: DemoUser[] = [
  {
    id: 'usr-admin',
    name: 'Amine El Fassi (Demo Admin)',
    email: 'admin@moroccotravel.demo',
    role: 'admin',
    joinedAt: '2026-01-15',
    preferredLanguage: 'en',
  },
  {
    id: 'usr-traveler',
    name: 'Salma Bennani (Demo Traveler)',
    email: 'traveler@moroccotravel.demo',
    role: 'traveler',
    joinedAt: '2026-04-10',
    preferredLanguage: 'fr',
  },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => loadStorage<ThemeMode>('mt_theme', 'dark'));
  const [language, setLanguageState] = useState<Language>(() => loadStorage<Language>('mt_lang', 'en'));

  const [regions, setRegions] = useState<MoroccanRegion[]>([]);
  const [cities, setCities] = useState<MoroccanCity[]>([]);
  const [monuments, setMonuments] = useState<Monument[]>([]);
  const [natureSites, setNatureSites] = useState<NatureSite[]>([]);
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);
  const [gastronomy, setGastronomy] = useState<GastronomyItem[]>([]);
  const [hotels, setHotels] = useState<HotelItem[]>([]);
  const [packages, setPackages] = useState<TravelPackage[]>([]);
  const [blogArticles, setBlogArticles] = useState<BlogArticle[]>([]);
  const [siteImages, setSiteImages] = useState<Record<string, string>>({});
  const [contentError, setContentError] = useState<string | null>(null);
  const [contentLoaded, setContentLoaded] = useState(false);
  const hasSyncedInitialContent = useRef(false);

  const [favorites, setFavorites] = useState<string[]>(() =>
    loadStorage<string[]>('mt_favorites', ['city:marrakech', 'city:chefchaouen', 'monument:ait-ben-haddou'])
  );
  const [demoUsers, setDemoUsers] = useState<DemoUser[]>(() => loadStorage('mt_users', DEFAULT_DEMO_USERS));
  const [currentUser, setCurrentUser] = useState<DemoUser | null>(() => loadStorage<DemoUser | null>('mt_current_user', null));
  const [bookings, setBookings] = useState<BookingRequest[]>(() => loadStorage('mt_bookings', []));
  const [contactMessages, setContactMessages] = useState<ContactSubmission[]>(() => loadStorage('mt_contacts', []));
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>(() => loadStorage('mt_newsletter', []));

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [bookingTarget, setBookingTarget] = useState<BookingModalPayload | null>(null);

  useEffect(() => {
    let active = true;

    const loadContent = async () => {
      try {
        const response = await fetch('/api/content');
        if (!response.ok) {
          throw new Error(`Content API returned HTTP ${response.status}`);
        }

        const content = (await response.json()) as ApiContentResponse;
        if (!active) return;

        setRegions(content.collections.regions);
        setCities(content.collections.cities);
        setMonuments(content.collections.monuments);
        setNatureSites(content.collections.natureSites);
        setExperiences(content.collections.experiences);
        setGastronomy(content.collections.gastronomy);
        setHotels(content.collections.hotels);
        setPackages(content.collections.packages);
        setBlogArticles(content.collections.blogArticles);
        setSiteImages(content.siteImages);
        setContentError(null);
        setContentLoaded(true);
      } catch (error) {
        if (!active) return;
        console.error('Failed to load Morocco Travel content from the API.', error);
        setContentError('Could not load site content. Start Laravel and check the MySQL connection.');
      }
    };

    void loadContent();
    return () => {
      active = false;
    };
  }, []);

  // Sync theme to document root
  useEffect(() => {
    localStorage.setItem('mt_theme', JSON.stringify(theme));
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Sync language & RTL direction to document root
  useEffect(() => {
    localStorage.setItem('mt_lang', JSON.stringify(language));
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    if (!contentLoaded) return;
    if (!hasSyncedInitialContent.current) {
      hasSyncedInitialContent.current = true;
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      try {
        const response = await fetch('/api/content', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            collections: {
              regions,
              cities,
              monuments,
              natureSites,
              experiences,
              gastronomy,
              hotels,
              packages,
              blogArticles,
            },
            siteImages,
          }),
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Content API returned HTTP ${response.status}`);
        }
        setContentError(null);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error('Failed to save Morocco Travel content to the API.', error);
        setContentError('Could not save content changes to the database.');
      }
    }, 250);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [
    contentLoaded,
    regions,
    cities,
    monuments,
    natureSites,
    experiences,
    gastronomy,
    hotels,
    packages,
    blogArticles,
    siteImages,
  ]);

  useEffect(() => localStorage.setItem('mt_favorites', JSON.stringify(favorites)), [favorites]);
  useEffect(() => localStorage.setItem('mt_users', JSON.stringify(demoUsers)), [demoUsers]);
  useEffect(() => localStorage.setItem('mt_current_user', JSON.stringify(currentUser)), [currentUser]);
  useEffect(() => localStorage.setItem('mt_bookings', JSON.stringify(bookings)), [bookings]);
  useEffect(() => localStorage.setItem('mt_contacts', JSON.stringify(contactMessages)), [contactMessages]);
  useEffect(() => localStorage.setItem('mt_newsletter', JSON.stringify(newsletterEmails)), [newsletterEmails]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const setLanguage = (lang: Language) => setLanguageState(lang);

  const toggleFavorite = (key: string) => {
    setFavorites((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const isFavorite = (key: string) => favorites.includes(key);

  const loginDemo = (email: string, name?: string, role?: 'traveler' | 'admin') => {
    const existing = demoUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setCurrentUser(existing);
      return;
    }
    const created: DemoUser = {
      id: `usr-${Date.now()}`,
      name: name || email.split('@')[0],
      email,
      role: role || 'traveler',
      joinedAt: new Date().toISOString().slice(0, 10),
      preferredLanguage: language,
    };
    setDemoUsers((prev) => [created, ...prev]);
    setCurrentUser(created);
  };

  const registerDemo = (name: string, email: string) => {
    loginDemo(email, name, 'traveler');
  };

  const logoutDemo = () => setCurrentUser(null);

  const submitBookingRequest = (req: Omit<BookingRequest, 'id' | 'status' | 'createdAt'>): BookingRequest => {
    const created: BookingRequest = {
      ...req,
      id: `REQ-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      status: 'Demo Request Submitted',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [created, ...prev]);
    return created;
  };

  const updateBookingStatus = (id: string, status: BookingRequest['status']) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const deleteBookingRequest = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const submitContactMessage = (msg: Omit<ContactSubmission, 'id' | 'createdAt'>) => {
    const item: ContactSubmission = {
      ...msg,
      id: `MSG-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setContactMessages((prev) => [item, ...prev]);
  };

  const subscribeNewsletter = (email: string): boolean => {
    const normalized = email.trim().toLowerCase();
    if (!normalized || !normalized.includes('@')) return false;
    setNewsletterEmails((prev) => (prev.includes(normalized) ? prev : [...prev, normalized]));
    return true;
  };

  const openBookingModal = (payload: BookingModalPayload) => setBookingTarget(payload);
  const closeBookingModal = () => setBookingTarget(null);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        regions,
        setRegions,
        cities,
        setCities,
        monuments,
        setMonuments,
        natureSites,
        setNatureSites,
        experiences,
        setExperiences,
        gastronomy,
        setGastronomy,
        hotels,
        setHotels,
        packages,
        setPackages,
        blogArticles,
        setBlogArticles,
        siteImages,
        contentError,
        favorites,
        toggleFavorite,
        isFavorite,
        currentUser,
        demoUsers,
        loginDemo,
        registerDemo,
        logoutDemo,
        bookings,
        submitBookingRequest,
        updateBookingStatus,
        deleteBookingRequest,
        contactMessages,
        submitContactMessage,
        newsletterEmails,
        subscribeNewsletter,
        isSearchOpen,
        setIsSearchOpen,
        bookingTarget,
        openBookingModal,
        closeBookingModal,
      }}
    >
      {contentError && (
        <div className="fixed top-3 inset-x-3 z-[100] mx-auto max-w-2xl rounded-xl bg-red-700 px-4 py-3 text-sm text-white shadow-lg" role="alert">
          {contentError}
        </div>
      )}
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
