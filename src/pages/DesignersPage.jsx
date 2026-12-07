import React, { useEffect } from 'react';
import {
  UI_LABELS,
  DESIGNERS_I18N,
  DESIGNER_GUIDE_ROWS,
  buildLangPath,
} from '../data/i18nData';
import BookingBanner from '../components/BookingBanner';

export default function DesignersPage({
  lang = 'ko',
  onNavigate,
  onOpenPortfolio,
}) {
  const ui = UI_LABELS[lang] || UI_LABELS.ko;
  const designers = DESIGNERS_I18N[lang] || DESIGNERS_I18N.ko;
  const guideRows = DESIGNER_GUIDE_ROWS[lang] || DESIGNER_GUIDE_ROWS.ko;

  useEffect(() => {
    document.title = `${ui.designersPageTitle} | ${ui.locStoreName}`;
  }, [ui]);

  const handleNav = (e, basePath) => {
    e.preventDefault();
    onNavigate(buildLangPath(basePath, lang));
  };

  return (
    <main>
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">Designers</div>
          <h1>{ui.designersPageTitle}</h1>
          <p>{ui.designersPageDesc}</p>
          <nav className="breadcrumb" aria-label="현재 위치">
            <a href={buildLangPath('/', lang)} onClick={(e) => handleNav(e, '/')}>
              {ui.homeBreadcrumb}
            </a>
            <span className="sep">/</span>
            <span>{ui.designersBreadcrumb}</span>
          </nav>
        </div>
      </div>

      {/* Designers Grid */}
      <section>
        <div className="wrap">
          <div className="designer-grid">
            {designers.map((d) => (
              <article key={d.id} id={d.id} className="designer-card">
                <img
                  src={d.img}
                  alt={d.alt}
                  width="800"
                  height="1000"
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
                              `${d.name} ${d.title}`
                            )
                          }
                        >
                          {ui.portfolioAll}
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
                                  `${d.name} ${d.title}`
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
                              <span className="pf-zoom">{ui.zoomFull}</span>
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

      {/* Recommended Designer Table */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: '760px' }}>
          <div className="sec-head">
            <div className="eyebrow">Guide</div>
            <h2>{ui.guideTitle}</h2>
          </div>
          <table className="price-table">
            <thead>
              <tr>
                <th>{ui.thWantedService}</th>
                <th>{ui.thRecDesigner}</th>
              </tr>
            </thead>
            <tbody>
              {guideRows.map((row, idx) => (
                <tr key={idx}>
                  <td>
                    <span className="name">{row.service}</span>
                  </td>
                  <td className="price">{row.designer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <BookingBanner lang={lang} />
    </main>
  );
}
