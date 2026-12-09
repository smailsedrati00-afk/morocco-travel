export type Language = 'en' | 'fr' | 'ar';
export type ThemeMode = 'dark' | 'light';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface MoroccanRegion {
  id: string;
  slug: string;
  name: string;
  nameFr: string;
  nameAr: string;
  capital: string;
  tagline: string;
  description: string;
  geography: string;
  bestSeason: string;
  image: string;
  gallery: string[];
  coordinates: Coordinates;
  cities: string[];
  highlights: string[];
  monuments: string[];
  naturalAttractions: string[];
  beaches: string[];
  mountains: string[];
  localCulture: string;
  traditionalFood: string[];
  recommendedActivities: string[];
}

export interface MoroccanCity {
  id: string;
  slug: string;
  name: string;
  nameFr: string;
  nameAr: string;
  regionId: string;
  regionName: string;
  category: 'Imperial City' | 'Coastal Gem' | 'Mountain Town' | 'Desert Gateway' | 'Cultural Hub' | 'Atlantic Port';
  tagline: string;
  description: string;
  history: string;
  bestTimeToVisit: string;
  image: string;
  gallery: string[];
  coordinates: Coordinates;
  highlights: string[];
  mustSee: string[];
}

export interface Monument {
  id: string;
  slug: string;
  name: string;
  nameFr: string;
  nameAr: string;
  city: string;
  regionId: string;
  regionName: string;
  era: string;
  unesco: boolean;
  category: 'Mosque' | 'Palace' | 'Kasbah' | 'Medina' | 'Archaeological' | 'Garden' | 'Natural Wonder';
  description: string;
  historicalBackground: string;
  interestingFacts: string[];
  visitorInfo: {
    openingHours: string;
    dressCode: string;
    recommendedDuration: string;
    accessNotes: string;
  };
  nearbyAttractions: string[];
  image: string;
  gallery: string[];
  coordinates: Coordinates;
}

export type NatureCategory =
  | 'Deserts'
  | 'Mountains'
  | 'Waterfalls'
  | 'Valleys'
  | 'Beaches'
  | 'National Parks';

export interface NatureSite {
  id: string;
  slug: string;
  name: string;
  nameFr: string;
  nameAr: string;
  category: NatureCategory;
  regionId: string;
  regionName: string;
  elevationOrCoast: string;
  bestSeason: string;
  description: string;
  ecologyAndLandscape: string;
  activities: string[];
  image: string;
  gallery: string[];
  coordinates: Coordinates;
}

export interface ExperienceItem {
  id: string;
  slug: string;
  title: string;
  titleFr: string;
  titleAr: string;
  category: string;
  location: string;
  regionId: string;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'All Levels';
  season: string;
  description: string;
  highlights: string[];
  image: string;
  coordinates: Coordinates;
}

export interface GastronomyItem {
  id: string;
  name: string;
  nameFr: string;
  nameAr: string;
  category: 'Main Dish' | 'Soup & Street Food' | 'Tea & Beverages' | 'Pastry & Bread' | 'Coastal Specialty';
  origin: string;
  recommendedRegions: string[];
  description: string;
  keyIngredients: string[];
  image: string;
}

export type HotelCategory =
  | 'Luxury Hotels'
  | 'Traditional Riads'
  | 'Desert Camps'
  | 'Beach Resorts'
  | 'Boutique Hotels'
  | 'Mountain Lodges'
  | 'Guest Houses'
  | 'Budget Hotels';

export interface HotelItem {
  id: string;
  name: string;
  city: string;
  regionId: string;
  regionName: string;
  category: HotelCategory;
  budgetTier: 'Ultra-Luxury' | 'Luxury' | 'Mid-Range' | 'Value';
  description: string;
  facilities: string[];
  architecturalStyle: string;
  image: string;
  coordinates: Coordinates;
}

export interface TravelPackage {
  id: string;
  slug: string;
  title: string;
  titleFr: string;
  titleAr: string;
  durationDays: number;
  regionFocus: string;
  regionId: string;
  budgetTier: 'Luxury' | 'Signature' | 'Explorer';
  season: string;
  citiesCovered: string[];
  summary: string;
  itinerary: { day: number; title: string; details: string }[];
  included: string[];
  image: string;
}

export type BlogCategory =
  | 'Travel Guides'
  | 'Moroccan Culture'
  | 'Food'
  | 'Adventure'
  | 'Hidden Gems'
  | 'Travel Tips'
  | 'Photography'
  | 'Historical Places';

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  author: string;
  publishedAt: string;
  readingTime: string;
  excerpt: string;
  content: string[];
  relatedIds: string[];
  image: string;
  tags: string[];
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: 'traveler' | 'admin';
  joinedAt: string;
  preferredLanguage: Language;
}

export interface BookingRequest {
  id: string;
  type: 'package' | 'experience' | 'hotel';
  itemId: string;
  itemTitle: string;
  fullName: string;
  email: string;
  travelDate: string;
  travelers: number;
  notes: string;
  status: 'Demo Request Submitted' | 'Reviewed' | 'Archived';
  createdAt: string;
}
