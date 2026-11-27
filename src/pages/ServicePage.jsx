import React, { useEffect } from 'react';
import { BOOKING_URL } from '../data/siteData';
import { UI_LABELS, FAQS_I18N, buildLangPath } from '../data/i18nData';

export default function ServicePage({
  pageData,
  lang = 'ko',
  onNavigate,
  onOpenPortfolio,
}) {
  const ui = UI_LABELS[lang] || UI_LABELS.ko;
  const faqs = FAQS_I18N[lang] || FAQS_I18N.ko;

  useEffect(() => {
    if (pageData?.metaTitle) {
      document.title = pageData.metaTitle;
    }
  }, [pageData]);

  if (!pageData) return null;

  const handleNav = (e, basePath) => {
    e.preventDefault();
    onNavigate(buildLangPath(basePath, lang));
  };

  return (
    <main>
      {/* Page Head */}
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">{pageData.eyebrow}</div>
          <h1>{pageData.title}</h1>
          <p>{pageData.desc}</p>
          <nav className="breadcrumb" aria-label="현재 위치">
            <a href={buildLangPath('/', lang)} onClick={(e) => handleNav(e, '/')}>
              {ui.homeBreadcrumb}
            </a>
            <span className="sep">/</span>
            <span>{pageData.breadcrumb}</span>
          </nav>
        </div>
      </div>

      {/* Service Intro & Recommend Box */}
      <section>
        <div className="wrap">
          <div className="service-intro">
            <img
              src={pageData.introImg}
              alt={pageData.introImgAlt}
              width="1000"
              height="750"
            />
            <div>
              <h2
                dangerouslySetInnerHTML={{ __html: pageData.introTitleHtml }}
              />
              {pageData.introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <div className="recommend-box">
                <h3>{pageData.recommendTitle}</h3>
                <ul>
                  {pageData.recommends.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Price Table Section */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Price</div>
            <h2>{ui.priceSectionTitle}</h2>
            <p>{ui.priceSectionDesc}</p>
          </div>

          <table className="price-table">
            <thead>
              <tr>
                <th>{ui.thService}</th>
                <th>{ui.thPriceTime}</th>
              </tr>
            </thead>
            <tbody>
              {pageData.priceRows.map((row, rIdx) => {
                const visibleItems = row.portfolio ? row.portfolio.slice(0, 3) : [];
                const extraCount =
                  row.portfolio && row.portfolio.length > 3
                    ? row.portfolio.length - 3
                    : 0;

                return (
                  <tr key={rIdx}>
                    <td>
                      <span className="name">{row.name}</span>
                      <span className="desc">{row.desc}</span>
                      {row.portfolio && row.portfolio.length > 0 && (
                        <div className="pf pf-inline">
                          <ul className="menu-pf">
                            {visibleItems.map((pfItem, pIdx) => (
                              <li key={pfItem.id}>
                                <a
                                  href={pfItem.full}
                                  className="pf-item"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    onOpenPortfolio(
                                      row.portfolio,
                                      pIdx,
                                      `${row.name}`
                                    );
                                  }}
                                >
                                  <img
                                    src={pfItem.thumb}
                                    alt={pfItem.alt}
                                    width="480"
                                    height="600"
                                    loading="lazy"
                                  />
                                  <span className="pf-zoom">{ui.zoomShort}</span>
                                </a>
                              </li>
                            ))}
                            {extraCount > 0 && (
                              <li className="pf-more-li">
                                <button
                                  type="button"
                                  className="pf-more"
                                  onClick={() =>
                                    onOpenPortfolio(
                                      row.portfolio,
                                      3,
                                      `${row.name}`
                                    )
                                  }
                                >
                                  +{extraCount}
                                </button>
                              </li>
                            )}
                          </ul>
                        </div>
                      )}
                    </td>
                    <td className="price">
                      {row.price}
                      <span className="time">{row.time}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <ul className="price-note">
            {pageData.priceNotes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Service Photos */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="service-photos">
            {pageData.photos.map((ph, idx) => (
              <img
                key={idx}
                src={ph.src}
                alt={ph.alt}
                width="1000"
                height="750"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Service CTA */}
      <div className="service-cta">
        <div className="wrap">
          <h2 style={{ fontSize: 'clamp(19px, 4vw, 24px)', marginBottom: '8px' }}>
            {pageData.ctaTitle}
          </h2>
          <p>{pageData.ctaDesc}</p>
          <a
            className="btn btn-wood"
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ui.bookOnNaver}
          </a>
        </div>
      </div>

      {/* Mini FAQ Preview */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">FAQ</div>
            <h2>{ui.faqTitle}</h2>
          </div>
          <div className="faq-list">
            {faqs.slice(0, 4).map((faq, idx) => (
              <details key={idx}>
                <summary>{faq.q}</summary>
                <div className="faq-a">{faq.a}</div>
              </details>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: '24px' }}>
            <a
              href={buildLangPath('/faq/', lang)}
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--accent-dark)',
                borderBottom: '1px solid var(--accent)',
              }}
              onClick={(e) => handleNav(e, '/faq/')}
            >
              {ui.viewAllFaq}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
