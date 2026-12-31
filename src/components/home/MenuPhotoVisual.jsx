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
    if (reducedMotion || !inView || userPicked) return undefined;
    const timer = window.setInterval(() => {
      setLang((prev) => {
        const nextIdx = (langKeys.indexOf(prev) + 1) % langKeys.length;
        return langKeys[nextIdx];
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [reducedMotion, inView, userPicked]);

  const handleSelectLang = (code) => {
    setUserPicked(true);
    setLang(code);
  };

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
          {/* Paper Menu Drawing */}
          <div className="s2-paper-menu" aria-label="Printed paper menu">
            <span className="s2-scan-beam" aria-hidden="true" />
            <span className="s2-paper-menu__head">{current.paperHead}</span>
            <ul className="s2-paper-menu__list">
              {current.items.map((item) => (
                <li key={item.name}>
                  <span>{item.name}</span>
                  <span className="tabular-nums">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="s2-menu-arrow" aria-hidden="true">
            <Camera size={18} />
          </div>

          {/* Digital Menu */}
          <div className="s2-digital-menu">
            <div className="s2-dm-header">
              <div className="s2-dm-brand">
                <QrCode size={14} aria-hidden="true" />
                <span>{current.digitalHead}</span>
              </div>
              <span className="s2-dm-count tabular-nums">{current.items.length} items</span>
            </div>

            <div className="s2-dm-cats" aria-hidden="true">
              {current.categories.map((cat, idx) => (
                <span key={cat} className={`s2-dm-cat ${idx === 0 ? 'is-active' : ''}`}>
                  {cat}
                </span>
              ))}
            </div>

            <div className="s2-digital-menu__list">
              {current.items.map((item) => (
                <div key={item.name} className="s2-digital-row">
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

            <div className="s2-dm-footer">
              <button
                type="button"
                className={`s2-save-btn ${saved ? 'is-saved' : ''}`}
                onClick={() => setSaved((s) => !s)}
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
