import React, { useEffect } from 'react';
import { DESIGNERS } from '../data/siteData';
import BookingBanner from '../components/BookingBanner';

export default function DesignersPage({ onNavigate, onOpenPortfolio }) {
  useEffect(() => {
    document.title = '원흥역 미용실 디자이너 소개 | 리안헤어 원흥역점';
  }, []);

  const handleNav = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main>
      {/* Page Head (PDF Page 10) */}
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">Designers</div>
          <h1>디자이너</h1>
          <p>
            풍부한 경험의 디자이너들이 상담부터 마무리까지 1:1로 책임 시술합니다.
          </p>
          <nav className="breadcrumb" aria-label="현재 위치">
            <a href="/" onClick={(e) => handleNav(e, '/')}>
              홈
            </a>
            <span className="sep">/</span>
            <span>디자이너 소개</span>
          </nav>
        </div>
      </div>

      {/* Designers Grid */}
      <section>
        <div className="wrap">
          <div className="designer-grid">
            {DESIGNERS.map((d) => (
              <article key={d.id} id={d.id} className="designer-card">
                <img
                  src={d.img}
                  alt={d.alt}
                  width="533"
                  height="800"
                  loading="lazy"
                />
                <div className="designer-body">
                  <div className="role">{d.role}</div>
                  <h3>
                    {d.name} <small>{d.title}</small>
                  </h3>
                  <div className="field">
                    {d.fieldDesignersPage || d.field}
                  </div>
                  <p>{d.desc}</p>
                  {d.promo && <div className="promo">{d.promo}</div>}
                  {d.promoNote && (
                    <div className="promo-note">{d.promoNote}</div>
                  )}

                  {d.portfolio && d.portfolio.length > 0 && (
                    <div className="pf">
                      <div className="pf-head">
                        <span className="pf-title">
                          PORTFOLIO <b>{d.portfolio.length}</b>
                        </span>
                        <button
                          type="button"
                          className="pf-all"
                          onClick={() =>
                            onOpenPortfolio(
                              d.portfolio,
                              0,
                              `${d.name} ${d.title} 포트폴리오`
                            )
                          }
                        >
                          전체 보기
                        </button>
                      </div>
                      <ul className="pf-row">
                        {d.portfolio.slice(0, 3).map((pfItem, idx) => (
                          <li key={pfItem.id}>
                            <a
                              href={pfItem.full}
                              className="pf-item"
                              onClick={(e) => {
                                e.preventDefault();
                                onOpenPortfolio(
                                  d.portfolio,
                                  idx,
                                  `${d.name} ${d.title} 포트폴리오`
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
                              <span className="pf-zoom">크게 보기</span>
                            </a>
                            <div className="pf-menu">{pfItem.style}</div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Designer Table (PDF Page 12) */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: '760px' }}>
          <div className="sec-head">
            <div className="eyebrow">Guide</div>
            <h2>시술별 추천 디자이너</h2>
          </div>
          <table className="price-table">
            <thead>
              <tr>
                <th>원하시는 시술</th>
                <th>추천 디자이너</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span className="name">가르마펌 · 레이어드컷 · 아이롱펌</span>
                </td>
                <td className="price">서현 실장</td>
              </tr>
              <tr>
                <td>
                  <span className="name">
                    허쉬펌 · 그레이스펌 · 디자인 염색컬러 · 퍼스널 컨설팅전문
                  </span>
                </td>
                <td className="price">공주 원장</td>
              </tr>
              <tr>
                <td>
                  <span className="name">퍼스널 염색 · 새치커버 · 남성컷 · 다운펌</span>
                </td>
                <td className="price">매력 부원장</td>
              </tr>
              <tr>
                <td>
                  <span className="name">매직과 볼륨매직 · 퍼스널케어</span>
                </td>
                <td className="price">윤빈 디자이너</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <BookingBanner />
    </main>
  );
}
