import React, { useEffect } from 'react';
import { NAVER_PLACE_URL, BOOKING_URL } from '../data/siteData';
import {
  UI_LABELS,
  GALLERY_FIGURES_I18N,
  GALLERY_CATEGORIES_I18N,
  buildLangPath,
} from '../data/i18nData';

export default function GalleryPage({
  lang = 'ko',
  onNavigate,
  onOpenPortfolio,
}) {
  const ui = UI_LABELS[lang] || UI_LABELS.ko;
  const figures = GALLERY_FIGURES_I18N[lang] || GALLERY_FIGURES_I18N.ko;
  const categories = GALLERY_CATEGORIES_I18N[lang] || GALLERY_CATEGORIES_I18N.ko;

  useEffect(() => {
    document.title = `${ui.galleryTitle} | ${ui.locStoreName}`;
  }, [ui]);

  const handleNav = (e, basePath) => {
    e.preventDefault();
    onNavigate(buildLangPath(basePath, lang));
  };

  return (
    <main>
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">Gallery</div>
          <h1>{ui.galleryTitle}</h1>
          <p>{ui.galleryDesc}</p>
          <nav className="breadcrumb" aria-label="현재 위치">
            <a href={buildLangPath('/', lang)} onClick={(e) => handleNav(e, '/')}>
              {ui.homeBreadcrumb}
            </a>
            <span className="sep">/</span>
            <span>{ui.galleryBreadcrumb}</span>
          </nav>
        </div>
      </div>

      {/* Main Gallery Grid */}
      <section>
        <div className="wrap">
          <div className="gallery-grid">
            {figures.map((fig, idx) => (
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

          <div className="gallery-links">
            <a href={NAVER_PLACE_URL} target="_blank" rel="noopener noreferrer">
              {ui.naverPlaceReview}
            </a>
          </div>
        </div>
      </section>

      {/* Styles by Category */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Styles</div>
            <h2>{ui.stylesByCat}</h2>
          </div>

          {categories.map((cat) => (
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
                            `${cat.title}`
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
                        <span className="pf-zoom">{ui.zoomFull}</span>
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
          <p>{ui.galleryCtaDesc}</p>
          <a
            className="btn btn-wood"
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ui.galleryCtaBtn}
          </a>
        </div>
      </div>
    </main>
  );
}
