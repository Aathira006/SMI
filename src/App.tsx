import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_ITEMS, PageRoute } from './data/company';
import { AmbientCanvas } from './components/AmbientCanvas';
import { CustomCursor } from './components/CustomCursor';
import { IntroSplash } from './components/IntroSplash';
import { Header } from './components/Header';
import { StretchTransition } from './components/StretchTransition';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { CustomersPage } from './pages/CustomersPage';
import { ContactPage } from './pages/ContactPage';

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return NAV_ITEMS.some((item) => item.id === hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(getInitialRoute);
  const [showIntro, setShowIntro] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNavigate = useCallback(
    (next: PageRoute) => {
      if (next === activePage) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setIsTransitioning(true);
      setActivePage(next);
      window.location.hash = next === 'home' ? '' : next;
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      window.setTimeout(() => setIsTransitioning(false), 500);
    },
    [activePage]
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRoute();
      if (next !== activePage) {
        setIsTransitioning(true);
        setActivePage(next);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        window.setTimeout(() => setIsTransitioning(false), 500);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'products':
        return <ProductsPage onNavigate={handleNavigate} />;
      case 'customers':
        return <CustomersPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#0c1215] text-[#f3f7f6]">
        <IntroSplash visible={showIntro} onComplete={() => setShowIntro(false)} />
        <CustomCursor />
        <AmbientCanvas variant={activePage} />
        <Header activePage={activePage} onNavigate={handleNavigate} />

        <main className="relative z-10 min-h-screen w-full">
          <StretchTransition pageKey={activePage} isTransitioning={isTransitioning}>
            {renderPage()}
            <Footer />
          </StretchTransition>
        </main>
      </div>
    </MotionConfig>
  );
}
