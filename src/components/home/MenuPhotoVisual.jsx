import React, { useEffect, useRef, useState } from 'react';
import { Camera, Check, QrCode } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './Step2Visuals.css';

const LANGUAGE_MENUS = {
  en: {
    label: 'English',
    paperHead: 'PRINTED MENU',
    digitalHead: 'Digital Menu',
    categories: ['All', 'Starters', 'Mains'],
    items: [
      { name: 'Paneer Tikka', type: 'Veg', cat: 'Starter', price: '₹260' },
      { name: 'Veg Biryani', type: 'Veg', cat: 'Main', price: '₹240' },
      { name: 'Egg Roll', type: 'Egg', cat: 'Quick Bite', price: '₹140' },
    ],
  },
  hi: {
    label: 'हिन्दी',
    paperHead: 'प्रिंटेड मेनू',
    digitalHead: 'डिजिटल मेनू',
    categories: ['सभी', 'स्टार्टर', 'मेन कोर्स'],
    items: [
      { name: 'पनीर टिक्का', type: 'Veg', cat: 'स्टार्टर', price: '₹२६०' },
      { name: 'वेज बिरयानी', type: 'Veg', cat: 'मेन कोर्स', price: '₹२४०' },
      { name: 'अंडा रोल', type: 'Egg', cat: 'रोल', price: '₹१४०' },
    ],
  },
  gu: {
    label: 'ગુજરાતી',
    paperHead: 'પ્રિન્ટેડ મેનુ',
    digitalHead: 'ડિજિટલ મેનુ',
    categories: ['બધું', 'સ્ટાર્ટર', 'મેઈન'],
    items: [
      { name: 'પનીર ટિક્કા', type: 'Veg', cat: 'સ્ટાર્ટર', price: '₹૨૬૦' },
      { name: 'વેજ બિરયાની', type: 'Veg', cat: 'મેઈન', price: '₹૨૪૦' },
      { name: 'એગ રોલ', type: 'Egg', cat: 'રોલ', price: '₹૧૪૦' },
    ],
  },
};

export function MenuPhotoVisual() {
  const figureRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState(true);
  const [userPicked, setUserPicked] = useState(false);
  const [lang, setLang] = useState('en');
  const [saved, setSaved] = useState(false);
  const [phase, setPhase] = useState(reducedMotion ? 'ready' : 'aim');
  const [snapCycle, setSnapCycle] = useState(0);

  const current = LANGUAGE_MENUS[lang];
  const langKeys = Object.keys(LANGUAGE_MENUS);
  const langIdx = Math.max(0, langKeys.indexOf(lang));

  useEffect(() => {
    const el = figureRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setPhase('ready');
      return undefined;
    }
    if (!inView) return undefined;

    setPhase('aim');
    const snapTimer = window.setTimeout(() => setPhase('snap'), 1300);
    const readyTimer = window.setTimeout(() => setPhase('ready'), 2400);

    return () => {
      window.clearTimeout(snapTimer);
      window.clearTimeout(readyTimer);
    };
  }, [lang, snapCycle, reducedMotion, inView]);

  useEffect(() => {
    if (reducedMotion || !inView || userPicked) return undefined;
    const timer = window.setInterval(() => {
      setLang((prev) => {
        const nextIdx = (langKeys.indexOf(prev) + 1) % langKeys.length;
        return langKeys[nextIdx];
      });
    }, 7200);
    return () => window.clearInterval(timer);
  }, [reducedMotion, inView, userPicked]);

  const handleSelectLang = (code) => {
    setUserPicked(true);
    setLang(code);
    setSnapCycle((c) => c + 1);
  };

  const handleSnapNow = () => {
    if (reducedMotion) return;
    setUserPicked(true);
    setSaved(false);
    setSnapCycle((c) => c + 1);
  };

  const isReady = phase === 'ready';
  const isSnapping = phase === 'snap';

  return (
    <figure
      ref={figureRef}
      className="s2-figure"
      aria-label="Drawn printed paper menu turning into a clean digital item list in English, Hindi, or Gujarati with a Check and save button"
    >
      <div className="s2-shell">
        <div className="s2-topbar">
          <span className="s2-topbar__title s2-topbar__title--dark">
            <Camera size={15} aria-hidden="true" />
            <span>Menu from Photo</span>
          </span>

          <div className="s2-lang-tabs" role="tablist" aria-label="Menu language">
            <span
              className="s2-lang-slider"
              style={{ transform: `translateX(${langIdx * 100}%)` }}
              aria-hidden="true"
            />
            {Object.entries(LANGUAGE_MENUS).map(([code, obj]) => (
              <button
                key={code}
                type="button"
                role="tab"
                aria-selected={lang === code}
                className={`s2-lang-btn ${lang === code ? 'is-active' : ''}`}
                onClick={() => handleSelectLang(code)}
              >
                {obj.label}
              </button>
            ))}
          </div>
        </div>

        <div className="s2-menu-split">
          {/* Paper Menu with Camera Viewfinder & Snap Filter */}
          <div
            className={`s2-paper-menu ${isSnapping ? 'is-snapping' : ''} ${isReady ? 'is-captured' : ''}`}
            aria-label="Printed paper menu inside camera viewfinder"
          >
            <div className="s2-viewfinder" aria-hidden="true">
              <span className="s2-vf-corner s2-vf-corner--tl" />
              <span className="s2-vf-corner s2-vf-corner--tr" />
              <span className="s2-vf-corner s2-vf-corner--bl" />
              <span className="s2-vf-corner s2-vf-corner--br" />
            </div>
            {isSnapping && <span className="s2-snap-flash" aria-hidden="true" />}
            {isSnapping && <span className="s2-scan-beam" aria-hidden="true" />}
            <div className="s2-paper-menu__top">
              <span className="s2-paper-menu__head">{current.paperHead}</span>
              <span className="s2-cam-badge" aria-hidden="true">
                {isSnapping ? 'Snapping...' : isReady ? 'Photo taken' : 'Camera ready'}
              </span>
            </div>
            <ul className="s2-paper-menu__list">
              {current.items.map((item) => (
                <li key={item.name}>
                  <span>{item.name}</span>
                  <span className="tabular-nums">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            className={`s2-snap-btn ${isSnapping ? 'is-snapping' : ''}`}
            onClick={handleSnapNow}
            aria-label="Snap photo of printed menu"
            title="Snap photo"
          >
            <span className="s2-snap-btn__ring" aria-hidden="true" />
            <Camera size={18} aria-hidden="true" />
          </button>

          {/* Digital Menu */}
          <div className="s2-digital-menu">
            <div className="s2-dm-header">
              <div className="s2-dm-brand">
                <QrCode size={14} aria-hidden="true" />
                <span>{current.digitalHead}</span>
              </div>
              <span className="s2-dm-count tabular-nums">
                {isReady ? `${current.items.length} items` : isSnapping ? 'Reading...' : 'Waiting'}
              </span>
            </div>

            <div className="s2-dm-cats" aria-hidden="true">
              {current.categories.map((cat, idx) => (
                <span key={cat} className={`s2-dm-cat ${idx === 0 ? 'is-active' : ''}`}>
                  {cat}
                </span>
              ))}
            </div>

            {isReady ? (
              <div className="s2-digital-menu__list" key={`${lang}-${snapCycle}`}>
                {current.items.map((item, idx) => (
                  <div
                    key={item.name}
                    className="s2-digital-row s2-digital-row--enter"
                    style={{ animationDelay: `${idx * 260}ms` }}
                  >
                    <div className="s2-digital-row__left">
                      <span
                        className={`s2-veg-mark s2-veg-mark--${item.type.toLowerCase()}`}
                        aria-hidden="true"
                      >
                        <span className="s2-veg-mark__dot" />
                      </span>
                      <div>
                        <strong>{item.name}</strong>
                        <small>
                          {item.type} · {item.cat}
                        </small>
                      </div>
                    </div>
                    <div className="s2-digital-row__right">
                      <span className="s2-digital-price tabular-nums">{item.price}</span>
                      <span className="s2-dm-add" aria-hidden="true">
                        + ADD
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="s2-dm-waiting" aria-live="polite">
                <div className="s2-dm-waiting__label">
                  <Camera size={14} aria-hidden="true" />
                  <span>
                    {isSnapping ? 'Reading dishes from photo...' : 'Take photo to load items'}
                  </span>
                </div>
                <div className="s2-dm-skeletons" aria-hidden="true">
                  <span className="s2-dm-skel" />
                  <span className="s2-dm-skel" />
                  <span className="s2-dm-skel" />
                </div>
              </div>
            )}

            <div className="s2-dm-footer">
              <button
                type="button"
                className={`s2-save-btn ${saved ? 'is-saved' : ''}`}
                onClick={() => setSaved((s) => !s)}
                disabled={!isReady}
              >
                {saved && <Check size={15} aria-hidden="true" />}
                <span>{saved ? 'Menu saved' : 'Check and save'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
