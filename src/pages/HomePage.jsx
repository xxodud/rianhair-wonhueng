import React, { useEffect, useRef } from 'react';
import {
  assetUrl,
  BOOKING_URL,
  HOME_SERVICES,
  DESIGNERS,
} from '../data/siteData';
import BookingBanner from '../components/BookingBanner';

export default function HomePage({ onNavigate }) {
  const videoRef = useRef(null);

  useEffect(() => {
    document.title = '원흥역 미용실 · 열펌 · 레이어드컷 | 리안헤어 원흥역점';
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.15 }
      );
      io.observe(video);
      return () => io.disconnect();
    } else {
      video.play().catch(() => {});
    }
  }, []);

  const handleNav = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="hero" style={{ padding: 0 }}>
        <video
          ref={videoRef}
          id="heroVideo"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={assetUrl('/images/hero-poster.jpg')}
          aria-label="리안헤어 원흥역점 브랜드 헤어 스타일 영상"
        >
          <source src={assetUrl('/images/hero.mp4')} type="video/mp4" />
        </video>
        <div className="hero-text">
          <div className="eyebrow">RIAHN HAIR WONHEUNG</div>
          <h1>
            리안헤어 원흥역점
            <br />
            원흥역 프리미엄 헤어살롱
          </h1>
          <p>
            25년 미용 전문 프랜차이즈 RIAHN. 1:1 모발·두피 진단으로
            <br />
            당신에게 최적화된 스타일을 제안합니다.
          </p>
          <div className="hero-cta">
            <a
              className="btn btn-wood"
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              네이버 예약
            </a>
            <a className="btn btn-outline-light" href="#services">
              시술 안내
            </a>
          </div>
        </div>
      </section>

      {/* About Section (PDF Page 3) */}
      <section>
        <div className="wrap home-about">
          <div className="sec-head" style={{ marginBottom: '20px' }}>
            <div className="eyebrow">About</div>
          </div>
          <h2>
            진단이 먼저인 미용실, <em>리안헤어 원흥역점</em>입니다.
          </h2>
          <p>
            원흥역 1번 출구 도보 3분 거리. 불필요한 시술 권유 없이 고객 한 분 한 분의
            모질과 두상, 평소 손질 습관까지 세심하게 진단해 가장 어울리는 스타일을
            설계합니다.
          </p>
          <p>
            섬세한 컷과 열펌,염색부터 밀본·아모스 프리미엄 케어까지 —
            원흥·도래울·삼송·원당·화정·고양동 인근에서 오래도록 만족스러운 인생 머리를
            찾으신다면 리안헤어 원흥역점을 찾아주세요.
          </p>
          <a
            className="more"
            href="/location/"
            onClick={(e) => handleNav(e, '/location/')}
          >
            오시는 길 안내 →
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Services</div>
            <h2>시술 안내</h2>
            <p>시술명을 누르시면 가격과 상세 안내를 보실 수 있습니다.</p>
          </div>
          <div className="card-grid cols-4">
            {HOME_SERVICES.map((svc) => (
              <a
                key={svc.path}
                href={svc.path}
                className="card"
                onClick={(e) => handleNav(e, svc.path)}
              >
                <img
                  src={svc.img}
                  alt={svc.alt}
                  width="1000"
                  height="750"
                  loading="lazy"
                />
                <div className="card-body">
                  <div className="tag">{svc.tag}</div>
                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>
                  <div className="from">{svc.from}</div>
                  <span className="more">자세히 보기 →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Designers Section (PDF Page 10) */}
      <section
        style={{
          background: 'var(--bg-card)',
          borderTop: '1px solid var(--line-soft)',
          borderBottom: '1px solid var(--line-soft)',
        }}
      >
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Designers</div>
            <h2>디자이너</h2>
            <p>
              풍부한 경험의 디자이너들이 상담부터 마무리까지 1:1로 책임 시술합니다.
            </p>
          </div>
          <div className="designer-grid">
            {DESIGNERS.map((d) => (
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
              href="/designers/"
              onClick={(e) => handleNav(e, '/designers/')}
            >
              디자이너 전체 소개
            </a>
          </p>
        </div>
      </section>

      {/* Booking Banner */}
      <BookingBanner />
    </main>
  );
}
