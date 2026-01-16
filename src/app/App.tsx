import { useState, useEffect } from 'react';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { HomePage } from '@/app/components/HomePage';
// import { ServicesPage } from '@/app/components/ServicesPage';
// import { AboutPage } from '@/app/components/AboutPage';
// import { ReviewsPage } from '@/app/components/ReviewsPage';
// import { ContactPage } from '@/app/components/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      // case 'services':
      //   return <ServicesPage onNavigate={handleNavigate} />;
      // case 'about':
      //   return <AboutPage onNavigate={handleNavigate} />;
      // case 'reviews':
      //   return <ReviewsPage onNavigate={handleNavigate} />;
      // case 'contact':
      //   return <ContactPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
