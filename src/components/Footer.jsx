import React from 'react';
import {
  assetUrl,
  PHONE_DISPLAY,
  PHONE_HREF,
  NAVER_PLACE_URL,
} from '../data/siteData';
import { UI_LABELS, buildLangPath } from '../data/i18nData';

const FOOTER_NAV = {
  ko: [
    { label: '커트', base: '/cut/' },
    { label: '펌', base: '/perm/' },
    { label: '염색', base: '/color/' },
    { label: '클리닉', base: '/clinic/' },
    { label: '디자이너', base: '/designers/' },
    { label: '갤러리', base: '/gallery/' },
    { label: 'FAQ', base: '/faq/' },
    { label: '오시는길', base: '/location/' },
  ],
  en: [
    { label: 'Cut', base: '/cut/' },
    { label: 'Perm', base: '/perm/' },
    { label: 'Color', base: '/color/' },
    { label: 'Clinic', base: '/clinic/' },
    { label: 'Stylists', base: '/designers/' },
    { label: 'Gallery', base: '/gallery/' },
    { label: 'FAQ', base: '/faq/' },
    { label: 'Location', base: '/location/' },
  ],
  ja: [
    { label: 'カット', base: '/cut/' },
    { label: 'パーマ', base: '/perm/' },
    { label: 'カラー', base: '/color/' },
    { label: 'クリニック', base: '/clinic/' },
    { label: 'スタイリスト', base: '/designers/' },
    { label: 'ギャラリー', base: '/gallery/' },
    { label: 'FAQ', base: '/faq/' },
    { label: 'アクセス', base: '/location/' },
  ],
  zh: [
    { label: '剪发', base: '/cut/' },
    { label: '烫发', base: '/perm/' },
    { label: '染发', base: '/color/' },
    { label: '护理', base: '/clinic/' },
    { label: '发型师', base: '/designers/' },
    { label: '作品集', base: '/gallery/' },
    { label: 'FAQ', base: '/faq/' },
    { label: '到店路线', base: '/location/' },
  ],
};

export default function Footer({ lang = 'ko', onNavigate }) {
  const ui = UI_LABELS[lang] || UI_LABELS.ko;
  const links = FOOTER_NAV[lang] || FOOTER_NAV.ko;

  const handleNav = (e, basePath) => {
    e.preventDefault();
    onNavigate(buildLangPath(basePath, lang));
  };

  return (
    <footer>
      <div className="wrap footer-inner">
        <div>
          <div className="footer-brand">
            <img
              src={assetUrl('/images/logo.png')}
              alt="RIAHN 로고"
              width="600"
              height="215"
              loading="lazy"
            />
            <span>{ui.footerBrand}</span>
          </div>
          <p style={{ marginTop: '12px' }}>
            {ui.locAddress}
            <br />
            {ui.lblPhone}{' '}
            <a
              href={PHONE_HREF}
              style={{ color: '#fff', fontWeight: 600 }}
            >
              {PHONE_DISPLAY}
            </a>{' '}
            · {ui.footerHours}
          </p>
          <nav className="footer-nav" style={{ marginTop: '14px' }} aria-label="푸터 메뉴">
            {links.map((item) => {
              const target = buildLangPath(item.base, lang);
              return (
                <a
                  key={item.base}
                  href={target}
                  onClick={(e) => handleNav(e, item.base)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="footer-right">
          <div className="footer-sns">
            <a href={NAVER_PLACE_URL} target="_blank" rel="noopener noreferrer">
              {ui.footerNaverPlace}
            </a>
          </div>
          <div className="biz" style={{ marginTop: '18px' }}>
            {ui.footerBiz1}
            <br />
            {ui.footerBiz2}
            <br />
            {ui.footerBiz3Prefix}
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            {ui.footerBiz3Email}
            <a href="mailto:gong_ju0902@naver.com">gong_ju0902@naver.com</a>
          </div>
          <div className="copy" style={{ marginTop: '8px' }}>
            © RIAHN Hair Wonheung Station. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
