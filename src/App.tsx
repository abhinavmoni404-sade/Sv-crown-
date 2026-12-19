import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AboutPage } from './pages/AboutPage';
import { BuyPropertyPage } from './pages/BuyPropertyPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { SellPropertyPage } from './pages/SellPropertyPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center space-y-5">
      <p className="text-xs font-semibold text-[#A68443] tracking-wide">404</p>
      <h1 className="font-display text-4xl font-semibold text-[#102B50]">Page Not Found</h1>
      <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
        The page you requested does not exist. Explore properties or return to the homepage.
      </p>
      <div className="pt-2 flex items-center justify-center gap-3">
        <Link
          to="/"
          className="px-6 py-3 rounded-lg bg-[#102B50] hover:bg-[#091A30] text-white text-sm font-medium transition-colors"
        >
          Back to Home
        </Link>
        <Link
          to="/buy"
          className="px-6 py-3 rounded-lg border border-[#102B50]/20 hover:bg-[#EAF2FA] text-[#102B50] text-sm font-medium transition-colors"
        >
          Browse Properties
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#263445]">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/buy" element={<BuyPropertyPage />} />
            <Route path="/property/:id" element={<PropertyDetailPage />} />
            <Route path="/sell" element={<SellPropertyPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton variant="floating" />
      </div>
    </BrowserRouter>
  );
}
