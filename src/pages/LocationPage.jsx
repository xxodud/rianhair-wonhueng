import React, { useEffect } from 'react';
import { PHONE_DISPLAY, PHONE_HREF, NAVER_PLACE_URL, assetUrl } from '../data/siteData';
import BookingBanner from '../components/BookingBanner';

export default function LocationPage({ onNavigate }) {
  useEffect(() => {
    document.title = '오시는 길 · 원흥역 1번 출구 도보 3분 | 리안헤어 원흥역점';
  }, []);

  const handleNav = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main>
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">Location</div>
          <h1>오시는 길</h1>
          <p>
            3호선 원흥역 1번 출구 도보 3분, 센트럴푸르지오 상가 B동 218,219호입니다.
          </p>
          <nav className="breadcrumb" aria-label="현재 위치">
            <a href="/" onClick={(e) => handleNav(e, '/')}>
              홈
            </a>
            <span className="sep">/</span>
            <span>오시는 길</span>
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
                  title="리안헤어 원흥역점 위치 지도"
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
                      리안헤어 원흥역점
                    </strong>{' '}
                    <span style={{ color: 'var(--ink-soft)', marginLeft: '6px' }}>
                      경기 고양시 덕양구 원흥 5로 25 센트럴푸르지오 상가 B동 218,219호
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
                    길찾기 →
                  </a>
                </div>
              </div>

              <div className="map-links">
                <a
                  href={NAVER_PLACE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  네이버지도 길찾기
                </a>
                <a
                  href="https://map.kakao.com/link/search/%EB%A6%AC%EC%95%88%ED%97%A4%EC%96%B4%20%EC%9B%90%ED%9D%A5%EC%97%AD%EC%A0%90"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  카카오맵 길찾기
                </a>
                <a
                  href="https://maps.google.com/maps?q=37.6490495,126.8758822&z=17"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  구글맵 Google Maps
                </a>
              </div>
            </div>

            {/* Right Info Column (PDF Page 17, 18) */}
            <div>
              <ul className="loc-info">
                <li>
                  <b>주소</b>
                  <span>
                    경기 고양시 덕양구 원흥 5로 25 센트럴푸르지오 상가 B동 218,219호
                  </span>
                </li>
                <li>
                  <b>전화</b>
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
                  <b>지하철</b>
                  <span>3호선 원흥역 1번 출구 도보 3분</span>
                </li>
                <li>
                  <b>주차</b>
                  <span>
                    상가 주차장 이용 가능 (무료주차 최대 5시간 지원)
                    <br />
                    · 지하 주차장: 왼쪽 끝 B동 엘리베이터 이용
                    <br />· 지상주차장: 3번 게이트(중앙광장)로 나온 뒤 왼쪽 코너를
                    지나 상가 입구(아케이드) 엘리베이터 이용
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
                  영업시간 (365일 연중무휴)
                </b>
                <table>
                  <tbody>
                    <tr>
                      <td>월요일</td>
                      <td>10:00 – 20:00</td>
                    </tr>
                    <tr>
                      <td>화요일</td>
                      <td>10:00 – 20:00</td>
                    </tr>
                    <tr>
                      <td>수요일</td>
                      <td>10:00 – 20:00</td>
                    </tr>
                    <tr>
                      <td>목요일</td>
                      <td>10:00 – 20:00</td>
                    </tr>
                    <tr>
                      <td>금요일</td>
                      <td>10:00 – 20:00</td>
                    </tr>
                    <tr>
                      <td>토요일</td>
                      <td>10:00 – 20:00</td>
                    </tr>
                    <tr>
                      <td>일요일</td>
                      <td>10:00 – 20:00</td>
                    </tr>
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
            <h2>매장 찾아오기</h2>
            <p>
              원흥역 1번 출구 도보 3분, 원흥 센트럴푸르지오 상가 B동 2층(218, 219호)입니다.
            </p>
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

      <BookingBanner
        subtext="365일 연중무휴 · 영업시간 10:00 – 20:00 · 원흥역 1번 출구 도보 3분"
      />
    </main>
  );
}
