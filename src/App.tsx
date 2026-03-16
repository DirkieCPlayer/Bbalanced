import { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import OverMij from './components/OverMij';
import BookingSection from './components/BookingSection';
import BookingModal from './components/booking/BookingModal';
import LoyaltyProgram from './components/LoyaltyProgram';
import Cadeaubon from './components/Cadeaubon';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';
import CookieBanner from './components/CookieBanner';
import AuthModal from './components/auth/AuthModal';
import AccountDashboard from './components/account/AccountDashboard';
import { supabase } from './lib/supabase';
import type { Service } from './lib/supabase';

function AppInner() {
  const [services, setServices] = useState<Service[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<Service | null>(null);
  const [legalPage, setLegalPage] = useState<'av' | 'cookie' | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);

  useEffect(() => {
    supabase
      .from('services')
      .select('*')
      .eq('active', true)
      .order('sort_order')
      .then(({ data }) => {
        if (data && data.length > 0) setServices(data);
      });
  }, []);

  const openBooking = (service?: Service) => {
    setPreselectedService(service ?? null);
    setBookingOpen(true);
  };

  const closeBooking = () => {
    setBookingOpen(false);
    setTimeout(() => setPreselectedService(null), 400);
  };

  return (
    <div className="min-h-screen">
      <Navigation
        onOpenAuth={() => setAuthOpen(true)}
        onOpenDashboard={() => setDashboardOpen(true)}
      />

      <main>
        <Hero onBookClick={() => openBooking()} />
        <Services services={services} onBookService={(svc) => openBooking(svc)} />
        <OverMij />
        <BookingSection onOpenBooking={() => openBooking()} />
        <LoyaltyProgram onOpenAuth={() => setAuthOpen(true)} />
        <Cadeaubon />
        <Contact />
      </main>

      <Footer
        onOpenBooking={() => openBooking()}
        onShowLegal={(page) => setLegalPage(page)}
      />

      <BookingModal
        isOpen={bookingOpen}
        onClose={closeBooking}
        services={services}
        preselectedService={preselectedService}
      />

      <LegalModal page={legalPage} onClose={() => setLegalPage(null)} />

      <CookieBanner />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
      />

      <AccountDashboard
        isOpen={dashboardOpen}
        onClose={() => setDashboardOpen(false)}
        onOpenBooking={() => { setDashboardOpen(false); openBooking(); }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}
