import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FixedBar from './components/FixedBar';
import PortfolioModal from './components/PortfolioModal';
import HomePage from './pages/HomePage';
import ServicePage from './pages/ServicePage';
import DesignersPage from './pages/DesignersPage';
import GalleryPage from './pages/GalleryPage';
import FaqPage from './pages/FaqPage';
import LocationPage from './pages/LocationPage';
import RecruitPage from './pages/RecruitPage';
import LocalizedHomePage from './pages/LocalizedHomePage';
import {
  getLangFromPath,
  stripLangPrefix,
  SERVICE_PAGES_I18N,
} from './data/i18nData';

function normalizePath(rawPath) {
  if (!rawPath || rawPath === '/') return '/';
  const clean = rawPath.split('?')[0].split('#')[0];
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );
  const [modalState, setModalState] = useState({
    isOpen: false,
    items: [],
    index: 0,
    dialogTitle: '시술 사진 크게 보기',
  });

  const activeLang = getLangFromPath(currentPath);
  const basePath = stripLangPrefix(currentPath);

  useEffect(() => {
    const handlePopState = () => {
      if (modalState.isOpen) {
        setModalState((prev) => ({ ...prev, isOpen: false }));
        return;
      }
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [modalState.isOpen]);

  const handleNavigate = useCallback((targetPath) => {
    const [pathPart, hashPart] = targetPath.split('#');
    const normalized = normalizePath(pathPart || '/');
    const prevBase = stripLangPrefix(window.location.pathname);
    const nextBase = stripLangPrefix(normalized);
    const isSamePageLangSwitch = prevBase === nextBase && !hashPart;

    window.history.pushState({}, '', targetPath);
    setCurrentPath(normalized);

    if (hashPart) {
      setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else if (!isSamePageLangSwitch) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const handleOpenPortfolio = useCallback(
    (items, index = 0, dialogTitle = '시술 사진 크게 보기') => {
      setModalState({
        isOpen: true,
        items,
        index,
        dialogTitle,
      });
    },
    []
  );

  const handleClosePortfolio = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleSelectPortfolioIndex = useCallback((newIndex) => {
    setModalState((prev) => ({ ...prev, index: newIndex }));
  }, []);

  const servicePagesForLang = SERVICE_PAGES_I18N[activeLang] || SERVICE_PAGES_I18N.ko;

  const renderPage = () => {
    switch (basePath) {
      case '/':
        return activeLang === 'ko' ? (
          <HomePage onNavigate={handleNavigate} />
        ) : (
          <LocalizedHomePage lang={activeLang} onNavigate={handleNavigate} />
        );
      case '/cut/':
        return (
          <ServicePage
            lang={activeLang}
            pageData={servicePagesForLang.cut}
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/perm/':
        return (
          <ServicePage
            lang={activeLang}
            pageData={servicePagesForLang.perm}
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/color/':
        return (
          <ServicePage
            lang={activeLang}
            pageData={servicePagesForLang.color}
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/clinic/':
        return (
          <ServicePage
            lang={activeLang}
            pageData={servicePagesForLang.clinic}
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/designers/':
        return (
          <DesignersPage
            lang={activeLang}
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/gallery/':
        return (
          <GalleryPage
            lang={activeLang}
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/faq/':
        return <FaqPage lang={activeLang} onNavigate={handleNavigate} />;
      case '/location/':
        return <LocationPage lang={activeLang} onNavigate={handleNavigate} />;
      case '/recruit/':
        return <RecruitPage lang={activeLang} onNavigate={handleNavigate} />;
      default:
        return activeLang === 'ko' ? (
          <HomePage onNavigate={handleNavigate} />
        ) : (
          <LocalizedHomePage lang={activeLang} onNavigate={handleNavigate} />
        );
    }
  };

  return (
    <>
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      {renderPage()}
      <Footer lang={activeLang} onNavigate={handleNavigate} />
      <FixedBar lang={activeLang} />
      <PortfolioModal
        modalState={modalState}
        onClose={handleClosePortfolio}
        onSelectIndex={handleSelectPortfolioIndex}
        onNavigate={handleNavigate}
      />
    </>
  );
}
