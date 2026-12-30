import React, { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './AnimatedObjectScenes.css';

/* Large, automated real-world object scenes (exact README Section 3 palette) */

export function SceneRestaurantsHero() {
  const reduced = usePrefersReducedMotion();
  const [beat, setBeat] = useState(0);
  const labels = [
    '1. Guests order at Table 4',
    '2. Slip prints & kitchen cooks',
    '3. GST bill printed & paid ✓',
  ];

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => setBeat((b) => (b + 1) % 3), 2400);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className="aos-card aos-card--dark" aria-label="Automated restaurant dine-in process">
      <div className="aos-top">
        <span className="aos-step-badge">{labels[beat]}</span>
      </div>

      <svg viewBox="0 0 380 170" className="aos-svg" aria-hidden="true">
        {/* Track line */}
        <line x1="65" y1="85" x2="315" y2="85" stroke="#157272" strokeWidth="2" strokeDasharray="5 5" />
        {/* Moving order dot */}
        {!reduced && (
          <circle
            cx={beat === 0 ? 70 : beat === 1 ? 190 : 310}
            cy="85"
            r="6"
            fill="#9ADBD5"
            className="aos-travel-dot"
          />
        )}

        {/* 1. Table 4 with 4 chairs & plates */}
        <g opacity={beat === 0 ? 1 : 0.65}>
          <rect x="46" y="28" width="38" height="10" rx="4" fill="#0A4343" stroke="#9ADBD5" strokeWidth="1.4" />
          <rect x="46" y="132" width="38" height="10" rx="4" fill="#0A4343" stroke="#9ADBD5" strokeWidth="1.4" />
          <rect x="14" y="66" width="10" height="38" rx="4" fill="#0A4343" stroke="#9ADBD5" strokeWidth="1.4" />
          <rect x="106" y="66" width="10" height="38" rx="4" fill="#0A4343" stroke="#9ADBD5" strokeWidth="1.4" />
          <circle cx="65" cy="85" r="34" fill={beat === 0 ? '#0F5C5C' : '#0B4A4A'} stroke="#9ADBD5" strokeWidth="2" />
          <circle cx="53" cy="75" r="6" fill="#9ADBD5" />
          <circle cx="77" cy="95" r="6" fill="#9ADBD5" />
          <text x="65" y="89" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">T4</text>
        </g>

        {/* 2. Kitchen Kadhai + Hanging KOT Slip */}
        <g opacity={beat === 1 ? 1 : 0.65}>
          {/* KOT Slip */}
          <rect x="164" y="20" width="52" height="44" rx="4" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="1.5" />
          <text x="190" y="36" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F5C5C">KOT T4</text>
          <text x="190" y="48" textAnchor="middle" fontSize="6.5" fill="#4F5E5E">2× Paneer</text>
          <text x="190" y="57" textAnchor="middle" fontSize="6.5" fill="#4F5E5E">4× Naan</text>
          {/* Steaming Pan */}
          <path d="M156 96 H224 C224 122 210 132 190 132 C170 132 156 122 156 96 Z" fill={beat === 1 ? '#0F5C5C' : '#0B4A4A'} stroke="#9ADBD5" strokeWidth="2" />
          <rect x="170" y="138" width="40" height="6" rx="3" fill="#9ADBD5" />
        </g>

        {/* 3. Receipt Printer & Paid Note */}
        <g opacity={beat === 2 ? 1 : 0.65}>
          <rect x="276" y="34" width="68" height="28" rx="5" fill="#0B4A4A" stroke="#9ADBD5" strokeWidth="1.8" />
          <circle cx="332" cy="45" r="3" fill="#9ADBD5" />
          <path d="M286 58 H334 V130 L328 125 L322 130 L316 125 L310 130 L304 125 L298 130 L292 125 L286 130 Z" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.4" />
          <text x="310" y="80" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">GST BILL</text>
          <text x="310" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="#101A1A">₹840</text>
          <text x="310" y="114" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#12752A">PAID ✓</text>
        </g>
      </svg>

      <div className="aos-dots" aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} className={beat === i ? 'is-on' : ''} />)}
      </div>
    </div>
  );
}

export function SceneCafesHero() {
  const reduced = usePrefersReducedMotion();
  const [beat, setBeat] = useState(0);
  const labels = [
    '1. Pick size & add-on fast',
    '2. Token #18 ready at counter',
    '3. Loyalty stamp & coupon added ✓',
  ];

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => setBeat((b) => (b + 1) % 3), 2400);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className="aos-card aos-card--dark" aria-label="Automated cafe order and loyalty process">
      <div className="aos-top">
        <span className="aos-step-badge">{labels[beat]}</span>
      </div>

      <svg viewBox="0 0 380 170" className="aos-svg" aria-hidden="true">
        <line x1="70" y1="85" x2="310" y2="85" stroke="#157272" strokeWidth="2" strokeDasharray="5 5" />

        {/* 1. Steaming Coffee Cup + Sizes */}
        <g opacity={beat === 0 ? 1 : 0.65}>
          <path d="M52 38 C50 30 56 26 52 18" stroke="#9ADBD5" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M68 35 C66 27 72 23 68 15" stroke="#9ADBD5" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M36 48 H88 V86 C88 104 76 112 62 112 C48 112 36 104 36 86 Z" fill={beat === 0 ? '#0F5C5C' : '#0B4A4A'} stroke="#9ADBD5" strokeWidth="2" />
          <path d="M88 56 H96 C104 56 104 76 96 76 H88" fill="none" stroke="#9ADBD5" strokeWidth="3" />
          <rect x="28" y="114" width="68" height="7" rx="3.5" fill="#9ADBD5" />
          <rect x="34" y="128" width="56" height="18" rx="9" fill="#0B4A4A" stroke="#9ADBD5" strokeWidth="1.2" />
          <text x="62" y="140" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#9ADBD5">Large · +Shot</text>
        </g>

        {/* 2. Counter Token Board */}
        <g opacity={beat === 1 ? 1 : 0.65}>
          <rect x="148" y="42" width="84" height="86" rx="10" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
          <rect x="148" y="42" width="84" height="24" rx="8" fill="#0F5C5C" />
          <text x="190" y="58" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#9ADBD5">TOKEN</text>
          <text x="190" y="96" textAnchor="middle" fontSize="22" fontWeight="700" fill="#101A1A">#18</text>
          <text x="190" y="116" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#12752A">READY ✓</text>
        </g>

        {/* 3. Loyalty Stamp Card */}
        <g opacity={beat === 2 ? 1 : 0.65}>
          <rect x="256" y="44" width="104" height="82" rx="10" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
          <text x="308" y="62" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">LOYALTY CARD</text>
          <circle cx="280" cy="88" r="10" fill="#0F5C5C" />
          <circle cx="308" cy="88" r="10" fill="#0F5C5C" />
          <circle cx="336" cy="88" r="10" fill={beat === 2 ? '#12752A' : '#D5E6E5'} stroke="#0F5C5C" strokeWidth="1.5" />
          <text x="280" y="91" textAnchor="middle" fontSize="9" fill="#FBFCFC">✓</text>
          <text x="308" y="91" textAnchor="middle" fontSize="9" fill="#FBFCFC">✓</text>
          <text x="336" y="91" textAnchor="middle" fontSize="9" fill={beat === 2 ? '#FBFCFC' : '#0F5C5C'}>★</text>
          <text x="308" y="114" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#4F5E5E">+20 Points</text>
        </g>
      </svg>

      <div className="aos-dots" aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} className={beat === i ? 'is-on' : ''} />)}
      </div>
    </div>
  );
}

export function SceneQSRHero() {
  const reduced = usePrefersReducedMotion();
  const [beat, setBeat] = useState(0);
  const labels = [
    '1. Token #101 given at counter',
    '2. Kitchen prepares & rings bell',
    '3. Takeaway bag matched to Table T4 ✓',
  ];

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => setBeat((b) => (b + 1) % 3), 2400);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className="aos-card aos-card--dark" aria-label="Automated QSR token and takeaway process">
      <div className="aos-top">
        <span className="aos-step-badge">{labels[beat]}</span>
      </div>

      <svg viewBox="0 0 380 170" className="aos-svg" aria-hidden="true">
        <line x1="65" y1="88" x2="315" y2="88" stroke="#157272" strokeWidth="2" strokeDasharray="5 5" />

        {/* 1. Token #101 Stand */}
        <g opacity={beat === 0 ? 1 : 0.65}>
          <rect x="26" y="42" width="78" height="86" rx="10" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
          <rect x="26" y="42" width="78" height="22" rx="8" fill="#0F5C5C" />
          <text x="65" y="57" textAnchor="middle" fontSize="8" fontWeight="700" fill="#9ADBD5">COUNTER</text>
          <text x="65" y="94" textAnchor="middle" fontSize="20" fontWeight="700" fill="#101A1A">#101</text>
          <text x="65" y="114" textAnchor="middle" fontSize="7.5" fill="#4F5E5E">2× Dosa</text>
        </g>

        {/* 2. Counter Service Bell */}
        <g opacity={beat === 1 ? 1 : 0.65}>
          <rect x="180" y="44" width="20" height="6" rx="3" fill="#9ADBD5" />
          <path d="M148 104 C148 64 232 64 232 104 Z" fill={beat === 1 ? '#0F5C5C' : '#0B4A4A'} stroke="#9ADBD5" strokeWidth="2" />
          <rect x="138" y="104" width="104" height="14" rx="5" fill="#9ADBD5" />
          <text x="190" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">DING!</text>
        </g>

        {/* 3. Takeaway Parcel Bag for Table T4 */}
        <g opacity={beat === 2 ? 1 : 0.65}>
          <path d="M292 50 V38 C292 30 328 30 328 38 V50" fill="none" stroke="#9ADBD5" strokeWidth="3" />
          <rect x="272" y="50" width="76" height="78" rx="7" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
          <rect x="282" y="72" width="56" height="28" rx="5" fill="#0F5C5C" />
          <text x="310" y="85" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#9ADBD5">TAKEAWAY</text>
          <text x="310" y="95" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FBFCFC">Table T4</text>
        </g>
      </svg>

      <div className="aos-dots" aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} className={beat === i ? 'is-on' : ''} />)}
      </div>
    </div>
  );
}

export function SceneTiffinHero() {
  const reduced = usePrefersReducedMotion();
  const [beat, setBeat] = useState(0);
  const labels = [
    '1. Morning: Pack Lunch Tiffin List',
    '2. Evening: Pack Dinner Tiffin List',
    '3. Monthly Khata balance updated ✓',
  ];

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => setBeat((b) => (b + 1) % 3), 2400);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className="aos-card aos-card--dark" aria-label="Automated tiffin dabba and khata process">
      <div className="aos-top">
        <span className="aos-step-badge">{labels[beat]}</span>
      </div>

      <svg viewBox="0 0 380 170" className="aos-svg" aria-hidden="true">
        <line x1="70" y1="88" x2="310" y2="88" stroke="#157272" strokeWidth="2" strokeDasharray="5 5" />

        {/* 1. 3-Tier Steel Tiffin Dabba */}
        <g opacity={beat === 0 ? 1 : 0.65}>
          <path d="M50 48 V32 C50 26 90 26 90 32 V48" fill="none" stroke="#9ADBD5" strokeWidth="3" />
          <rect x="60" y="23" width="20" height="7" rx="3" fill="#9ADBD5" />
          <rect x="42" y="48" width="56" height="24" rx="5" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.8" />
          <rect x="42" y="74" width="56" height="24" rx="5" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.8" />
          <rect x="42" y="100" width="56" height="24" rx="5" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.8" />
          <text x="70" y="142" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#9ADBD5">LUNCH: 24</text>
        </g>

        {/* 2. Delivery Charge + Dinner */}
        <g opacity={beat === 1 ? 1 : 0.65}>
          <rect x="148" y="44" width="84" height="80" rx="10" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
          <circle cx="190" cy="68" r="12" fill="#0F5C5C" />
          <text x="190" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9ADBD5">PM</text>
          <text x="190" y="96" textAnchor="middle" fontSize="9" fontWeight="700" fill="#101A1A">DINNER: 18</text>
          <text x="190" y="112" textAnchor="middle" fontSize="7.5" fill="#4F5E5E">Fixed / Per-km</text>
        </g>

        {/* 3. Stitched Khata Book */}
        <g opacity={beat === 2 ? 1 : 0.65}>
          <rect x="270" y="38" width="76" height="92" rx="6" fill="#0B4A4A" stroke="#9ADBD5" strokeWidth="1.8" />
          <rect x="270" y="38" width="13" height="92" rx="3" fill="#0A4343" />
          <rect x="290" y="54" width="46" height="34" rx="4" fill="#FBFCFC" />
          <text x="313" y="69" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">KHATA</text>
          <text x="313" y="81" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#12752A">Updated ✓</text>
        </g>
      </svg>

      <div className="aos-dots" aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} className={beat === i ? 'is-on' : ''} />)}
      </div>
    </div>
  );
}

export function SceneMultiBranchHero() {
  const reduced = usePrefersReducedMotion();
  const [beat, setBeat] = useState(0);
  const labels = [
    'Main Shop updates staff & bills',
    'City Shop updates stock & bills',
    'Owner sees all shops in 1 login ✓',
  ];

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => setBeat((b) => (b + 1) % 3), 2400);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className="aos-card aos-card--dark" aria-label="Automated multi-branch shops connected to 1 owner laptop">
      <div className="aos-top">
        <span className="aos-step-badge">{labels[beat]}</span>
      </div>

      <svg viewBox="0 0 380 170" className="aos-svg" aria-hidden="true">
        <path d="M88 55 L190 95 M292 55 L190 95" stroke="#9ADBD5" strokeWidth="2" strokeDasharray="5 5" fill="none" />

        {/* Left Shop */}
        <g opacity={beat === 0 || beat === 2 ? 1 : 0.65}>
          <path d="M38 36 L44 24 H116 L122 36 Z" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.2" />
          <rect x="42" y="36" width="76" height="40" rx="4" fill="#FBFCFC" />
          <text x="80" y="59" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#101A1A">Main Shop</text>
        </g>

        {/* Right Shop */}
        <g opacity={beat === 1 || beat === 2 ? 1 : 0.65}>
          <path d="M258 36 L264 24 H336 L342 36 Z" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.2" />
          <rect x="262" y="36" width="76" height="40" rx="4" fill="#FBFCFC" />
          <text x="300" y="59" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#101A1A">City Shop</text>
        </g>

        {/* Center Owner Laptop */}
        <g>
          <rect x="130" y="88" width="120" height="58" rx="6" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2" />
          <path d="M116 148 H264 L256 156 H124 Z" fill="#9ADBD5" />
          <text x="190" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">1 OWNER LOGIN</text>
          <text x="190" y="130" textAnchor="middle" fontSize="8" fontWeight="600" fill="#9ADBD5">Separate Staff &amp; Stock</text>
        </g>
      </svg>

      <div className="aos-dots" aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} className={beat === i ? 'is-on' : ''} />)}
      </div>
    </div>
  );
}
