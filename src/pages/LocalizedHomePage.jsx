import React, { useEffect } from 'react';
import {
  assetUrl,
  BOOKING_URL,
  LOCALIZED_CONTENT,
} from '../data/siteData';
import { DESIGNERS_I18N, buildLangPath } from '../data/i18nData';
import BookingBanner from '../components/BookingBanner';

export default function LocalizedHomePage({ lang = 'en', onNavigate }) {
  const data = LOCALIZED_CONTENT[lang] || LOCALIZED_CONTENT.en;
  const designers = DESIGNERS_I18N[lang] || DESIGNERS_I18N.en;

  useEffect(() => {
    document.title = data.metaTitle;
  }, [data]);

  const handleNav = (e, basePath) => {
    e.preventDefault();
    onNavigate(buildLangPath(basePath, lang));
  };

  return (
    <main>
      <section className="hero" style={{ padding: 0 }}>
        <video
          id="heroVideo"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={assetUrl('/images/hero-poster.jpg')}
          aria-label="RIAHN Hair Wonheung Station video"
        >
          <source src={assetUrl('/images/hero.mp4')} type="video/mp4" />
        </video>
        <div className="hero-text">
          <div className="eyebrow">{data.hero.eyebrow}</div>
          <h1>
            {data.hero.h1Line1}
            <br />
            {data.hero.h1Line2}
          </h1>
          <p>{data.hero.desc}</p>
          <div className="hero-cta">
            <a
              className="btn btn-wood"
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {data.hero.ctaBook}
            </a>
            <a className="btn btn-outline-light" href="#services">
              {data.hero.ctaServices}
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap home-about">
          <div className="sec-head" style={{ marginBottom: '20px' }}>
            <div className="eyebrow">{data.about.eyebrow}</div>
          </div>
          <h2>
            {data.about.h2Prefix} <em>{data.about.h2Highlight}</em>
          </h2>
          <p>{data.about.p1}</p>
          <p>{data.about.p2}</p>
          <a
            className="more"
            href={buildLangPath('/location/', lang)}
            onClick={(e) => handleNav(e, '/location/')}
          >
            {data.about.more}
          </a>
        </div>
      </section>

      <section id="services" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">{data.servicesHead.eyebrow}</div>
            <h2>{data.servicesHead.h2}</h2>
            <p>{data.servicesHead.p}</p>
          </div>
          <div className="card-grid cols-4">
            {data.services.map((svc) => {
              const target = buildLangPath(svc.path, lang);
              return (
                <a
                  key={svc.path}
                  href={target}
                  className="card"
                  onClick={(e) => handleNav(e, svc.path)}
                >
                  <img
                    src={svc.img}
                    alt={svc.title}
                    width="1000"
                    height="750"
                    loading="lazy"
                  />
                  <div className="card-body">
                    <div className="tag">{svc.tag}</div>
                    <h3>{svc.title}</h3>
                    <p>{svc.desc}</p>
                    <div className="from">{svc.from}</div>
                    <span className="more">{svc.more}</span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section
        style={{
          background: 'var(--bg-card)',
          borderTop: '1px solid var(--line-soft)',
          borderBottom: '1px solid var(--line-soft)',
        }}
      >
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">{data.designersHead.eyebrow}</div>
            <h2>{data.designersHead.h2}</h2>
            <p>{data.designersHead.p}</p>
          </div>
          <div className="designer-grid">
            {designers.map((d) => (
              <article key={d.id} className="designer-card">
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
                  <div className="field">{d.field}</div>
                </div>
              </article>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: '28px' }}>
            <a
              className="btn btn-outline"
              href={buildLangPath('/designers/', lang)}
              onClick={(e) => handleNav(e, '/designers/')}
            >
              {data.designersHead.allBtn}
            </a>
          </p>
        </div>
      </section>

      <BookingBanner
        lang={lang}
        titleLine1={data.ctaBanner.h2Line1}
        titleLine2={data.ctaBanner.h2Line2}
        subtext={data.ctaBanner.p}
        bookLabel={data.ctaBanner.bookBtn}
        callLabel={data.ctaBanner.callBtn}
      />
    </main>
  );
}
