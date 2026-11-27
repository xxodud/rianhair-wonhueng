import React, { useEffect } from 'react';
import { BOOKING_URL, FAQS } from '../data/siteData';

export default function ServicePage({ pageData, onNavigate, onOpenPortfolio }) {
  useEffect(() => {
    if (pageData?.metaTitle) {
      document.title = pageData.metaTitle;
    }
  }, [pageData]);

  if (!pageData) return null;

  const handleNav = (e, path) => {
    e.preventDefault();
    onNavigate(path);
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
            <a href="/" onClick={(e) => handleNav(e, '/')}>
              홈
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
            <h2>가격 및 소요시간</h2>
            <p>썸네일 사진을 누르시면 시술 결과를 크게 보실 수 있습니다.</p>
          </div>

          <table className="price-table">
            <thead>
              <tr>
                <th>시술명</th>
                <th>가격 · 소요시간</th>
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
                                      `${row.name} 시술 사진`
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
                                  <span className="pf-zoom">크게</span>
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
                                      `${row.name} 시술 사진`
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
            네이버 예약하기
          </a>
        </div>
      </div>

      {/* Mini FAQ Preview */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">FAQ</div>
            <h2>자주 묻는 질문</h2>
          </div>
          <div className="faq-list">
            {FAQS.slice(0, 4).map((faq, idx) => (
              <details key={idx}>
                <summary>{faq.q}</summary>
                <div className="faq-a">{faq.a}</div>
              </details>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: '24px' }}>
            <a
              href="/faq/"
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--accent-dark)',
                borderBottom: '1px solid var(--accent)',
              }}
              onClick={(e) => handleNav(e, '/faq/')}
            >
              전체 FAQ 보기 →
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
