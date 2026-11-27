import React from 'react';
import { BOOKING_URL, PHONE_HREF } from '../data/siteData';
import { UI_LABELS } from '../data/i18nData';

export default function BookingBanner({
  lang = 'ko',
  titleLine1,
  titleLine2,
  subtext,
  bookLabel,
  callLabel,
}) {
  const ui = UI_LABELS[lang] || UI_LABELS.ko;

  return (
    <section style={{ padding: 0 }}>
      <div className="booking-banner">
        <h2>
          {titleLine1 || ui.bannerTitle1}
          <br />
          {titleLine2 || ui.bannerTitle2}
        </h2>
        <p>{subtext || ui.bannerSub}</p>
        <div className="btns">
          <a
            className="btn btn-white"
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {bookLabel || ui.bookOnNaver}
          </a>
          <a className="btn btn-outline-light" href={PHONE_HREF}>
            {callLabel || ui.bannerCall}
          </a>
        </div>
      </div>
    </section>
  );
}
