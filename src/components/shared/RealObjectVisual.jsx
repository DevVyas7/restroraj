import React from 'react';
import './RealObjectVisual.css';

/**
 * Real-world physical object illustrations for subpages (Restaurants, Cafés, QSR, Tiffin, Multi-Branch, Pricing, Download)
 * Strictly exact README Section 3 palette · Zero gradients · Zero shadows
 */
export function RealObjectVisual({ kind }) {
  return (
    <div className="rov-card" data-scroll-rise aria-hidden="true">
      {kind === 'restaurants' && (
        <div className="rov-row">
          {/* Top-down 4-chair table */}
          <svg viewBox="0 0 92 84" className="rov-svg">
            <rect x="34" y="5" width="24" height="8" rx="3" fill="#E6EBEB" stroke="#0F5C5C" strokeWidth="1.4" />
            <rect x="34" y="71" width="24" height="8" rx="3" fill="#E6EBEB" stroke="#0F5C5C" strokeWidth="1.4" />
            <rect x="7" y="30" width="8" height="24" rx="3" fill="#E6EBEB" stroke="#0F5C5C" strokeWidth="1.4" />
            <rect x="77" y="30" width="8" height="24" rx="3" fill="#E6EBEB" stroke="#0F5C5C" strokeWidth="1.4" />
            <circle cx="46" cy="42" r="24" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.8" />
            <circle cx="38" cy="36" r="4" fill="#9ADBD5" />
            <circle cx="54" cy="48" r="4" fill="#9ADBD5" />
            <text x="46" y="45" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FBFCFC">TABLE 4</text>
          </svg>
          <span className="rov-arrow">→</span>
          {/* Hanging KOT slip */}
          <svg viewBox="0 0 84 84" className="rov-svg">
            <rect x="8" y="8" width="68" height="7" rx="3" fill="#0B4A4A" />
            <path d="M18 14 H66 V76 L60 72 L54 76 L48 72 L42 76 L36 72 L30 76 L24 72 L18 76 Z" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.5" />
            <rect x="36" y="7" width="12" height="6" rx="2" fill="#0F5C5C" />
            <text x="42" y="34" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F5C5C">KOT SLIP</text>
            <line x1="25" y1="42" x2="59" y2="42" stroke="#CBD5D5" strokeDasharray="3 3" />
            <text x="42" y="55" textAnchor="middle" fontSize="7" fill="#101A1A">2× Paneer</text>
            <text x="42" y="65" textAnchor="middle" fontSize="7" fill="#101A1A">4× Naan</text>
          </svg>
        </div>
      )}

      {kind === 'cafes' && (
        <div className="rov-row">
          {/* Steaming Coffee Cup */}
          <svg viewBox="0 0 88 84" className="rov-svg">
            <path d="M32 20 C30 15 35 12 32 7" stroke="#5FB3AD" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <path d="M44 18 C42 13 47 10 44 5" stroke="#5FB3AD" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <path d="M22 28 H62 V54 C62 66 54 72 42 72 C30 72 22 66 22 54 Z" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.6" />
            <path d="M62 34 H68 C73 34 73 48 68 48 H62" fill="none" stroke="#0B4A4A" strokeWidth="2.5" />
            <rect x="16" y="72" width="52" height="5" rx="2.5" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.2" />
          </svg>
          <span className="rov-arrow">+</span>
          {/* Loyalty Stamp Card */}
          <svg viewBox="0 0 92 78" className="rov-svg">
            <rect x="6" y="10" width="80" height="58" rx="6" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.6" />
            <text x="46" y="25" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F5C5C">CAFÉ POINTS</text>
            <circle cx="24" cy="44" r="7" fill="#0F5C5C" />
            <circle cx="46" cy="44" r="7" fill="#0F5C5C" />
            <circle cx="68" cy="44" r="7" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.4" />
            <text x="24" y="47" textAnchor="middle" fontSize="7" fill="#FBFCFC">✓</text>
            <text x="46" y="47" textAnchor="middle" fontSize="7" fill="#FBFCFC">✓</text>
          </svg>
        </div>
      )}

      {kind === 'qsr' && (
        <div className="rov-row">
          {/* Counter Service Bell + Token Card */}
          <svg viewBox="0 0 88 84" className="rov-svg">
            <rect x="38" y="16" width="12" height="4" rx="2" fill="#0F5C5C" />
            <path d="M20 56 C20 34 68 34 68 56 Z" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.8" />
            <rect x="14" y="56" width="60" height="9" rx="3" fill="#0B4A4A" />
            <text x="44" y="50" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">#14</text>
          </svg>
          <span className="rov-arrow">→</span>
          {/* Takeaway Bag */}
          <svg viewBox="0 0 84 84" className="rov-svg">
            <path d="M32 24 V16 C32 10 52 10 52 16 V24" fill="none" stroke="#0B4A4A" strokeWidth="2.2" />
            <rect x="18" y="24" width="48" height="48" rx="4" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.8" />
            <rect x="28" y="38" width="28" height="16" rx="3" fill="#0F5C5C" />
            <text x="42" y="49" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#9ADBD5">READY</text>
          </svg>
        </div>
      )}

      {kind === 'tiffin' && (
        <div className="rov-row">
          {/* 3-Tier Steel Dabba */}
          <svg viewBox="0 0 88 88" className="rov-svg">
            <path d="M28 24 V12 C28 8 60 8 60 12 V24" fill="none" stroke="#0B4A4A" strokeWidth="2.4" />
            <rect x="36" y="6" width="16" height="5" rx="2" fill="#0F5C5C" />
            <rect x="22" y="24" width="44" height="17" rx="4" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.6" />
            <rect x="22" y="42" width="44" height="17" rx="4" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.6" />
            <rect x="22" y="60" width="44" height="18" rx="4" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.6" />
            <line x1="19" y1="26" x2="19" y2="74" stroke="#0B4A4A" strokeWidth="2.4" />
            <line x1="69" y1="26" x2="69" y2="74" stroke="#0B4A4A" strokeWidth="2.4" />
          </svg>
          <span className="rov-arrow">+</span>
          {/* Stitched Khata Notebook */}
          <svg viewBox="0 0 80 84" className="rov-svg">
            <rect x="12" y="8" width="56" height="68" rx="5" fill="#0B4A4A" />
            <rect x="12" y="8" width="10" height="68" rx="3" fill="#0A4343" />
            <rect x="28" y="20" width="32" height="20" rx="3" fill="#FBFCFC" />
            <text x="44" y="33" textAnchor="middle" fontSize="7" fontWeight="700" fill="#0F5C5C">KHATA</text>
          </svg>
        </div>
      )}

      {kind === 'multibranch' && (
        <div className="rov-row">
          <svg viewBox="0 0 180 82" className="rov-svg rov-svg--wide">
            <path d="M40 24 L90 48 M140 24 L90 48" stroke="#0F5C5C" strokeWidth="1.8" strokeDasharray="4 4" fill="none" data-scroll-draw />
            {/* Left shop */}
            <path d="M12 18 L16 10 H64 L68 18 Z" fill="#0F5C5C" />
            <rect x="14" y="18" width="52" height="24" rx="3" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.4" />
            <text x="40" y="33" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#101A1A">MAIN</text>
            {/* Right shop */}
            <path d="M112 18 L116 10 H164 L168 18 Z" fill="#0F5C5C" />
            <rect x="114" y="18" width="52" height="24" rx="3" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.4" />
            <text x="140" y="33" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#101A1A">CITY</text>
            {/* Owner laptop */}
            <rect x="64" y="44" width="52" height="26" rx="4" fill="#0B4A4A" stroke="#0F5C5C" strokeWidth="1.5" />
            <path d="M58 71 H122 L118 76 H62 Z" fill="#9ADBD5" />
            <text x="90" y="60" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#9ADBD5">1 LOGIN</text>
          </svg>
        </div>
      )}
    </div>
  );
}
