import React from 'react';
import {
  assetUrl,
  PHONE_DISPLAY,
  PHONE_HREF,
  NAVER_PLACE_URL,
} from '../data/siteData';

const FOOTER_LINKS = [
  { label: '커트', path: '/cut/' },
  { label: '펌', path: '/perm/' },
  { label: '염색', path: '/color/' },
  { label: '클리닉', path: '/clinic/' },
  { label: '디자이너', path: '/designers/' },
  { label: '갤러리', path: '/gallery/' },
  { label: 'FAQ', path: '/faq/' },
  { label: '오시는길', path: '/location/' },
];

export default function Footer({ onNavigate }) {
  const handleNav = (e, path) => {
    e.preventDefault();
    onNavigate(path);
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
            <span>RIAHN HAIR 원흥역점</span>
          </div>
          {/* PDF Page 19 */}
          <p style={{ marginTop: '12px' }}>
            경기 고양시 덕양구 원흥 5로 25 센트럴푸르지오상가 B동 218,219호
            <br />
            전화{' '}
            <a
              href={PHONE_HREF}
              style={{ color: '#fff', fontWeight: 600 }}
            >
              {PHONE_DISPLAY}
            </a>{' '}
            · 365일 연중무휴 · 영업시간 10:00 – 20:00 · 원흥역 1번출구 도보 3분
          </p>
          <nav className="footer-nav" style={{ marginTop: '14px' }} aria-label="푸터 메뉴">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNav(e, item.path)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-right">
          {/* PDF Page 19: 인스타그램, 유튜브, 네이버 블로그는 지워주세요 -> 네이버 플레이스만 유지 */}
          <div className="footer-sns">
            <a href={NAVER_PLACE_URL} target="_blank" rel="noopener noreferrer">
              네이버 플레이스
            </a>
          </div>
          {/* PDF Page 20 */}
          <div className="biz" style={{ marginTop: '18px' }}>
            상호: 리안헤어 원흥역점 · 대표: 김현이
            <br />
            소재지: 경기 고양시 덕양구 원흥 5로 25 센트럴푸르지오상가 B동 218,219호
            <br />
            사업자등록번호: 223-07-37623 · 전화{' '}
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a> · 이메일{' '}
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
