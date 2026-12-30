import React from 'react';
import './film.css';

export function HeroFilmCanvas() {
  return (
    <div className="hf-crown-stage" aria-label="RestroRaj crowned serving dome lifting to reveal a balanced cash scale">
      <svg viewBox="160 -24 520 300" className="hf-crown-svg" role="img" aria-label="RestroRaj Crown and Serving Dome with Balanced Cash Scale">
        {/* Serving Platter */}
        <rect x="210" y="232" width="420" height="14" rx="7" fill="#0B4A4A" />
        <rect x="244" y="246" width="352" height="10" rx="5" fill="#0F5C5C" />

        {/* Balanced Mechanical Scale Inside */}
        <g>
          <rect x="386" y="220" width="68" height="12" rx="4" fill="#0B4A4A" />
          <path d="M412 220 L428 220 L423 156 L417 156 Z" fill="#0F5C5C" />
          <circle cx="420" cy="154" r="6" fill="#0B4A4A" />

          {/* Rocking Beam */}
          <g className="hf-scale-beam">
            <rect x="348" y="150" width="144" height="8" rx="4" fill="#0B4A4A" />
            <circle cx="356" cy="154" r="3.5" fill="#9ADBD5" />
            <circle cx="484" cy="154" r="3.5" fill="#9ADBD5" />
          </g>

          {/* Left Pan: Bills */}
          <g className="hf-pan-left">
            <line x1="356" y1="154" x2="334" y2="198" stroke="#4F5E5E" strokeWidth="1.6" />
            <line x1="356" y1="154" x2="378" y2="198" stroke="#4F5E5E" strokeWidth="1.6" />
            <path d="M326 198 Q 356 214 386 198 Z" fill="#0F5C5C" />
            <rect x="342" y="178" width="28" height="20" rx="3" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.5" />
            <text x="356" y="192" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">BILL</text>
          </g>

          {/* Right Pan: Cash */}
          <g className="hf-pan-right">
            <line x1="484" y1="154" x2="462" y2="198" stroke="#4F5E5E" strokeWidth="1.6" />
            <line x1="484" y1="154" x2="506" y2="198" stroke="#4F5E5E" strokeWidth="1.6" />
            <path d="M454 198 Q 484 214 514 198 Z" fill="#0F5C5C" />
            <rect x="470" y="178" width="28" height="20" rx="3" fill="#12752A" stroke="#0B4A4A" strokeWidth="1.2" />
            <text x="484" y="192" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">₹</text>
          </g>

          {/* Center Check */}
          <circle cx="420" cy="196" r="12" fill="#12752A" stroke="#FBFCFC" strokeWidth="1.8" />
          <path d="M415 196 L418.5 199.5 L425.5 192.5" fill="none" stroke="#FBFCFC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Lifting Serving Dome + RestroRaj Crown */}
        <g className="hf-dome-lift">
          <path d="M236 194 C236 84, 604 84, 604 194 Z" fill="#0F5C5C" stroke="#0A4343" strokeWidth="2.4" />
          <path d="M274 176 C284 118, 556 118, 566 176" fill="none" stroke="#9ADBD5" strokeWidth="2" strokeLinecap="round" />

          {/* Royal RestroRaj Crown */}
          <rect x="382" y="86" width="76" height="12" rx="4" fill="#0B4A4A" />
          <path d="M386 86 L378 54 L404 72 L420 44 L436 72 L462 54 L454 86 Z" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="378" cy="51" r="4.5" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="1.4" className="hf-crown-gem" />
          <circle cx="420" cy="40" r="5.5" fill="#12752A" stroke="#0F5C5C" strokeWidth="1.5" className="hf-crown-gem" />
          <circle cx="462" cy="51" r="4.5" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="1.4" className="hf-crown-gem" />
        </g>
      </svg>
    </div>
  );
}
