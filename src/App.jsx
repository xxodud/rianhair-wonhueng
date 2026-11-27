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
import { SERVICE_PAGES } from './data/siteData';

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
    } else {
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

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage onNavigate={handleNavigate} />;
      case '/cut/':
      case '/en/cut/':
      case '/ja/cut/':
      case '/zh/cut/':
        return (
          <ServicePage
            pageData={SERVICE_PAGES.cut}
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/perm/':
      case '/en/perm/':
      case '/ja/perm/':
      case '/zh/perm/':
        return (
          <ServicePage
            pageData={SERVICE_PAGES.perm}
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/color/':
      case '/en/color/':
      case '/ja/color/':
      case '/zh/color/':
        return (
          <ServicePage
            pageData={SERVICE_PAGES.color}
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/clinic/':
      case '/en/clinic/':
      case '/ja/clinic/':
      case '/zh/clinic/':
        return (
          <ServicePage
            pageData={SERVICE_PAGES.clinic}
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/designers/':
      case '/en/designers/':
      case '/ja/designers/':
      case '/zh/designers/':
        return (
          <DesignersPage
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/gallery/':
      case '/en/gallery/':
      case '/ja/gallery/':
      case '/zh/gallery/':
        return (
          <GalleryPage
            onNavigate={handleNavigate}
            onOpenPortfolio={handleOpenPortfolio}
          />
        );
      case '/faq/':
      case '/en/faq/':
      case '/ja/faq/':
      case '/zh/faq/':
        return <FaqPage onNavigate={handleNavigate} />;
      case '/location/':
      case '/en/location/':
      case '/ja/location/':
      case '/zh/location/':
        return <LocationPage onNavigate={handleNavigate} />;
      case '/recruit/':
        return <RecruitPage onNavigate={handleNavigate} />;
      case '/en/':
        return <LocalizedHomePage lang="en" onNavigate={handleNavigate} />;
      case '/ja/':
        return <LocalizedHomePage lang="ja" onNavigate={handleNavigate} />;
      case '/zh/':
        return <LocalizedHomePage lang="zh" onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <>
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      {renderPage()}
      <Footer onNavigate={handleNavigate} />
      <FixedBar />
      <PortfolioModal
        modalState={modalState}
        onClose={handleClosePortfolio}
        onSelectIndex={handleSelectPortfolioIndex}
        onNavigate={handleNavigate}
      />
    </>
  );
}
