import React, { useState, useEffect } from 'react';
import { assetUrl, LOCALIZED_CONTENT } from '../data/siteData';

const KO_DESKTOP_LINKS = [
  { label: '홈', path: '/' },
  { label: '커트', path: '/cut/' },
  { label: '펌', path: '/perm/' },
  { label: '염색', path: '/color/' },
  { label: '클리닉', path: '/clinic/' },
  { label: '디자이너', path: '/designers/' },
  { label: '갤러리', path: '/gallery/' },
  { label: 'FAQ', path: '/faq/' },
  { label: '오시는길', path: '/location/' },
  { label: '채용', path: '/recruit/' },
];

const KO_MOBILE_LINKS = [
  { label: '홈', path: '/' },
  { label: '커트 안내', path: '/cut/' },
  { label: '펌 안내', path: '/perm/' },
  { label: '염색 안내', path: '/color/' },
  { label: '클리닉·두피케어', path: '/clinic/' },
  { label: '디자이너 소개', path: '/designers/' },
  { label: '갤러리', path: '/gallery/' },
  { label: '자주 묻는 질문', path: '/faq/' },
  { label: '오시는 길', path: '/location/' },
  { label: '인재채용', path: '/recruit/' },
];

const LANGS = [
  { label: 'KO', path: '/', code: 'ko' },
  { label: 'EN', path: '/en/', code: 'en' },
  { label: 'JA', path: '/ja/', code: 'ja' },
  { label: '中文', path: '/zh/', code: 'zh' },
];

export default function Header({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  const activeLang = currentPath.startsWith('/en')
    ? 'en'
    : currentPath.startsWith('/ja')
    ? 'ja'
    : currentPath.startsWith('/zh')
    ? 'zh'
    : 'ko';

  const localized = activeLang !== 'ko' ? LOCALIZED_CONTENT[activeLang] : null;
  const desktopLinks = localized ? localized.nav : KO_DESKTOP_LINKS;
  const mobileLinks = localized ? localized.nav : KO_MOBILE_LINKS;
  const branchText = localized ? localized.branchLabel : '원흥역점';
  const homePath = localized ? `/${activeLang}/` : '/';

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="header">
      <div className="header-inner">
        <a
          href={homePath}
          className="logo"
          onClick={(e) => handleLinkClick(e, homePath)}
        >
          <img
            src={assetUrl('/images/logo.png')}
            alt="RIAHN 헤어 로고"
            width="600"
            height="215"
          />
          <span className="branch">{branchText}</span>
        </a>

        <nav className="gnb" aria-label="주 메뉴">
          {desktopLinks.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath === item.path ||
                  currentPath === item.path.replace(/\/$/, '');
            return (
              <a
                key={item.path}
                href={item.path}
                className={isActive ? 'active' : ''}
                onClick={(e) => handleLinkClick(e, item.path)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="header-right">
          <div className="lang-switch" aria-label="Language">
            {LANGS.map((l) => (
              <a
                key={l.code}
                href={l.path}
                className={activeLang === l.code ? 'on' : ''}
                onClick={(e) => handleLinkClick(e, l.path)}
              >
                {l.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <nav
        className={`mobile-nav${menuOpen ? ' open' : ''}`}
        id="mobileNav"
        aria-label="모바일 메뉴"
      >
        {mobileLinks.map((item) => {
          const isActive =
            item.path === '/'
              ? currentPath === '/'
              : currentPath === item.path ||
                currentPath === item.path.replace(/\/$/, '');
          return (
            <a
              key={item.path}
              href={item.path}
              className={isActive ? 'active' : ''}
              onClick={(e) => handleLinkClick(e, item.path)}
            >
              {item.label}
            </a>
          );
        })}
        <div className="lang-row">
          {LANGS.map((l) => (
            <a
              key={l.code}
              href={l.path}
              className={activeLang === l.code ? 'on' : ''}
              onClick={(e) => handleLinkClick(e, l.path)}
            >
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
