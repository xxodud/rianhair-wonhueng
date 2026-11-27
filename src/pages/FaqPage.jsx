import React, { useEffect } from 'react';
import { FAQS, PHONE_DISPLAY } from '../data/siteData';
import BookingBanner from '../components/BookingBanner';

export default function FaqPage({ onNavigate }) {
  useEffect(() => {
    document.title = '원흥역 미용실 자주 묻는 질문 | 리안헤어 원흥역점';
  }, []);

  const handleNav = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main>
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">FAQ</div>
          <h1>자주 묻는 질문</h1>
          <p>
            궁금하신 점이 더 있으시면 전화 {PHONE_DISPLAY} 또는 네이버 플레이스
            문의로 편하게 물어봐 주세요.
          </p>
          <nav className="breadcrumb" aria-label="현재 위치">
            <a href="/" onClick={(e) => handleNav(e, '/')}>
              홈
            </a>
            <span className="sep">/</span>
            <span>자주 묻는 질문</span>
          </nav>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="faq-list">
            {FAQS.map((faq, idx) => (
              <details key={idx} open={idx === 0}>
                <summary>{faq.q}</summary>
                <div className="faq-a">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <BookingBanner
        titleLine1="답을 찾지 못하셨나요?"
        titleLine2="전화 또는 네이버 예약으로 편하게 문의해 주세요"
      />
    </main>
  );
}
