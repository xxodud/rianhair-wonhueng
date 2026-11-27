import React, { useEffect } from 'react';
import {
  GALLERY_FIGURES,
  GALLERY_CATEGORIES,
  NAVER_PLACE_URL,
  BOOKING_URL,
} from '../data/siteData';

export default function GalleryPage({ onNavigate, onOpenPortfolio }) {
  useEffect(() => {
    document.title = '원흥역 헤어 스타일 갤러리 | 리안헤어 원흥역점';
  }, []);

  const handleNav = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main>
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">Gallery</div>
          <h1>시술 갤러리</h1>
          <p>
            리안헤어 원흥역점의 시술 결과와 매장 공간입니다. 최신 스타일과 생생한 후기는
            네이버 플레이스에서 확인하실 수 있습니다.
          </p>
          <nav className="breadcrumb" aria-label="현재 위치">
            <a href="/" onClick={(e) => handleNav(e, '/')}>
              홈
            </a>
            <span className="sep">/</span>
            <span>갤러리</span>
          </nav>
        </div>
      </div>

      {/* Main Gallery Grid */}
      <section>
        <div className="wrap">
          <div className="gallery-grid">
            {GALLERY_FIGURES.map((fig, idx) => (
              <figure key={idx}>
                <img
                  src={fig.src}
                  alt={fig.alt}
                  width="800"
                  height="800"
                  loading="lazy"
                />
                <figcaption>{fig.caption}</figcaption>
              </figure>
            ))}
          </div>

          {/* PDF Page 14: 네이버 플레이스 리뷰만 남겨주세요 */}
          <div className="gallery-links">
            <a href={NAVER_PLACE_URL} target="_blank" rel="noopener noreferrer">
              네이버 플레이스 리뷰
            </a>
          </div>
        </div>
      </section>

      {/* Styles by Category */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Styles</div>
            <h2>시술별 사진</h2>
          </div>

          {GALLERY_CATEGORIES.map((cat) => (
            <div key={cat.title}>
              <h3 className="gallery-cat">{cat.title}</h3>
              <div className="pf pf-gal">
                <ul className="pf-row pf-row-all">
                  {cat.items.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={item.full}
                        className="pf-item"
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenPortfolio(
                            cat.items,
                            idx,
                            `${cat.title} 시술 갤러리`
                          );
                        }}
                      >
                        <img
                          src={item.thumb}
                          alt={item.alt}
                          width="480"
                          height="600"
                          loading="lazy"
                        />
                        <span className="pf-zoom">크게 보기</span>
                      </a>
                      <div className="pf-menu">
                        {item.style} · {item.des} {item.desTitle}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="service-cta">
        <div className="wrap">
          <p>
            마음에 드는 스타일이 있으셨다면, 캡처해서 상담 때 보여주세요. 모발
            상태에 맞게 구현해 드립니다.
          </p>
          <a
            className="btn btn-wood"
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            스타일 상담 예약하기
          </a>
        </div>
      </div>
    </main>
  );
}
