import React, { useEffect, useRef } from 'react';

export default function PortfolioModal({
  modalState,
  onClose,
  onSelectIndex,
  onNavigate,
}) {
  const closeBtnRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0 });

  const { isOpen, items = [], index = 0, dialogTitle = '시술 사진 크게 보기' } = modalState || {};

  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('pf-open');
      setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 20);
    } else {
      document.documentElement.classList.remove('pf-open');
    }
    return () => {
      document.documentElement.classList.remove('pf-open');
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !items.length) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((index - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((index + 1) % items.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, items.length, index, onClose, onSelectIndex]);

  if (!isOpen || !items.length) return null;

  const current = items[index] || items[0];

  const handleTouchStart = (e) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      const nextIdx = (index + (dx < 0 ? 1 : -1) + items.length) % items.length;
      onSelectIndex(nextIdx);
    }
  };

  const handleAboutClick = (e) => {
    e.preventDefault();
    const target = current.about || '/designers/';
    onClose();
    onNavigate(target);
  };

  return (
    <div className="pf-modal">
      <div className="pf-backdrop" onClick={onClose} />
      <div
        className="pf-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pfTitle"
      >
        <div className="pf-top">
          <p className="pf-top-title" id="pfTitle">
            <span className="pf-top-who">{dialogTitle}</span>
            <span className="pf-count">
              {index + 1} / {items.length}
            </span>
          </p>
          <button
            ref={closeBtnRef}
            type="button"
            className="pf-close"
            aria-label="창 닫기"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div
          className="pf-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className="pf-nav pf-prev"
            aria-label="이전 사진"
            onClick={() => onSelectIndex((index - 1 + items.length) % items.length)}
          >
            ‹
          </button>
          <img
            className="pf-big"
            src={current.full}
            alt={current.alt}
            width={current.w}
            height={current.h}
          />
          <button
            type="button"
            className="pf-nav pf-next"
            aria-label="다음 사진"
            onClick={() => onSelectIndex((index + 1) % items.length)}
          >
            ›
          </button>
        </div>

        <div className="pf-info">
          <p className="pf-eyebrow">PORTFOLIO</p>
          <h3 className="pf-style-big">{current.style}</h3>
          <p className="pf-sub">
            <b>{current.menu}</b>
            {current.price ? ` · ${current.price}` : ''}
          </p>

          <div className="pf-des">
            <img
              className="pf-des-photo"
              src={current.desPhoto}
              alt={current.desAlt || current.des}
              width="64"
              height="80"
            />
            <div>
              <p className="pf-des-name">
                <b>{current.des}</b>
                <small>{current.desTitle}</small>
              </p>
              <p className="pf-des-field">{current.desField}</p>
            </div>
          </div>

          <p className="pf-others-h">다른 사진 보기</p>
          <div className="pf-others">
            {items.map((item, k) => (
              <button
                key={item.id + '-' + k}
                type="button"
                aria-label={item.style}
                aria-current={k === index ? 'true' : 'false'}
                onClick={() => onSelectIndex(k)}
              >
                <img src={item.thumb} alt="" />
              </button>
            ))}
          </div>

          <div className="pf-actions">
            <a
              className="btn btn-wood pf-book"
              href={current.book}
              target="_blank"
              rel="noopener noreferrer"
            >
              네이버 예약하기
            </a>
            <a
              className="btn btn-outline pf-about"
              href={current.about || '/designers/'}
              onClick={handleAboutClick}
            >
              담당 디자이너 소개 보기
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
