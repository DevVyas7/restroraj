import React, { useState } from 'react';
import { Camera, Check, RotateCcw } from 'lucide-react';
import '../showcases/showcases.css';
import './featurePreviews.css';

const languageSamples = {
  en: {
    label: 'English',
    items: [
      { name: 'Paneer Tikka', category: 'Starters', mark: 'veg', tag: 'Bestseller', price: '₹260' },
      { name: 'Veg Biryani', category: 'Mains', mark: 'veg', tag: 'Jain option', price: '₹240' },
      { name: 'Egg Roll', category: 'Snacks', mark: 'egg', tag: 'Quick bite', price: '₹140' },
    ],
  },
  hi: {
    label: 'हिन्दी',
    items: [
      { name: 'पनीर टिक्का', category: 'स्टार्टर्स', mark: 'veg', tag: 'Bestseller', price: '₹260' },
      { name: 'दाल तड़का', category: 'मुख्य', mark: 'veg', tag: 'Vegan', price: '₹190' },
      { name: 'अंडा करी', category: 'मुख्य', mark: 'egg', tag: 'Classic', price: '₹210' },
    ],
  },
  gu: {
    label: 'ગુજરાતી',
    items: [
      { name: 'ખમણ ઢોકળા', category: 'નાસ્તો', mark: 'veg', tag: 'Jain', price: '₹120' },
      { name: 'ઊંધિયું', category: 'શાક', mark: 'veg', tag: 'Bestseller', price: '₹260' },
      { name: 'છાશ', category: 'પીણાં', mark: 'veg', tag: 'Vegan', price: '₹40' },
    ],
  },
};

export function MenuImportPreview() {
  const [lang, setLang] = useState('en');
  const [bulkApplied, setBulkApplied] = useState(false);

  const sample = languageSamples[lang];

  return (
    <div className="sc-shell" aria-label="Illustrative menu photo import review preview">
      <div className="sc-topbar sc-topbar--light">
        <span className="sc-topbar__label sc-topbar__label--dark">
          <Camera size={14} aria-hidden="true" />
          Menu Photo Review (Simulated)
        </span>
        <button
          type="button"
          className="sc-ctrl-btn sc-ctrl-btn--text"
          onClick={() => setBulkApplied((b) => !b)}
        >
          {bulkApplied ? <RotateCcw size={11} aria-hidden="true" /> : null}
          {bulkApplied ? 'Undo +₹10' : 'Preview Bulk +₹10'}
        </button>
      </div>

      <div className="fp-body">
        <div className="fp-tabs" role="tablist" aria-label="Sample menu photo language">
          {Object.entries(languageSamples).map(([code, obj]) => (
            <button
              key={code}
              type="button"
              role="tab"
              aria-selected={lang === code}
              className={`fp-tab ${lang === code ? 'is-active' : ''}`}
              onClick={() => setLang(code)}
            >
              {obj.label}
            </button>
          ))}
        </div>

        <ul className="menu-review-list">
          {sample.items.map((item) => {
            const num = parseInt(item.price.replace('₹', ''), 10);
            const shownPrice = bulkApplied ? `₹${num + 10}` : item.price;
            return (
              <li key={item.name} className="menu-review-row">
                <div className="menu-review-left">
                  <span className="menu-check" aria-hidden="true">
                    <Check size={11} />
                  </span>
                  <span className={`diet-mark diet-mark--${item.mark}`} aria-label={item.mark} />
                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      {item.category} · <em>{item.tag}</em>
                    </span>
                  </div>
                </div>
                <strong className="tabular-nums">{shownPrice}</strong>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="sc-footer-note">
        Review extracted dishes before saving · Gujarati, Hindi &amp; English sample preview
      </div>
    </div>
  );
}
