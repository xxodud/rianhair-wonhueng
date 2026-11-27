import React, { useEffect } from 'react';
import { PHONE_DISPLAY, PHONE_HREF, NAVER_PLACE_URL, assetUrl } from '../data/siteData';
import { UI_LABELS, buildLangPath } from '../data/i18nData';
import BookingBanner from '../components/BookingBanner';

export default function LocationPage({ lang = 'ko', onNavigate }) {
  const ui = UI_LABELS[lang] || UI_LABELS.ko;

  useEffect(() => {
    document.title = `${ui.locTitle} | ${ui.locStoreName}`;
  }, [ui]);

  const handleNav = (e, basePath) => {
    e.preventDefault();
    onNavigate(buildLangPath(basePath, lang));
  };

  return (
    <main>
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">Location</div>
          <h1>{ui.locTitle}</h1>
          <p>{ui.locDesc}</p>
          <nav className="breadcrumb" aria-label="현재 위치">
            <a href={buildLangPath('/', lang)} onClick={(e) => handleNav(e, '/')}>
              {ui.homeBreadcrumb}
            </a>
            <span className="sep">/</span>
            <span>{ui.locTitle}</span>
          </nav>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="loc-grid">
            {/* Left Map Column */}
            <div>
              <div className="map-kakao">
                <iframe
                  title={ui.locStoreName}
                  className="map-frame"
                  src="https://maps.google.com/maps?q=37.6490495,126.8758822&z=16&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div
                  style={{
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: '1px solid var(--line-soft)',
                    fontSize: '13px',
                  }}
                >
                  <div>
                    <strong style={{ color: 'var(--ink)' }}>
                      {ui.locStoreName}
                    </strong>{' '}
                    <span style={{ color: 'var(--ink-soft)', marginLeft: '6px' }}>
                      {ui.locAddress}
                    </span>
                  </div>
                  <a
                    href={NAVER_PLACE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: 'var(--accent-dark)',
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {ui.directionsBtn}
                  </a>
                </div>
              </div>

              <div className="map-links">
                <a
                  href={NAVER_PLACE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.naverMapBtn}
                </a>
                <a
                  href="https://map.kakao.com/link/search/%EB%A6%AC%EC%95%88%ED%97%A4%EC%96%B4%20%EC%9B%90%ED%9D%A5%EC%97%AD%EC%A0%90"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.kakaoMapBtn}
                </a>
                <a
                  href="https://maps.google.com/maps?q=37.6490495,126.8758822&z=17"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.googleMapBtn}
                </a>
              </div>
            </div>

            {/* Right Info Column */}
            <div>
              <ul className="loc-info">
                <li>
                  <b>{ui.lblAddress}</b>
                  <span>{ui.locAddress}</span>
                </li>
                <li>
                  <b>{ui.lblPhone}</b>
                  <span>
                    <a
                      href={PHONE_HREF}
                      style={{
                        color: 'var(--accent-dark)',
                        fontWeight: 700,
                        borderBottom: '1px solid var(--accent)',
                      }}
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </span>
                </li>
                <li>
                  <b>{ui.lblSubway}</b>
                  <span>{ui.valSubway}</span>
                </li>
                <li>
                  <b>{ui.lblParking}</b>
                  <span>
                    {ui.valParking1}
                    <br />
                    {ui.valParking2}
                    <br />
                    {ui.valParking3}
                  </span>
                </li>
              </ul>

              <div className="loc-hours">
                <b
                  style={{
                    display: 'block',
                    color: 'var(--accent-dark)',
                    marginBottom: '8px',
                    fontSize: '15px',
                  }}
                >
                  {ui.lblHours}
                </b>
                <table>
                  <tbody>
                    {ui.days.map((dayName) => (
                      <tr key={dayName}>
                        <td>{dayName}</td>
                        <td>10:00 – 20:00</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Photos Section */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Store</div>
            <h2>{ui.storeFindTitle}</h2>
            <p>{ui.storeFindDesc}</p>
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

      <BookingBanner lang={lang} />
    </main>
  );
}
