import { useState } from 'react';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { BackToTop } from '@/app/components/BackToTop';
import { WhatsAppButton } from '@/app/components/WhatsAppButton';
import { HomePage } from '@/app/pages/HomePage';
import { AboutPage } from '@/app/pages/AboutPage';
import { ProgramsPage } from '@/app/pages/ProgramsPage';
import { GetInvolvedPage } from '@/app/pages/GetInvolvedPage';
import { ContactPage } from '@/app/pages/ContactPage';
import { ApplicationFormPage } from '@/app/pages/ApplicationFormPage';
import { PartnershipFormPage } from '@/app/pages/PartnershipFormPage';
import { PrayerRequestFormPage } from '@/app/pages/PrayerRequestFormPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNavigate = (page: string) => {
    if (page === currentPage) return;
    
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'auto' });
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 300);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage />;
      case 'programs':
        return <ProgramsPage onNavigate={handleNavigate} />;
      case 'get-involved':
        return <GetInvolvedPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case 'application':
        return <ApplicationFormPage />;
      case 'partnership':
        return <PartnershipFormPage />;
      case 'prayer':
        return <PrayerRequestFormPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className={`pt-20 transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
}