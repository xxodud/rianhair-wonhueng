import React from 'react';
import { BOOKING_URL, PHONE_HREF, NAVER_PLACE_URL } from '../data/siteData';
import { UI_LABELS } from '../data/i18nData';

export default function FixedBar({ lang = 'ko' }) {
  const ui = UI_LABELS[lang] || UI_LABELS.ko;

  return (
    <nav className="fixed-bar" aria-label="예약 및 전화">
      <a
        className="call"
        href={PHONE_HREF}
        aria-label="전화 걸기 031-926-3129"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span className="lbl">{ui.fixedCall}</span>
      </a>

      <a
        className="book primary"
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="네이버 예약 새 창에서 열기"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <span>{ui.bookNaverShort}</span>
      </a>

      <a
        className="dm"
        href={NAVER_PLACE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="네이버 플레이스 새 창에서 열기"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span className="lbl">{ui.fixedPlace}</span>
      </a>
    </nav>
  );
}
