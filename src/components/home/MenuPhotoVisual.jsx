import React, { useEffect, useRef, useState } from 'react';
import { Camera, Check, ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './Step2Visuals.css';

const LANGUAGE_MENUS = {
  en: {
    label: 'English',
    paperHead: 'PRINTED MENU',
    items: [
      { name: 'Paneer Tikka', type: 'Veg', price: '₹260' },
      { name: 'Veg Biryani', type: 'Veg', price: '₹240' },
      { name: 'Egg Roll', type: 'Egg', price: '₹140' },
    ],
  },
  hi: {
    label: 'हिन्दी',
    paperHead: 'प्रिंटेड मेनू',
    items: [
      { name: 'पनीर टिक्का', type: 'Veg', price: '₹२६०' },
      { name: 'वेज बिरयानी', type: 'Veg', price: '₹२४०' },
      { name: 'अंडा रोल', type: 'Egg', price: '₹१४०' },
    ],
  },
  gu: {
    label: 'ગુજરાતી',
    paperHead: 'પ્રિન્ટેડ મેનુ',
    items: [
      { name: 'પનીર ટિક્કા', type: 'Veg', price: '₹૨૬૦' },
      { name: 'વેજ બિરયાની', type: 'Veg', price: '₹૨૪૦' },
      { name: 'એગ રોલ', type: 'Egg', price: '₹૧૪૦' },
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
            <ArrowRight size={18} />
          </div>

          {/* Digital Item List */}
          <div className="s2-digital-menu">
            <div className="s2-digital-menu__list">
              {current.items.map((item) => (
                <div key={item.name} className="s2-digital-row">
                  <div className="s2-digital-row__left">
                    <span className={`s2-veg-dot s2-veg-dot--${item.type.toLowerCase()}`} aria-hidden="true" />
                    <div>
                      <strong>{item.name}</strong>
                      <small>{item.type}</small>
                    </div>
                  </div>
                  <span className="s2-digital-price tabular-nums">{item.price}</span>
                </div>
              ))}
            </div>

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
    </figure>
  );
}
