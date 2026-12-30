import React from 'react';
import './BrandLogo.css';

export function BrandLogo({ variant = 'light', showTagline = false }) {
  return (
    <span className={`brand-logo brand-logo--${variant}`}>
      <img
        src="/logo/restroraj-logo.png"
        alt="RestroRaj"
        className="brand-logo__img"
      />
      {showTagline && <span className="brand-logo__sub">by DeepQuantica</span>}
    </span>
  );
}
