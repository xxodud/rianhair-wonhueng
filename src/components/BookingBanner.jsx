import React from 'react';
import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF } from '../data/siteData';

export default function BookingBanner({
  titleLine1 = '방문 전 예약하시면 기다림 없이',
  titleLine2 = '바로 시술받으실 수 있습니다',
  subtext = '365일 연중무휴 · 영업시간 10:00 – 20:00 · 원흥역 1번출구 도보 3분',
  bookLabel = '네이버 예약하기',
  callLabel = `전화 ${PHONE_DISPLAY}`,
}) {
  return (
    <section style={{ padding: 0 }}>
      <div className="booking-banner">
        <h2>
          {titleLine1}
          <br />
          {titleLine2}
        </h2>
        <p>{subtext}</p>
        <div className="btns">
          <a
            className="btn btn-white"
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {bookLabel}
          </a>
          <a className="btn btn-outline-light" href={PHONE_HREF}>
            {callLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
