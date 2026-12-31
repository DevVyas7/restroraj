import React from 'react';
import './BrandLogo.css';

export function BrandLogo({ variant = 'light', showTagline = false }) {
  return (
    <span className={`brand-logo brand-logo--${variant}`}>
      <span className="brand-logo__mark-wrap" aria-hidden="true">
        <img
          src="/logo/restroraj-mark.png"
          alt=""
          className="brand-logo__mark-img"
        />
      </span>
      <span className="brand-logo__text">
        <span className="brand-logo__name">RestroRaj</span>
        {showTagline && <span className="brand-logo__sub">by DeepQuantica</span>}
      </span>
    </span>
  );
}
