import React, { useState, useEffect } from 'react';
import { assetUrl } from '../data/siteData';
import { getLangFromPath, stripLangPrefix, buildLangPath } from '../data/i18nData';

const NAV_ITEMS = {
  ko: {
    branch: '원흥역점',
    desktop: [
      { label: '홈', base: '/' },
      { label: '커트', base: '/cut/' },
      { label: '펌', base: '/perm/' },
      { label: '염색', base: '/color/' },
      { label: '클리닉', base: '/clinic/' },
      { label: '디자이너', base: '/designers/' },
      { label: '갤러리', base: '/gallery/' },
      { label: 'FAQ', base: '/faq/' },
      { label: '오시는길', base: '/location/' },
      { label: '채용', base: '/recruit/' },
    ],
    mobile: [
      { label: '홈', base: '/' },
      { label: '커트 안내', base: '/cut/' },
      { label: '펌 안내', base: '/perm/' },
      { label: '염색 안내', base: '/color/' },
      { label: '클리닉·두피케어', base: '/clinic/' },
      { label: '디자이너 소개', base: '/designers/' },
      { label: '갤러리', base: '/gallery/' },
      { label: '자주 묻는 질문', base: '/faq/' },
      { label: '오시는 길', base: '/location/' },
      { label: '인재채용', base: '/recruit/' },
    ],
  },
  en: {
    branch: 'Wonheung Stn.',
    desktop: [
      { label: 'Home', base: '/' },
      { label: 'Cut', base: '/cut/' },
      { label: 'Perm', base: '/perm/' },
      { label: 'Color', base: '/color/' },
      { label: 'Clinic', base: '/clinic/' },
      { label: 'Stylists', base: '/designers/' },
      { label: 'Gallery', base: '/gallery/' },
      { label: 'FAQ', base: '/faq/' },
      { label: 'Location', base: '/location/' },
      { label: 'Careers', base: '/recruit/' },
    ],
    mobile: [
      { label: 'Home', base: '/' },
      { label: 'Haircut Guide', base: '/cut/' },
      { label: 'Perm & Straightening', base: '/perm/' },
      { label: 'Hair Color Guide', base: '/color/' },
      { label: 'Clinic & Scalp Care', base: '/clinic/' },
      { label: 'Our Stylists', base: '/designers/' },
      { label: 'Gallery', base: '/gallery/' },
      { label: 'FAQ', base: '/faq/' },
      { label: 'Location & Directions', base: '/location/' },
      { label: 'Careers', base: '/recruit/' },
    ],
  },
  ja: {
    branch: 'ウォンフン駅店',
    desktop: [
      { label: 'ホーム', base: '/' },
      { label: 'カット', base: '/cut/' },
      { label: 'パーマ', base: '/perm/' },
      { label: 'カラー', base: '/color/' },
      { label: 'クリニック', base: '/clinic/' },
      { label: 'スタイリスト', base: '/designers/' },
      { label: 'ギャラリー', base: '/gallery/' },
      { label: 'FAQ', base: '/faq/' },
      { label: 'アクセス', base: '/location/' },
      { label: '採用', base: '/recruit/' },
    ],
    mobile: [
      { label: 'ホーム', base: '/' },
      { label: 'カットのご案内', base: '/cut/' },
      { label: 'パーマのご案内', base: '/perm/' },
      { label: 'カラーのご案内', base: '/color/' },
      { label: 'クリニック・頭皮ケア', base: '/clinic/' },
      { label: 'スタイリスト紹介', base: '/designers/' },
      { label: 'ギャラリー', base: '/gallery/' },
      { label: 'よくあるご質問', base: '/faq/' },
      { label: 'アクセス', base: '/location/' },
      { label: '採用情報', base: '/recruit/' },
    ],
  },
  zh: {
    branch: '元兴站店',
    desktop: [
      { label: '首页', base: '/' },
      { label: '剪发', base: '/cut/' },
      { label: '烫发', base: '/perm/' },
      { label: '染发', base: '/color/' },
      { label: '护理', base: '/clinic/' },
      { label: '发型师', base: '/designers/' },
      { label: '作品集', base: '/gallery/' },
      { label: 'FAQ', base: '/faq/' },
      { label: '到店路线', base: '/location/' },
      { label: '招聘', base: '/recruit/' },
    ],
    mobile: [
      { label: '首页', base: '/' },
      { label: '剪发指南', base: '/cut/' },
      { label: '烫发·拉直指南', base: '/perm/' },
      { label: '染发指南', base: '/color/' },
      { label: '发质护理·头皮SPA', base: '/clinic/' },
      { label: '发型师介绍', base: '/designers/' },
      { label: '作品集', base: '/gallery/' },
      { label: '常见问题', base: '/faq/' },
      { label: '到店路线', base: '/location/' },
      { label: '人才招聘', base: '/recruit/' },
    ],
  },
};

const LANGS = [
  { label: 'KO', code: 'ko' },
  { label: 'EN', code: 'en' },
  { label: 'JA', code: 'ja' },
  { label: '中文', code: 'zh' },
];

export default function Header({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  const activeLang = getLangFromPath(currentPath);
  const currentBasePath = stripLangPrefix(currentPath);
  const navConfig = NAV_ITEMS[activeLang] || NAV_ITEMS.ko;
  const homePath = buildLangPath('/', activeLang);

  const handleLinkClick = (e, targetPath) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(targetPath);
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
          <span className="branch">{navConfig.branch}</span>
        </a>

        <nav className="gnb" aria-label="주 메뉴">
          {navConfig.desktop.map((item) => {
            const fullPath = buildLangPath(item.base, activeLang);
            const isActive = currentBasePath === item.base;
            return (
              <a
                key={item.base}
                href={fullPath}
                className={isActive ? 'active' : ''}
                onClick={(e) => handleLinkClick(e, fullPath)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="header-right">
          <div className="lang-switch" aria-label="Language">
            {LANGS.map((l) => {
              // Stay on the exact same page when switching language!
              const targetLangPath = buildLangPath(currentBasePath, l.code);
              return (
                <a
                  key={l.code}
                  href={targetLangPath}
                  className={activeLang === l.code ? 'on' : ''}
                  onClick={(e) => handleLinkClick(e, targetLangPath)}
                >
                  {l.label}
                </a>
              );
            })}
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
        {navConfig.mobile.map((item) => {
          const fullPath = buildLangPath(item.base, activeLang);
          const isActive = currentBasePath === item.base;
          return (
            <a
              key={item.base}
              href={fullPath}
              className={isActive ? 'active' : ''}
              onClick={(e) => handleLinkClick(e, fullPath)}
            >
              {item.label}
            </a>
          );
        })}
        <div className="lang-row">
          {LANGS.map((l) => {
            const targetLangPath = buildLangPath(currentBasePath, l.code);
            return (
              <a
                key={l.code}
                href={targetLangPath}
                className={activeLang === l.code ? 'on' : ''}
                onClick={(e) => handleLinkClick(e, targetLangPath)}
              >
                {l.label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
