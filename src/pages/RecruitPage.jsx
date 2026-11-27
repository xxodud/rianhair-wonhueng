import React, { useEffect } from 'react';
import { assetUrl, PHONE_DISPLAY, PHONE_HREF } from '../data/siteData';
import { UI_LABELS, RECRUIT_I18N, buildLangPath } from '../data/i18nData';

export default function RecruitPage({ lang = 'ko', onNavigate }) {
  const ui = UI_LABELS[lang] || UI_LABELS.ko;
  const rec = RECRUIT_I18N[lang] || RECRUIT_I18N.ko;

  useEffect(() => {
    document.title = rec.metaTitle;
  }, [rec]);

  const handleNav = (e, basePath) => {
    e.preventDefault();
    onNavigate(buildLangPath(basePath, lang));
  };

  return (
    <main>
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">Recruit</div>
          <h1>{rec.title}</h1>
          <p>{rec.desc}</p>
          <nav className="breadcrumb" aria-label="현재 위치">
            <a href={buildLangPath('/', lang)} onClick={(e) => handleNav(e, '/')}>
              {ui.homeBreadcrumb}
            </a>
            <span className="sep">/</span>
            <span>{rec.breadcrumb}</span>
          </nav>
        </div>
      </div>

      {/* Why RIAHN */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Why RIAHN</div>
            <h2>{rec.whyTitle}</h2>
            <p>{rec.whyDesc}</p>
          </div>
          <div className="card-grid cols-3">
            {rec.benefits.map((b) => (
              <article key={b.step} className="card recruit-benefit">
                <div className="card-body">
                  <div className="step">{b.step}</div>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Positions */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Positions</div>
            <h2>{rec.posTitle}</h2>
            <p>{rec.posDesc}</p>
          </div>

          <div className="recruit-post">
            <div className="recruit-post-title">
              <h3>{rec.designerRole}</h3>
              <span>DESIGNER</span>
            </div>
            <table className="price-table recruit-table">
              <thead>
                <tr>
                  <th>{rec.thItem}</th>
                  <th>{rec.thContent}</th>
                </tr>
              </thead>
              <tbody>
                {rec.designerRows.map(([k, v], idx) => (
                  <tr key={idx}>
                    <td>{k}</td>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="recruit-post">
            <div className="recruit-post-title">
              <h3>{rec.partnerRole}</h3>
              <span>PARTNER</span>
            </div>
            <table className="price-table recruit-table">
              <thead>
                <tr>
                  <th>{rec.thItem}</th>
                  <th>{rec.thContent}</th>
                </tr>
              </thead>
              <tbody>
                {rec.partnerRows.map(([k, v], idx) => (
                  <tr key={idx}>
                    <td>{k}</td>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Education & Who We Want */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap recruit-box">
          <div className="sec-head">
            <div className="eyebrow">Education</div>
            <h2>{rec.eduTitle}</h2>
          </div>
          <p className="recruit-lead">{rec.eduLead}</p>
          <div className="recommend-box">
            <h3>{rec.eduBoxTitle}</h3>
            <ul>
              {rec.eduList.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="sec-head" style={{ marginTop: '56px' }}>
            <div className="eyebrow">Who We Want</div>
            <h2>{rec.whoTitle}</h2>
          </div>
          <div className="recommend-box">
            <h3>{rec.whoBoxTitle}</h3>
            <ul>
              {rec.whoList.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Workplace */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Workplace</div>
            <h2>{rec.workplaceTitle}</h2>
            <p>{rec.workplaceDesc}</p>
          </div>
          <div className="service-photos">
            <img
              src={assetUrl('/images/store-1.jpg')}
              alt="리안헤어 원흥역점 매장 외관"
              width="800"
              height="600"
              loading="lazy"
            />
            <img
              src={assetUrl('/images/store-2.jpg')}
              alt="리안헤어 원흥역점 매장 내부 시술 공간"
              width="800"
              height="600"
              loading="lazy"
            />
            <img
              src={assetUrl('/images/store-3.jpg')}
              alt="리안헤어 원흥역점 매장 내부 인테리어"
              width="800"
              height="600"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Apply */}
      <div className="service-cta">
        <div className="wrap">
          <div className="sec-head" style={{ marginBottom: '18px' }}>
            <div className="eyebrow">Apply</div>
            <h2>{rec.applyTitle}</h2>
            <p>{rec.applyDesc}</p>
          </div>

          <div className="recruit-contact">
            <div className="label">{rec.contactLabel}</div>
            <a className="tel" href={PHONE_HREF}>
              {PHONE_DISPLAY}
            </a>
            <div className="doc">{rec.docText}</div>
          </div>

          <div className="recruit-cta-btns">
            <a className="btn btn-recruit" href={PHONE_HREF}>
              {rec.callApplyBtn}
            </a>
          </div>
        </div>
      </div>

      <div className="recruit-loc">
        {rec.locPrefix}
        <a
          href={buildLangPath('/location/', lang)}
          onClick={(e) => handleNav(e, '/location/')}
        >
          {rec.locLink}
        </a>
        {rec.locSuffix}
      </div>
    </main>
  );
}
