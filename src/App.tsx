import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { RegionsPage } from './pages/RegionsPage';
import { RegionDetailPage } from './pages/RegionDetailPage';
import { CitiesPage } from './pages/CitiesPage';
import { CityDetailPage } from './pages/CityDetailPage';
import { MonumentsPage } from './pages/MonumentsPage';
import { MonumentDetailPage } from './pages/MonumentDetailPage';
import { NaturePage } from './pages/NaturePage';
import { NatureDetailPage } from './pages/NatureDetailPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { GastronomyPage } from './pages/GastronomyPage';
import { HotelsPage } from './pages/HotelsPage';
import { PackagesPage } from './pages/PackagesPage';
import { MapPage } from './pages/MapPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AuthAccountPage } from './pages/AuthAccountPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/regions" element={<RegionsPage />} />
            <Route path="/regions/:slug" element={<RegionDetailPage />} />
            <Route path="/cities" element={<CitiesPage />} />
            <Route path="/cities/:slug" element={<CityDetailPage />} />
            <Route path="/monuments" element={<MonumentsPage />} />
            <Route path="/monuments/:slug" element={<MonumentDetailPage />} />
            <Route path="/nature" element={<NaturePage />} />
            <Route path="/nature/:slug" element={<NatureDetailPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/gastronomy" element={<GastronomyPage />} />
            <Route path="/hotels" element={<HotelsPage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/saved" element={<AuthAccountPage />} />
            <Route path="/account" element={<AuthAccountPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
