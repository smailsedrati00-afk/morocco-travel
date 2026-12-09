import { Language } from '../types';

export interface TranslationSchema {
  brand: string;
  slogan: string;
  nav: {
    home: string;
    destinations: string;
    cities: string;
    experiences: string;
    monuments: string;
    nature: string;
    hotels: string;
    blog: string;
    packages: string;
    gastronomy: string;
    map: string;
    about: string;
    contact: string;
    more: string;
    planTrip: string;
    searchPlaceholder: string;
    account: string;
    admin: string;
  };
  hero: {
    kicker: string;
    titleLine1: string;
    titleAccent: string;
    titleLine2: string;
    subtitle: string;
    exploreBtn: string;
    watchVideoBtn: string;
    scriptBadge: string;
    searchInputPlaceholder: string;
    allRegions: string;
    anyDate: string;
    travelersLabel: string;
    searchBtn: string;
  };
  home: {
    topDestinationsTitle: string;
    topDestinationsAccent: string;
    topDestinationsSub: string;
    viewAllDestinations: string;
    trustedTitle: string;
    trustedSub: string;
    supportTitle: string;
    supportSub: string;
    curatedTitle: string;
    curatedSub: string;
    experiencesTitle: string;
    experiencesAccent: string;
    experiencesSub: string;
    exploreExperiences: string;
    wondersTitle: string;
    wondersSub: string;
    viewAllWonders: string;
    regionsTitle: string;
    regionsSub: string;
    natureTitle: string;
    natureSub: string;
    gastronomyTitle: string;
    gastronomySub: string;
    packagesTitle: string;
    packagesSub: string;
    mapTitle: string;
    mapSub: string;
    openFullMap: string;
  };
  common: {
    viewDetails: string;
    saveFavorite: string;
    saved: string;
    requestBooking: string;
    bestSeason: string;
    region: string;
    city: string;
    category: string;
    all: string;
    search: string;
    resetFilters: string;
    noResults: string;
    backToList: string;
    demoNotice: string;
    submit: string;
    close: string;
    subscribe: string;
  };
  footer: {
    tagline: string;
    newsletterTitle: string;
    newsletterSub: string;
    emailPlaceholder: string;
    subscribedMsg: string;
    exploreHeading: string;
    planHeading: string;
    companyHeading: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    brand: 'MOROCCO TRAVEL',
    slogan: 'Discover Morocco. Experience the Extraordinary.',
    nav: {
      home: 'Home',
      destinations: 'Destinations',
      cities: 'Cities',
      experiences: 'Experiences',
      monuments: 'Monuments',
      nature: 'Nature',
      hotels: 'Hotels',
      blog: 'Travel Blog',
      packages: 'Packages',
      gastronomy: 'Taste of Morocco',
      map: 'Interactive Map',
      about: 'About',
      contact: 'Contact',
      more: 'Explore',
      planTrip: 'Plan Your Trip',
      searchPlaceholder: 'Search cities, regions, monuments, experiences...',
      account: 'My Account',
      admin: 'Admin',
    },
    hero: {
      kicker: 'Explore · Discover · Experience',
      titleLine1: 'Discover the',
      titleAccent: 'Beauty',
      titleLine2: 'of Morocco',
      subtitle:
        'From golden Sahara dunes to the blue streets of Chefchaouen, discover the magic, culture, and beauty of Morocco.',
      exploreBtn: 'Explore Destinations',
      watchVideoBtn: 'Watch Video',
      scriptBadge: 'Morocco Awaits...',
      searchInputPlaceholder: 'Search a city or destination...',
      allRegions: 'All 12 Regions',
      anyDate: 'Travel Date',
      travelersLabel: 'Travelers',
      searchBtn: 'Search',
    },
    home: {
      topDestinationsTitle: 'Top',
      topDestinationsAccent: 'Destinations',
      topDestinationsSub: 'Explore iconic destinations across Morocco’s 12 regions.',
      viewAllDestinations: 'View All Destinations',
      trustedTitle: 'All 12 Regions',
      trustedSub: 'Comprehensive Directory',
      supportTitle: 'Interactive Map',
      supportSub: 'Explore Every Corner',
      curatedTitle: 'Curated Heritage',
      curatedSub: 'Authentic Experiences',
      experiencesTitle: 'Unforgettable',
      experiencesAccent: 'Experiences',
      experiencesSub: 'Live extraordinary moments from the High Atlas to the Sahara.',
      exploreExperiences: 'Explore Experiences',
      wondersTitle: 'Moroccan Wonders',
      wondersSub: 'Timeless imperial mosques, Roman ruins, earthen ksars, and botanical gardens.',
      viewAllWonders: 'Explore All 23 Monuments',
      regionsTitle: '12 Regions of Morocco',
      regionsSub: 'Click any region to discover its cities, beaches, mountains, monuments, and cuisine.',
      natureTitle: 'Deserts, Mountains & Coasts',
      natureSub: 'Sahara ergs, 4,167 m alpine ridges, turquoise waterfalls, and surf lagoons.',
      gastronomyTitle: 'Taste of Morocco',
      gastronomySub: 'Slow-cooked tagines, Fassi pastilla, Friday couscous, and mint tea traditions.',
      packagesTitle: 'Curated Travel Packages',
      packagesSub: 'Browse multi-day itineraries and submit a demo trip planning request.',
      mapTitle: 'Interactive Morocco Atlas',
      mapSub: 'Filter cities, monuments, regions, and natural wonders on the live OpenStreetMap explorer.',
      openFullMap: 'Open Full Map Explorer',
    },
    common: {
      viewDetails: 'View Details',
      saveFavorite: 'Save',
      saved: 'Saved',
      requestBooking: 'Request Booking',
      bestSeason: 'Best Season',
      region: 'Region',
      city: 'City',
      category: 'Category',
      all: 'All',
      search: 'Search',
      resetFilters: 'Reset Filters',
      noResults: 'No matching Moroccan destinations found. Try adjusting your search filters.',
      backToList: 'Back',
      demoNotice: 'Demo Mode: Requests are saved locally in your browser. No live reservation or payment is processed.',
      submit: 'Submit',
      close: 'Close',
      subscribe: 'Subscribe',
    },
    footer: {
      tagline: 'Discover Morocco. Experience the Extraordinary.',
      newsletterTitle: 'Morocco Dispatch',
      newsletterSub: 'Seasonal guides, hidden oasis routes, and cultural highlights.',
      emailPlaceholder: 'Enter your email address',
      subscribedMsg: 'Subscribed to Morocco Travel seasonal dispatches.',
      exploreHeading: 'Discover Morocco',
      planHeading: 'Trip Planning',
      companyHeading: 'Platform',
      rights: 'MOROCCO TRAVEL · All 12 Moroccan Regions Showcase',
    },
  },
  fr: {
    brand: 'MOROCCO TRAVEL',
    slogan: 'Découvrez le Maroc. Vivez l’Extraordinaire.',
    nav: {
      home: 'Accueil',
      destinations: 'Destinations',
      cities: 'Villes',
      experiences: 'Expériences',
      monuments: 'Monuments',
      nature: 'Nature',
      hotels: 'Hôtels',
      blog: 'Blog Voyage',
      packages: 'Circuits',
      gastronomy: 'Gastronomie',
      map: 'Carte Interactive',
      about: 'À Propos',
      contact: 'Contact',
      more: 'Explorer',
      planTrip: 'Planifier',
      searchPlaceholder: 'Rechercher une ville, région, monument, expérience...',
      account: 'Mon Compte',
      admin: 'Admin',
    },
    hero: {
      kicker: 'Explorer · Découvrir · Vivre',
      titleLine1: 'Découvrez la',
      titleAccent: 'Beauté',
      titleLine2: 'du Maroc',
      subtitle:
        'Des dunes dorées du Sahara aux ruelles bleues de Chefchaouen, découvrez la magie, la culture et la beauté du Maroc.',
      exploreBtn: 'Explorer les Destinations',
      watchVideoBtn: 'Voir la Vidéo',
      scriptBadge: 'Le Maroc vous attend...',
      searchInputPlaceholder: 'Rechercher une ville ou destination...',
      allRegions: 'Les 12 Régions',
      anyDate: 'Date de voyage',
      travelersLabel: 'Voyageurs',
      searchBtn: 'Rechercher',
    },
    home: {
      topDestinationsTitle: 'Top',
      topDestinationsAccent: 'Destinations',
      topDestinationsSub: 'Explorez les joyaux des 12 régions du Maroc.',
      viewAllDestinations: 'Toutes les Destinations',
      trustedTitle: '12 Régions',
      trustedSub: 'Répertoire Complet',
      supportTitle: 'Carte Interactive',
      supportSub: 'Explorer Chaque Lieu',
      curatedTitle: 'Patrimoine Vivant',
      curatedSub: 'Expériences Authentiques',
      experiencesTitle: 'Expériences',
      experiencesAccent: 'Inoubliables',
      experiencesSub: 'Vivez des moments d’exception du Haut Atlas au Sahara.',
      exploreExperiences: 'Explorer les Expériences',
      wondersTitle: 'Merveilles du Maroc',
      wondersSub: 'Mosquées impériales, ruines romaines, ksours de terre et jardins historiques.',
      viewAllWonders: 'Voir les 23 Monuments',
      regionsTitle: 'Les 12 Régions du Maroc',
      regionsSub: 'Cliquez sur une région pour découvrir ses villes, plages, montagnes et gastronomie.',
      natureTitle: 'Déserts, Montagnes & Côtes',
      natureSub: 'Dunes du Sahara, sommets de 4 167 m, cascades turquoise et lagunes.',
      gastronomyTitle: 'Saveurs du Maroc',
      gastronomySub: 'Tajines mijotés, pastilla fassi, couscous royal et thé à la menthe.',
      packagesTitle: 'Circuits & Voyages',
      packagesSub: 'Parcourez nos itinéraires et soumettez une demande de réservation démo.',
      mapTitle: 'Atlas Interactif du Maroc',
      mapSub: 'Filtrez villes, monuments, régions et merveilles naturelles sur la carte OpenStreetMap.',
      openFullMap: 'Ouvrir la Carte Complète',
    },
    common: {
      viewDetails: 'Voir Détails',
      saveFavorite: 'Enregistrer',
      saved: 'Enregistré',
      requestBooking: 'Demander un Devis',
      bestSeason: 'Meilleure Saison',
      region: 'Région',
      city: 'Ville',
      category: 'Catégorie',
      all: 'Tout',
      search: 'Rechercher',
      resetFilters: 'Réinitialiser',
      noResults: 'Aucun résultat trouvé au Maroc. Essayez d’ajuster vos filtres.',
      backToList: 'Retour',
      demoNotice: 'Mode Démo : Les demandes sont enregistrées localement. Aucun paiement réel n’est effectué.',
      submit: 'Envoyer',
      close: 'Fermer',
      subscribe: 'S’abonner',
    },
    footer: {
      tagline: 'Découvrez le Maroc. Vivez l’Extraordinaire.',
      newsletterTitle: 'Lettre du Maroc',
      newsletterSub: 'Guides saisonniers, oasis secrètes et découvertes culturelles.',
      emailPlaceholder: 'Votre adresse e-mail',
      subscribedMsg: 'Merci ! Vous êtes abonné aux guides saisonniers.',
      exploreHeading: 'Découvrir',
      planHeading: 'Planifier',
      companyHeading: 'Plateforme',
      rights: 'MOROCCO TRAVEL · Vitrine des 12 Régions du Maroc',
    },
  },
  ar: {
    brand: 'MOROCCO TRAVEL',
    slogan: 'اكتشف المغرب. عش التجربة الاستثنائية.',
    nav: {
      home: 'الرئيسية',
      destinations: 'الجهات',
      cities: 'المدن',
      experiences: 'التجارب',
      monuments: 'المآثر',
      nature: 'الطبيعة',
      hotels: 'الفنادق',
      blog: 'مدونة السفر',
      packages: 'الرحلات',
      gastronomy: 'المطبخ المغربي',
      map: 'الخريطة التفاعلية',
      about: 'من نحن',
      contact: 'اتصل بنا',
      more: 'استكشف',
      planTrip: 'خطط لرحلتك',
      searchPlaceholder: 'ابحث عن مدينة أو جهة أو معلم تاريخي...',
      account: 'حسابي',
      admin: 'الإدارة',
    },
    hero: {
      kicker: 'استكشف · اكتشف · عش التجربة',
      titleLine1: 'اكتشف',
      titleAccent: 'جمال',
      titleLine2: 'المغرب الساحر',
      subtitle:
        'من الكثبان الذهبية في الصحراء إلى الأزقة الزرقاء في شفشاون، اكتشف سحر المغرب وثقافته وجماله الأصيل.',
      exploreBtn: 'استكشف الوجهات',
      watchVideoBtn: 'شاهد العرض',
      scriptBadge: 'المغرب ينتظرك...',
      searchInputPlaceholder: 'ابحث عن مدينة أو وجهة...',
      allRegions: 'جميع الجهات الـ 12',
      anyDate: 'تاريخ السفر',
      travelersLabel: 'المسافرون',
      searchBtn: 'بحث',
    },
    home: {
      topDestinationsTitle: 'أبرز',
      topDestinationsAccent: 'الوجهات',
      topDestinationsSub: 'استكشف أجمل الوجهات في مختلف جهات المملكة الاثنتي عشرة.',
      viewAllDestinations: 'عرض جميع الوجهات',
      trustedTitle: '12 جهة مغربية',
      trustedSub: 'دليل شامل ومتكامل',
      supportTitle: 'خريطة تفاعلية',
      supportSub: 'استكشف كل ركن',
      curatedTitle: 'تراث أصيل',
      curatedSub: 'تجارب ثقافية وطبيعية',
      experiencesTitle: 'تجارب',
      experiencesAccent: 'لا تُنسى',
      experiencesSub: 'عش لحظات استثنائية من جبال الأطلس إلى رمال الصحراء.',
      exploreExperiences: 'استكشف التجارب',
      wondersTitle: 'روائع المغرب',
      wondersSub: 'مساجد تاريخية، أطلال رومانية، قصور طينية وحدائق ساحرة.',
      viewAllWonders: 'استكشف المعالم الـ 23',
      regionsTitle: 'جهات المغرب الاثنتا عشرة',
      regionsSub: 'اختر أي جهة لاستكشاف مدنها وشواطئها وجبالها ومطبخها التقليدي.',
      natureTitle: 'الصحاري والجبال والشواطئ',
      natureSub: 'كثبان الصحراء وقمم توبقال والشلالات الفيروزية والخلجان الأطلسية.',
      gastronomyTitle: 'نكهات المغرب',
      gastronomySub: 'الطاجين المغربي والبسطيلة الفاسية والكسكس والشاي بالنعناع.',
      packagesTitle: 'باقات وبرامج السفر',
      packagesSub: 'تصفح مسارات الرحلات وقدم طلب حجز تجريبي.',
      mapTitle: 'خريطة المغرب التفاعلية',
      mapSub: 'تصفح المدن والمعالم والجهات والطبيعة مباشرة على الخريطة.',
      openFullMap: 'فتح الخريطة الكاملة',
    },
    common: {
      viewDetails: 'عرض التفاصيل',
      saveFavorite: 'حفظ',
      saved: 'تم الحفظ',
      requestBooking: 'طلب حجز',
      bestSeason: 'أفضل موسم',
      region: 'الجهة',
      city: 'المدينة',
      category: 'الفئة',
      all: 'الكل',
      search: 'بحث',
      resetFilters: 'إعادة تعيين',
      noResults: 'لم يتم العثور على نتائج مطابقة. جرب تعديل خيارات البحث.',
      backToList: 'رجوع',
      demoNotice: 'وضع تجريبي: يتم حفظ الطلبات محلياً في متصفحك فقط ولا يتم إجراء أي دفع حقيقي.',
      submit: 'إرسال',
      close: 'إغلاق',
      subscribe: 'اشتراك',
    },
    footer: {
      tagline: 'اكتشف المغرب. عش التجربة الاستثنائية.',
      newsletterTitle: 'نشرة المغرب السياحية',
      newsletterSub: 'أدلة موسمية وواحات مخفية وإضاءات ثقافية.',
      emailPlaceholder: 'أدخل بريدك الإلكتروني',
      subscribedMsg: 'تم الاشتراك في نشرة السفر المغربية بنجاح.',
      exploreHeading: 'استكشف المغرب',
      planHeading: 'تخطيط الرحلة',
      companyHeading: 'المنصة',
      rights: 'MOROCCO TRAVEL · بوابة استكشاف جهات المغرب الـ 12',
    },
  },
};
