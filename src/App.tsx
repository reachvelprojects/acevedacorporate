import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TreatmentsGrid } from './components/TreatmentsGrid';
import { ChiefDoctorSection } from './components/ChiefDoctorSection';
import { CareEcosystemSection } from './components/CareEcosystemSection';
import { InvestorSection } from './components/InvestorSection';
import { LocationsAndTestimonials } from './components/LocationsAndTestimonials';
import { AboutPage } from './components/AboutPage';
import { FranchisePage } from './components/FranchisePage';
import { Footer } from './components/Footer';
import { LeadModal, ModalMode } from './components/LeadModal';
import { SeoHead } from './components/SeoHead';
import { SITE_CONFIG, TreatmentProgram } from './config/site';

type ActiveRoute = 'home' | 'franchise' | 'about';

function getRouteFromPath(): ActiveRoute {
  if (typeof window !== 'undefined') {
    if (window.location.pathname.startsWith('/franchise')) return 'franchise';
    if (window.location.pathname.startsWith('/about')) return 'about';
  }
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<ActiveRoute>(getRouteFromPath);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [presetContext, setPresetContext] = useState<string | undefined>(undefined);
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentProgram | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getRouteFromPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll to #req-franchise when landing directly on /franchise#req-franchise
  useEffect(() => {
    if (route === 'franchise' && window.location.hash === '#req-franchise') {
      const id = window.setTimeout(() => {
        document.getElementById('req-franchise')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => window.clearTimeout(id);
    }
  }, [route]);

  const navigateToFranchise = () => {
    window.history.pushState(null, '', '/franchise#req-franchise');
    setRoute('franchise');
    window.setTimeout(() => {
      document.getElementById('req-franchise')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const navigateToAbout = () => {
    window.history.pushState(null, '', '/about');
    setRoute('about');
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  };

  const navigateToHome = (sectionId?: string) => {
    const nextUrl = sectionId && sectionId !== 'top' ? `/#${sectionId}` : '/';
    window.history.pushState(null, '', nextUrl);
    setRoute('home');
    window.setTimeout(() => {
      if (!sectionId || sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const openConsult = (preset?: string) => {
    setPresetContext(preset);
    setModalMode('consult');
  };

  const openTreatmentDetail = (treatment: TreatmentProgram) => {
    setSelectedTreatment(treatment);
    setModalMode('treatment');
  };

  const openDoctorsDirectory = () => {
    setModalMode('doctors');
  };

  const handleShopClick = () => {
    if (SITE_CONFIG.shopUrl && SITE_CONFIG.shopUrl.startsWith('http')) {
      window.open(SITE_CONFIG.shopUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setPresetContext(undefined);
    setModalMode('shop');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#261214]">
      <SeoHead route={route} />
      <Navbar
        onBookConsult={openConsult}
        onNavigateAbout={navigateToAbout}
        onNavigateFranchise={navigateToFranchise}
        onNavigateHome={navigateToHome}
        onShopClick={handleShopClick}
      />

      <main className="flex-1">
        {route === 'franchise' ? (
          <FranchisePage
            onGoAbout={navigateToAbout}
            onBookConsult={() => openConsult()}
          />
        ) : route === 'about' ? (
          <AboutPage
            onBookConsult={openConsult}
            onOpenDoctorsDirectory={openDoctorsDirectory}
            onNavigateLocations={() => navigateToHome('locations')}
            onNavigateFranchise={navigateToFranchise}
            onShopClick={handleShopClick}
          />
        ) : (
          <>
            <HeroSection
              onBookConsult={() => openConsult()}
              onShopClick={handleShopClick}
            />

            <TreatmentsGrid onSelectTreatment={openTreatmentDetail} />

            <ChiefDoctorSection
              onBookDoctor={(doctorName) => openConsult(`Consultation with ${doctorName}`)}
              onOpenDoctorsDirectory={openDoctorsDirectory}
            />

            <CareEcosystemSection
              onBookConsult={openConsult}
              onInvestorInquiry={navigateToFranchise}
              onShopClick={handleShopClick}
            />

            <InvestorSection onOpenInvestorModal={navigateToFranchise} />

            <LocationsAndTestimonials
              onBookConsult={(preset) => openConsult(preset)}
              onInvestorInquiry={navigateToFranchise}
            />
          </>
        )}
      </main>

      <Footer
        onBookConsult={() => openConsult()}
        onNavigateFranchise={navigateToFranchise}
        onNavigateHome={navigateToHome}
        onShopClick={handleShopClick}
      />

      <LeadModal
        mode={modalMode}
        presetContext={presetContext}
        selectedTreatment={selectedTreatment}
        onClose={() => setModalMode(null)}
        onSwitchToConsult={(preset) => openConsult(preset)}
      />
    </div>
  );
}

export default App;
