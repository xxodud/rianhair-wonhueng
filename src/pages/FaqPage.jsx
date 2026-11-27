import React, { useEffect } from 'react';
import { UI_LABELS, FAQS_I18N, buildLangPath } from '../data/i18nData';
import BookingBanner from '../components/BookingBanner';

export default function FaqPage({ lang = 'ko', onNavigate }) {
  const ui = UI_LABELS[lang] || UI_LABELS.ko;
  const faqs = FAQS_I18N[lang] || FAQS_I18N.ko;

  useEffect(() => {
    document.title = `${ui.faqTitle} | ${ui.locStoreName}`;
  }, [ui]);

  const handleNav = (e, basePath) => {
    e.preventDefault();
    onNavigate(buildLangPath(basePath, lang));
  };

  return (
    <main>
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">FAQ</div>
          <h1>{ui.faqTitle}</h1>
          <p>{ui.faqPageDesc}</p>
          <nav className="breadcrumb" aria-label="현재 위치">
            <a href={buildLangPath('/', lang)} onClick={(e) => handleNav(e, '/')}>
              {ui.homeBreadcrumb}
            </a>
            <span className="sep">/</span>
            <span>{ui.faqTitle}</span>
          </nav>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <details key={idx} open={idx === 0}>
                <summary>{faq.q}</summary>
                <div className="faq-a">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <BookingBanner
        lang={lang}
        titleLine1={ui.faqBanner1}
        titleLine2={ui.faqBanner2}
      />
    </main>
  );
}
