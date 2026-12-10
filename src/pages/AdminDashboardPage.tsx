import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Plus,
  Trash2,
  Edit3,
  Upload,
  Check,
  X,
  BarChart3,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoroccanImage } from '../components/MoroccanImage';

type AdminTab =
  | 'bookings'
  | 'regions'
  | 'cities'
  | 'monuments'
  | 'experiences'
  | 'food'
  | 'hotels'
  | 'packages'
  | 'blog'
  | 'users';

export const AdminDashboardPage: React.FC = () => {
  const {
    regions,
    setRegions,
    cities,
    setCities,
    monuments,
    setMonuments,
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
    demoUsers,
    bookings,
    updateBookingStatus,
    deleteBookingRequest,
    contactMessages,
    newsletterEmails,
    siteImages,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('bookings');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  // Generic Create/Edit form fields
  const [formTitle, setFormTitle] = useState('');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [formRegionId, setFormRegionId] = useState(regions[0]?.id || 'marrakech-safi');
  const [formCategory, setFormCategory] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formImage, setFormImage] = useState('');
  const [imageError, setImageError] = useState<string | null>(null);

  useEffect(() => {
    if (!formImage && siteImages.marrakech) {
      setFormImage(siteImages.marrakech);
    }
  }, [formImage, siteImages.marrakech]);

  const resetForm = () => {
    setEditingId(null);
    setShowCreateForm(false);
    setFormTitle('');
    setFormSubtitle('');
    setFormCategory('');
    setFormDescription('');
    setFormImage(siteImages.marrakech || '');
    setImageError(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    input.value = '';

    if (!['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(file.type)) {
      setImageError('Choose a JPEG, PNG, GIF, or WebP image.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setImageError('Images must be smaller than 10 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormImage(reader.result);
        setImageError(null);
      } else {
        setImageError('Could not read this image file.');
      }
    };
    reader.onerror = () => setImageError('Could not read this image file.');
    reader.readAsDataURL(file);
  };

  const handleSaveEntity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;
    const slug = formTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const selectedRegion = regions.find((r) => r.id === formRegionId) || regions[0];

    if (tab === 'regions') {
      if (editingId) {
        setRegions((prev) =>
          prev.map((r) =>
            r.id === editingId
              ? { ...r, name: formTitle, capital: formSubtitle || r.capital, description: formDescription || r.description, image: formImage }
              : r
          )
        );
      } else {
        setRegions((prev) => [
          {
            id: slug || `reg-${Date.now()}`,
            slug: slug || `reg-${Date.now()}`,
            name: formTitle,
            nameFr: formTitle,
            nameAr: formTitle,
            capital: formSubtitle || formTitle,
            tagline: formDescription || 'Moroccan administrative territory',
            description: formDescription || 'Added via Morocco Travel Admin Dashboard.',
            geography: 'Diverse Moroccan terrain',
            bestSeason: 'Spring & Autumn',
            image: formImage,
            gallery: [formImage],
            coordinates: { lat: 31.6, lng: -7.9 },
            cities: [formSubtitle || formTitle],
            highlights: ['Local Heritage'],
            monuments: [],
            naturalAttractions: [],
            beaches: [],
            mountains: [],
            localCulture: 'Moroccan regional heritage',
            traditionalFood: ['Tagine', 'Mint Tea'],
            recommendedActivities: ['Cultural exploration'],
          },
          ...prev,
        ]);
      }
    } else if (tab === 'cities') {
      if (editingId) {
        setCities((prev) =>
          prev.map((c) =>
            c.id === editingId
              ? { ...c, name: formTitle, tagline: formSubtitle || c.tagline, description: formDescription || c.description, image: formImage }
              : c
          )
        );
      } else {
        setCities((prev) => [
          {
            id: slug || `city-${Date.now()}`,
            slug: slug || `city-${Date.now()}`,
            name: formTitle,
            nameFr: formTitle,
            nameAr: formTitle,
            regionId: selectedRegion.id,
            regionName: selectedRegion.name,
            category: 'Cultural Hub',
            tagline: formSubtitle || `Discover ${formTitle}`,
            description: formDescription || `${formTitle} in ${selectedRegion.name}.`,
            history: 'Rich local Moroccan heritage.',
            bestTimeToVisit: 'March – November',
            image: formImage,
            gallery: [formImage],
            coordinates: selectedRegion.coordinates,
            highlights: ['Old Medina', 'Local Souk'],
            mustSee: ['Central Plaza'],
          },
          ...prev,
        ]);
      }
    } else if (tab === 'monuments') {
      if (editingId) {
        setMonuments((prev) =>
          prev.map((m) =>
            m.id === editingId
              ? { ...m, name: formTitle, city: formSubtitle || m.city, description: formDescription || m.description, image: formImage }
              : m
          )
        );
      } else {
        setMonuments((prev) => [
          {
            id: slug || `mon-${Date.now()}`,
            slug: slug || `mon-${Date.now()}`,
            name: formTitle,
            nameFr: formTitle,
            nameAr: formTitle,
            city: formSubtitle || selectedRegion.capital,
            regionId: selectedRegion.id,
            regionName: selectedRegion.name,
            era: formCategory || 'Historic Moroccan Monument',
            unesco: false,
            category: 'Kasbah',
            description: formDescription || `${formTitle} landmark.`,
            historicalBackground: 'Preserved Moroccan architectural monument.',
            interestingFacts: ['Managed via Admin Dashboard.'],
            visitorInfo: {
              openingHours: 'Daily 09:00 – 17:00',
              dressCode: 'Comfortable modest attire',
              recommendedDuration: '1 – 2 hours',
              accessNotes: 'Accessible from central city.',
            },
            nearbyAttractions: [selectedRegion.capital],
            image: formImage,
            gallery: [formImage],
            coordinates: selectedRegion.coordinates,
          },
          ...prev,
        ]);
      }
    } else if (tab === 'experiences') {
      if (editingId) {
        setExperiences((prev) =>
          prev.map((ex) =>
            ex.id === editingId
              ? { ...ex, title: formTitle, location: formSubtitle || ex.location, description: formDescription || ex.description, image: formImage }
              : ex
          )
        );
      } else {
        setExperiences((prev) => [
          {
            id: `exp-${Date.now()}`,
            slug: slug || `exp-${Date.now()}`,
            title: formTitle,
            titleFr: formTitle,
            titleAr: formTitle,
            category: formCategory || 'Cultural Experience',
            location: formSubtitle || selectedRegion.capital,
            regionId: selectedRegion.id,
            duration: '3 Hours',
            difficulty: 'Easy',
            season: 'Year-round',
            description: formDescription || `Authentic experience in ${selectedRegion.name}.`,
            highlights: ['Local Guide', 'Mint Tea'],
            image: formImage,
            coordinates: selectedRegion.coordinates,
          },
          ...prev,
        ]);
      }
    } else if (tab === 'food') {
      if (editingId) {
        setGastronomy((prev) =>
          prev.map((g) =>
            g.id === editingId
              ? { ...g, name: formTitle, origin: formSubtitle || g.origin, description: formDescription || g.description, image: formImage }
              : g
          )
        );
      } else {
        setGastronomy((prev) => [
          {
            id: `food-${Date.now()}`,
            name: formTitle,
            nameFr: formTitle,
            nameAr: formTitle,
            category: 'Main Dish',
            origin: formSubtitle || 'Moroccan Tradition',
            recommendedRegions: [selectedRegion.name],
            description: formDescription || `Traditional Moroccan dish: ${formTitle}.`,
            keyIngredients: ['Olive Oil', 'Saffron', 'Herbs'],
            image: formImage,
          },
          ...prev,
        ]);
      }
    } else if (tab === 'hotels') {
      if (editingId) {
        setHotels((prev) =>
          prev.map((h) =>
            h.id === editingId
              ? { ...h, name: formTitle, city: formSubtitle || h.city, description: formDescription || h.description, image: formImage }
              : h
          )
        );
      } else {
        setHotels((prev) => [
          {
            id: `hotel-${Date.now()}`,
            name: formTitle,
            city: formSubtitle || selectedRegion.capital,
            regionId: selectedRegion.id,
            regionName: selectedRegion.name,
            category: 'Traditional Riads',
            budgetTier: 'Luxury',
            architecturalStyle: 'Moroccan Courtyard Architecture',
            description: formDescription || `Curated Moroccan stay in ${formSubtitle || selectedRegion.capital}.`,
            facilities: ['Courtyard Terrace', 'Breakfast', 'Wi-Fi'],
            image: formImage,
            coordinates: selectedRegion.coordinates,
          },
          ...prev,
        ]);
      }
    } else if (tab === 'packages') {
      if (editingId) {
        setPackages((prev) =>
          prev.map((p) =>
            p.id === editingId
              ? { ...p, title: formTitle, regionFocus: formSubtitle || p.regionFocus, summary: formDescription || p.summary, image: formImage }
              : p
          )
        );
      } else {
        setPackages((prev) => [
          {
            id: `pkg-${Date.now()}`,
            slug: slug || `pkg-${Date.now()}`,
            title: formTitle,
            titleFr: formTitle,
            titleAr: formTitle,
            durationDays: 4,
            regionFocus: formSubtitle || selectedRegion.name,
            regionId: selectedRegion.id,
            budgetTier: 'Signature',
            season: 'Year-round',
            citiesCovered: [selectedRegion.capital],
            summary: formDescription || `Curated multi-day route in ${selectedRegion.name}.`,
            itinerary: [{ day: 1, title: 'Arrival & Welcome', details: 'Arrival transfer and medina walk.' }],
            included: ['Accommodation', 'Local guide', 'Daily breakfast'],
            image: formImage,
          },
          ...prev,
        ]);
      }
    } else if (tab === 'blog') {
      if (editingId) {
        setBlogArticles((prev) =>
          prev.map((b) =>
            b.id === editingId
              ? { ...b, title: formTitle, author: formSubtitle || b.author, excerpt: formDescription || b.excerpt, image: formImage }
              : b
          )
        );
      } else {
        setBlogArticles((prev) => [
          {
            id: `blog-${Date.now()}`,
            slug: slug || `blog-${Date.now()}`,
            title: formTitle,
            category: 'Travel Guides',
            author: formSubtitle || 'Morocco Travel Editorial',
            publishedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
            readingTime: '5 min read',
            excerpt: formDescription || `Editorial field guide to ${formTitle}.`,
            content: [formDescription || `Full guide to ${formTitle} across Morocco.`],
            relatedIds: [],
            image: formImage,
            tags: ['Morocco', 'Guide'],
          },
          ...prev,
        ]);
      }
    }

    resetForm();
  };

  const tabs: { id: AdminTab; label: string; count: number }[] = [
    { id: 'bookings', label: 'Bookings', count: bookings.length },
    { id: 'regions', label: 'Regions', count: regions.length },
    { id: 'cities', label: 'Cities', count: cities.length },
    { id: 'monuments', label: 'Monuments', count: monuments.length },
    { id: 'experiences', label: 'Experiences', count: experiences.length },
    { id: 'food', label: 'Food', count: gastronomy.length },
    { id: 'hotels', label: 'Hotels', count: hotels.length },
    { id: 'packages', label: 'Packages', count: packages.length },
    { id: 'blog', label: 'Blog', count: blogArticles.length },
    { id: 'users', label: 'Users & Inbox', count: demoUsers.length },
  ];

  const canCreate = tab !== 'bookings' && tab !== 'users';

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#FF7900] uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Platform Content & Operations Management</span>
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold font-serif-display">Admin Dashboard</h1>
        </div>
        {canCreate && (
          <button
            type="button"
            onClick={() => {
              resetForm();
              setShowCreateForm(true);
            }}
            className="px-5 py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-semibold inline-flex items-center gap-2 self-start cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Entry</span>
          </button>
        )}
      </div>

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: 'Regions', val: regions.length },
          { label: 'Cities', val: cities.length },
          { label: 'Monuments', val: monuments.length },
          { label: 'Hotels & Riads', val: hotels.length },
          { label: 'Packages', val: packages.length },
          { label: 'Demo Bookings', val: bookings.length },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl p-4 border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412]"
          >
            <div className="flex items-center justify-between text-xs text-[#5C544D] dark:text-[#BDBDBD]">
              <span>{stat.label}</span>
              <BarChart3 className="w-3.5 h-3.5 text-[#FF7900]" />
            </div>
            <p className="text-2xl font-bold mt-1 tabular-nums">{stat.val}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setTab(item.id);
              resetForm();
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
              tab === item.id
                ? 'bg-[#FF7900] text-white'
                : 'bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10 text-[#5C544D] dark:text-[#BDBDBD] hover:border-[#FF7900]'
            }`}
          >
            {item.label} ({item.count})
          </button>
        ))}
      </div>

      {/* Create / Edit Modal Panel */}
      {(showCreateForm || editingId) && canCreate && (
        <form
          onSubmit={handleSaveEntity}
          className="rounded-2xl p-6 border border-[#FF7900]/40 bg-white dark:bg-[#171412] space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold capitalize">
              {editingId ? `Edit ${tab} Item` : `Create New ${tab} Item`}
            </h2>
            <button type="button" onClick={resetForm} className="p-1.5 rounded-lg hover:bg-black/5 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Title / Name *</label>
              <input
                type="text"
                required
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="Enter name..."
                className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">City / Capital / Subtitle</label>
              <input
                type="text"
                value={formSubtitle}
                onChange={(e) => setFormSubtitle(e.target.value)}
                placeholder="e.g. Marrakech"
                className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Region</label>
              <select
                value={formRegionId}
                onChange={(e) => setFormRegionId(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm"
              >
                {regions.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Description</label>
              <textarea
                rows={3}
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                placeholder="Write a clear description..."
                className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-semibold">Image URL or Upload Image File</label>
              <input
                type="text"
                value={formImage}
                onChange={(e) => {
                  setFormImage(e.target.value);
                  setImageError(null);
                }}
                placeholder="https://..."
                className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-xs"
              />
              {imageError && <p className="text-xs text-red-500" role="alert">{imageError}</p>}
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-dashed border-[#FF7900]/50 text-xs font-semibold text-[#FF7900] cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Image from Device</span>
                <input type="file" accept="image/jpeg,image/png,image/gif,image/webp" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 rounded-xl border border-black/15 dark:border-white/15 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#FF7900] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab Content */}
      <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171412] overflow-hidden">
        {tab === 'bookings' && (
          <div className="p-6 space-y-4">
            <h2 className="text-lg font-bold">Booking Requests Management</h2>
            {bookings.length === 0 ? (
              <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD]">No demo booking requests submitted yet.</p>
            ) : (
              <div className="space-y-3">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#FF7900] tabular-nums">
                        {b.id} · {b.type.toUpperCase()} · {b.travelDate} ({b.travelers} travelers)
                      </p>
                      <h3 className="text-sm font-bold mt-0.5">{b.itemTitle}</h3>
                      <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">
                        {b.fullName} ({b.email}) {b.notes ? `— ${b.notes}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={b.status}
                        onChange={(e) => updateBookingStatus(b.id, e.target.value as typeof b.status)}
                        className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#171412] border border-black/10 dark:border-white/15 text-xs"
                      >
                        <option value="Demo Request Submitted">Demo Request Submitted</option>
                        <option value="Reviewed">Reviewed</option>
                        <option value="Archived">Archived</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => deleteBookingRequest(b.id)}
                        className="p-2 rounded-lg text-red-500 hover:bg-red-500/10 cursor-pointer"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'users' && (
          <div className="p-6 space-y-6">
            <div>
              <h2 className="text-lg font-bold mb-3">Registered Demo Users ({demoUsers.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {demoUsers.map((u) => (
                  <div
                    key={u.id}
                    className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] border border-black/10 dark:border-white/10 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-sm font-bold">{u.name}</p>
                      <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">{u.email}</p>
                    </div>
                    <span className="text-xs font-semibold uppercase text-[#FF7900]">{u.role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-2">Contact Messages ({contactMessages.length}) & Newsletter ({newsletterEmails.length})</h2>
              {contactMessages.length === 0 ? (
                <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD]">No contact submissions yet.</p>
              ) : (
                <div className="space-y-2">
                  {contactMessages.map((msg) => (
                    <div key={msg.id} className="p-3 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0B] text-xs">
                      <p className="font-bold">
                        {msg.subject} — {msg.name} ({msg.email})
                      </p>
                      <p className="text-[#5C544D] dark:text-[#BDBDBD] mt-1">{msg.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {canCreate && (
          <div className="divide-y divide-black/10 dark:divide-white/10">
            {(tab === 'regions'
              ? regions.map((r) => ({ id: r.id, title: r.name, sub: `Capital: ${r.capital}`, desc: r.description, img: r.image, reg: r.id }))
              : tab === 'cities'
              ? cities.map((c) => ({ id: c.id, title: c.name, sub: c.regionName, desc: c.tagline, img: c.image, reg: c.regionId }))
              : tab === 'monuments'
              ? monuments.map((m) => ({ id: m.id, title: m.name, sub: m.city, desc: m.description, img: m.image, reg: m.regionId }))
              : tab === 'experiences'
              ? experiences.map((e) => ({ id: e.id, title: e.title, sub: e.location, desc: e.description, img: e.image, reg: e.regionId }))
              : tab === 'food'
              ? gastronomy.map((g) => ({ id: g.id, title: g.name, sub: g.origin, desc: g.description, img: g.image, reg: regions[0].id }))
              : tab === 'hotels'
              ? hotels.map((h) => ({ id: h.id, title: h.name, sub: `${h.city} · ${h.category}`, desc: h.description, img: h.image, reg: h.regionId }))
              : tab === 'packages'
              ? packages.map((p) => ({ id: p.id, title: p.title, sub: `${p.durationDays} Days · ${p.regionFocus}`, desc: p.summary, img: p.image, reg: p.regionId }))
              : blogArticles.map((b) => ({ id: b.id, title: b.title, sub: `${b.category} · ${b.author}`, desc: b.excerpt, img: b.image, reg: regions[0].id }))
            ).map((row) => (
              <div key={row.id} className="p-4 flex items-center justify-between gap-4 hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                <div className="flex items-center gap-3.5 min-w-0">
                  <MoroccanImage src={row.img} alt={row.title} className="w-12 h-12 rounded-lg shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold truncate">{row.title}</p>
                    <p className="text-xs text-[#5C544D] dark:text-[#BDBDBD] truncate">{row.sub}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(row.id);
                      setShowCreateForm(false);
                      setFormTitle(row.title);
                      setFormSubtitle(row.sub);
                      setFormDescription(row.desc);
                      setFormImage(row.img);
                      setFormRegionId(row.reg);
                    }}
                    aria-label="Edit"
                    className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-[#E5A644] cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (tab === 'regions') setRegions((p) => p.filter((x) => x.id !== row.id));
                      else if (tab === 'cities') setCities((p) => p.filter((x) => x.id !== row.id));
                      else if (tab === 'monuments') setMonuments((p) => p.filter((x) => x.id !== row.id));
                      else if (tab === 'experiences') setExperiences((p) => p.filter((x) => x.id !== row.id));
                      else if (tab === 'food') setGastronomy((p) => p.filter((x) => x.id !== row.id));
                      else if (tab === 'hotels') setHotels((p) => p.filter((x) => x.id !== row.id));
                      else if (tab === 'packages') setPackages((p) => p.filter((x) => x.id !== row.id));
                      else if (tab === 'blog') setBlogArticles((p) => p.filter((x) => x.id !== row.id));
                    }}
                    aria-label="Delete"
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
    </div>
  );
};
