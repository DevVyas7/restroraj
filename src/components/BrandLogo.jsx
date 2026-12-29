import React from 'react';
import { Crown } from 'lucide-react';
import './BrandLogo.css';

/**
 * Brand logo placeholder component.
 * No official logo files were found in the project directory yet.
 * Replace the placeholder mark below with <img> pointing to /logo/logo-light.svg
 * or /logo/logo-dark.svg once official assets are placed in public/logo/.
 */
export function BrandLogo({ variant = 'light', showTagline = false }) {
  return (
    <span className={`brand-logo brand-logo--${variant}`}>
      <span className="brand-logo__mark" aria-hidden="true">
        <Crown size={18} strokeWidth={2.2} />
      </span>
      <span className="brand-logo__text">
        <span className="brand-logo__name">RestroRaj</span>
        {showTagline && <span className="brand-logo__sub">by DeepQuantica</span>}
      </span>
    </span>
  );
}
