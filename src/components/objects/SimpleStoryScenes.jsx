import React, { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './SimpleStoryScenes.css';

/* ==========================================================================
   Bold, Solid, Self-Explanatory Real-World Illustrations
   Designed so ANY restaurant owner understands in 2 seconds without reading
   Exact README Section 3 palette + preview status colours (#12752A, #A84300, #A51B1B, #005BAB)
   ========================================================================== */

export function HeroStoryLoop({ steps }) {
  const reduced = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (reduced) return undefined;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % steps.length), 2600);
    return () => window.clearInterval(t);
  }, [reduced, steps.length]);

  const current = steps[idx];

  return (
    <div className="sss-hero-box" aria-label="Automated visual story">
      <div className="sss-hero-bar">
        <span className="sss-sample-tag">SAMPLE</span>
        <span className="sss-step-pill">
          Step {idx + 1} of {steps.length}: <strong>{current.caption}</strong>
        </span>
      </div>

      <div className="sss-hero-stage" key={idx}>
        {current.art}
      </div>

      <div className="sss-tabs-row">
        {steps.map((s, i) => (
          <button
            key={s.caption}
            type="button"
            className={`sss-mini-dot ${idx === i ? 'is-on' : ''}`}
            onClick={() => setIdx(i)}
            aria-label={`Show step ${i + 1}: ${s.caption}`}
          >
            <span>{i + 1}. {s.short}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Individual Bold Solid Illustrations ---------- */

export function ArtTableGuests() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Floor shadow circle */}
      <ellipse cx="130" cy="130" rx="88" ry="12" fill="#0A4343" opacity="0.25" />
      {/* Left Guest */}
      <circle cx="58" cy="54" r="14" fill="#9ADBD5" />
      <path d="M36 104 C36 78 80 78 80 104 Z" fill="#157272" />
      {/* Right Guest */}
      <circle cx="202" cy="54" r="14" fill="#9ADBD5" />
      <path d="M180 104 C180 78 224 78 224 104 Z" fill="#5FB3AD" />
      {/* Dining Table */}
      <rect x="64" y="84" width="132" height="12" rx="5" fill="#FBFCFC" stroke="#0B4A4A" strokeWidth="2" />
      <rect x="124" y="96" width="12" height="34" fill="#0B4A4A" />
      <rect x="102" y="126" width="56" height="6" rx="3" fill="#0B4A4A" />
      {/* Food Bowl + Steam */}
      <path d="M96 84 C96 70 124 70 124 84 Z" fill="#A84300" />
      <path d="M106 66 C104 60 109 56 106 50" stroke="#9ADBD5" strokeWidth="2.2" fill="none" strokeLinecap="round" className="sss-steam" />
      <path d="M114 66 C112 60 117 56 114 50" stroke="#9ADBD5" strokeWidth="2.2" fill="none" strokeLinecap="round" className="sss-steam" />
      {/* QR Tent on Table */}
      <path d="M148 84 L154 62 H174 L180 84 Z" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.8" />
      <rect x="158" y="68" width="12" height="10" fill="#0F5C5C" />
      {/* Speech bubble */}
      <rect x="86" y="12" width="88" height="24" rx="12" fill="#FBFCFC" />
      <text x="130" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F5C5C">2× Paneer + Naan</text>
    </svg>
  );
}

export function ArtChefCooking() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Chef */}
      <path d="M56 34 C46 34 46 20 58 20 C62 10 86 10 90 20 C102 20 102 34 92 34 Z" fill="#FBFCFC" stroke="#0B4A4A" strokeWidth="2" />
      <rect x="58" y="34" width="32" height="8" fill="#D5E6E5" stroke="#0B4A4A" strokeWidth="1.5" />
      <circle cx="74" cy="54" r="14" fill="#9ADBD5" />
      <path d="M46 118 C46 82 102 82 102 118 Z" fill="#FBFCFC" stroke="#0B4A4A" strokeWidth="2" />
      {/* Stove & Pan */}
      <rect x="116" y="106" width="98" height="26" rx="4" fill="#0B4A4A" />
      {/* Orange Flame */}
      <path d="M148 106 C144 96 154 90 154 84 C162 92 164 98 160 106 Z" fill="#A84300" className="sss-flame" />
      <path d="M168 106 C164 96 174 90 174 84 C182 92 184 98 180 106 Z" fill="#A84300" className="sss-flame" />
      {/* Wok / Pan */}
      <path d="M126 80 H202 C202 98 186 104 164 104 C142 104 126 98 126 80 Z" fill="#157272" stroke="#9ADBD5" strokeWidth="2" />
      <line x1="202" y1="82" x2="226" y2="74" stroke="#9ADBD5" strokeWidth="4" strokeLinecap="round" />
      {/* Hanging Paper KOT Slip */}
      <rect x="136" y="14" width="60" height="44" rx="4" fill="#FBFCFC" stroke="#12752A" strokeWidth="2" />
      <text x="166" y="31" textAnchor="middle" fontSize="9" fontWeight="700" fill="#12752A">SLIP #4</text>
      <text x="166" y="45" textAnchor="middle" fontSize="8" fontWeight="600" fill="#101A1A">4 mins ✓</text>
    </svg>
  );
}

export function ArtBillPaid() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Printer */}
      <rect x="34" y="24" width="84" height="32" rx="6" fill="#0B4A4A" stroke="#9ADBD5" strokeWidth="2" />
      <circle cx="102" cy="36" r="3.5" fill="#9ADBD5" />
      {/* Unrolling Serrated Bill */}
      <path d="M46 48 H106 V134 L99 128 L92 134 L85 128 L78 134 L71 128 L64 134 L57 128 L50 134 L46 128 Z" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.6" />
      <text x="76" y="68" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">GST BILL</text>
      <text x="76" y="84" textAnchor="middle" fontSize="7" fill="#4F5E5E">CGST + SGST</text>
      <text x="76" y="106" textAnchor="middle" fontSize="14" fontWeight="700" fill="#101A1A">₹840</text>
      <text x="76" y="121" textAnchor="middle" fontSize="8" fontWeight="700" fill="#12752A">PAID ✓</text>
      {/* Green Cash Note + Coin */}
      <rect x="142" y="44" width="86" height="46" rx="6" fill="#12752A" stroke="#9ADBD5" strokeWidth="1.8" />
      <rect x="149" y="51" width="72" height="32" rx="3" fill="#D5E6E5" />
      <text x="185" y="73" textAnchor="middle" fontSize="16" fontWeight="700" fill="#12752A">₹</text>
      {/* UPI Badge */}
      <rect x="148" y="100" width="74" height="28" rx="14" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.8" />
      <text x="185" y="118" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">Cash / UPI ✓</text>
    </svg>
  );
}

export function ArtCafeCoffee() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Steam */}
      <path d="M84 44 C80 34 89 28 84 18" stroke="#9ADBD5" strokeWidth="2.8" fill="none" strokeLinecap="round" className="sss-steam" />
      <path d="M104 40 C100 30 109 24 104 14" stroke="#9ADBD5" strokeWidth="2.8" fill="none" strokeLinecap="round" className="sss-steam" />
      {/* Big Coffee Cup */}
      <path d="M58 54 H130 V96 C130 118 114 128 94 128 C74 128 58 118 58 96 Z" fill="#A84300" stroke="#FBFCFC" strokeWidth="2" />
      <path d="M130 64 H142 C152 64 152 90 142 90 H130" fill="none" stroke="#FBFCFC" strokeWidth="4" />
      <rect x="44" y="128" width="100" height="8" rx="4" fill="#FBFCFC" />
      <text x="94" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">LARGE</text>
      {/* Size & Add-on Pills */}
      <rect x="166" y="42" width="68" height="26" rx="13" fill="#FBFCFC" />
      <text x="200" y="59" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">S / M / L</text>
      <rect x="166" y="76" width="68" height="26" rx="13" fill="#9ADBD5" />
      <text x="200" y="93" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0B4A4A">+ Extra Shot</text>
    </svg>
  );
}

export function ArtLoyaltyGift() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Loyalty Punch Card */}
      <rect x="34" y="34" width="136" height="88" rx="10" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="2" />
      <rect x="34" y="34" width="136" height="26" rx="8" fill="#0F5C5C" />
      <text x="102" y="51" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9ADBD5">LOYALTY &amp; COUPONS</text>
      <circle cx="62" cy="86" r="12" fill="#12752A" />
      <circle cx="102" cy="86" r="12" fill="#12752A" />
      <circle cx="142" cy="86" r="12" fill="#A84300" />
      <text x="62" y="90" textAnchor="middle" fontSize="11" fill="#FBFCFC">✓</text>
      <text x="102" y="90" textAnchor="middle" fontSize="11" fill="#FBFCFC">✓</text>
      <text x="142" y="90" textAnchor="middle" fontSize="11" fill="#FBFCFC">★</text>
      {/* Gift Box */}
      <rect x="182" y="64" width="48" height="46" rx="5" fill="#A84300" />
      <rect x="178" y="54" width="56" height="12" rx="3" fill="#9ADBD5" />
      <rect x="202" y="54" width="8" height="56" fill="#FBFCFC" />
      <circle cx="206" cy="48" r="6" fill="#9ADBD5" />
    </svg>
  );
}

export function ArtQSRCounter() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Counter Desk */}
      <rect x="26" y="102" width="208" height="32" rx="5" fill="#0B4A4A" stroke="#9ADBD5" strokeWidth="1.5" />
      {/* Brass/Mint Bell */}
      <rect x="66" y="68" width="12" height="5" rx="2" fill="#9ADBD5" />
      <path d="M44 98 C44 74 100 74 100 98 Z" fill="#A84300" />
      <rect x="38" y="98" width="68" height="6" rx="3" fill="#FBFCFC" />
      {/* Big Token Board */}
      <rect x="118" y="24" width="102" height="72" rx="8" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="2" />
      <rect x="118" y="24" width="102" height="22" rx="6" fill="#0F5C5C" />
      <text x="169" y="39" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9ADBD5">NOW SERVING</text>
      <text x="169" y="76" textAnchor="middle" fontSize="24" fontWeight="700" fill="#12752A">#101</text>
    </svg>
  );
}

export function ArtTakeawayBag() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Parcel Bag */}
      <path d="M84 44 V30 C84 18 124 18 124 30 V44" fill="none" stroke="#9ADBD5" strokeWidth="4" />
      <rect x="62" y="44" width="84" height="88" rx="8" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="2" />
      <rect x="74" y="68" width="60" height="36" rx="6" fill="#0F5C5C" />
      <text x="104" y="83" textAnchor="middle" fontSize="8" fontWeight="700" fill="#9ADBD5">TAKEAWAY</text>
      <text x="104" y="97" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">Table T4</text>
      {/* Checkmark Circle */}
      <circle cx="182" cy="88" r="24" fill="#12752A" />
      <path d="M170 88 L178 96 L194 78" stroke="#FBFCFC" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function ArtTiffinDabba() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Sun (Lunch) & Moon (Dinner) */}
      <circle cx="54" cy="48" r="16" fill="#A84300" />
      <text x="54" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FBFCFC">LUNCH</text>
      {/* 3-Tier Tiffin */}
      <path d="M104 44 V24 C104 16 156 16 156 24 V44" fill="none" stroke="#9ADBD5" strokeWidth="3.5" />
      <rect x="96" y="44" width="68" height="26" rx="6" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="2" />
      <rect x="96" y="72" width="68" height="26" rx="6" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="2" />
      <rect x="96" y="100" width="68" height="28" rx="6" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="2" />
      <text x="130" y="61" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">24 Lunch</text>
      <text x="130" y="89" textAnchor="middle" fontSize="9" fontWeight="700" fill="#101A1A">18 Dinner</text>
      <text x="130" y="118" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">Plans ✓</text>
      {/* Moon */}
      <path d="M214 34 C202 36 198 54 210 62 C202 62 194 54 196 44 C198 36 206 32 214 34 Z" fill="#9ADBD5" />
      <text x="206" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FBFCFC">DINNER</text>
    </svg>
  );
}

export function ArtKhataLedger() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Open Red/Teal Khata Book */}
      <rect x="40" y="24" width="96" height="106" rx="6" fill="#A51B1B" />
      <rect x="40" y="24" width="16" height="106" rx="3" fill="#0A4343" />
      <rect x="64" y="40" width="60" height="36" rx="4" fill="#FBFCFC" />
      <text x="94" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#A51B1B">KHATA</text>
      <text x="94" y="69" textAnchor="middle" fontSize="8" fontWeight="600" fill="#101A1A">Ramesh ₹600</text>
      {/* Rupee Coin + Reminder Bell */}
      <circle cx="186" cy="60" r="24" fill="#12752A" stroke="#9ADBD5" strokeWidth="2" />
      <text x="186" y="67" textAnchor="middle" fontSize="20" fontWeight="700" fill="#FBFCFC">₹</text>
      <rect x="150" y="96" width="74" height="26" rx="13" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.5" />
      <text x="187" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">Reminder ✓</text>
    </svg>
  );
}

export function ArtMultiShops() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Lines */}
      <path d="M62 56 L130 96 M198 56 L130 96" stroke="#9ADBD5" strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
      {/* Left Shop */}
      <path d="M22 34 L28 20 H96 L102 34 Z" fill="#A84300" />
      <rect x="26" y="34" width="72" height="36" rx="4" fill="#FBFCFC" />
      <text x="62" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="#101A1A">Main Shop</text>
      {/* Right Shop */}
      <path d="M158 34 L164 20 H232 L238 34 Z" fill="#12752A" />
      <rect x="162" y="34" width="72" height="36" rx="4" fill="#FBFCFC" />
      <text x="198" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="#101A1A">City Shop</text>
      {/* Owner Laptop */}
      <rect x="76" y="88" width="108" height="46" rx="6" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2" />
      <path d="M64 134 H196 L188 142 H72 Z" fill="#9ADBD5" />
      <text x="130" y="110" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">1 OWNER LOGIN</text>
      <text x="130" y="124" textAnchor="middle" fontSize="8" fill="#9ADBD5">Sees all shops ✓</text>
    </svg>
  );
}

/* ---------- Distinct Section-2 Illustrations (Zero overlap with Heroes) ---------- */

export function ArtMergeSplitTables() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Table T1 & T2 merging */}
      <circle cx="62" cy="78" r="24" fill="#157272" stroke="#9ADBD5" strokeWidth="2" />
      <text x="62" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">T1</text>
      <text x="96" y="82" textAnchor="middle" fontSize="14" fontWeight="700" fill="#9ADBD5">+</text>
      <circle cx="130" cy="78" r="24" fill="#157272" stroke="#9ADBD5" strokeWidth="2" />
      <text x="130" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">T2</text>
      <text x="166" y="82" textAnchor="middle" fontSize="13" fontWeight="700" fill="#9ADBD5">→</text>
      {/* Merged Party Table */}
      <rect x="180" y="50" width="60" height="56" rx="12" fill="#FBFCFC" stroke="#12752A" strokeWidth="2" />
      <text x="210" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F5C5C">T1 + T2</text>
      <text x="210" y="90" textAnchor="middle" fontSize="8" fontWeight="700" fill="#12752A">Joined ✓</text>
      {/* Reserved badge */}
      <rect x="74" y="16" width="112" height="22" rx="11" fill="#005BAB" />
      <text x="130" y="30" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">Reserved · 8:00 PM</text>
    </svg>
  );
}

export function ArtQRWaiterConfirm() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Guest Phone */}
      <rect x="34" y="28" width="64" height="100" rx="10" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
      <rect x="44" y="42" width="44" height="18" rx="4" fill="#0F5C5C" />
      <text x="66" y="54" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FBFCFC">QR Order</text>
      <rect x="44" y="66" width="44" height="16" rx="4" fill="#D5E6E5" />
      <text x="66" y="77" textAnchor="middle" fontSize="7" fontWeight="600" fill="#0F5C5C">Call Staff</text>
      <rect x="44" y="88" width="44" height="16" rx="4" fill="#D5E6E5" />
      <text x="66" y="99" textAnchor="middle" fontSize="7" fontWeight="600" fill="#0F5C5C">Ask Bill</text>
      {/* Arrow */}
      <line x1="106" y1="78" x2="138" y2="78" stroke="#9ADBD5" strokeWidth="3" strokeDasharray="4 4" />
      {/* Waiter Confirming */}
      <circle cx="176" cy="54" r="15" fill="#9ADBD5" />
      <path d="M148 112 C148 80 204 80 204 112 Z" fill="#157272" />
      <rect x="192" y="62" width="44" height="28" rx="14" fill="#12752A" stroke="#FBFCFC" strokeWidth="1.5" />
      <text x="214" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FBFCFC">OK ✓</text>
    </svg>
  );
}

export function ArtSplitBillPay() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Main Bill */}
      <rect x="92" y="14" width="76" height="44" rx="6" fill="#FBFCFC" />
      <text x="130" y="33" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4F5E5E">TOTAL BILL</text>
      <text x="130" y="49" textAnchor="middle" fontSize="13" fontWeight="700" fill="#101A1A">₹840</text>
      {/* Split arrows */}
      <path d="M110 60 L76 86 M150 60 L184 86" stroke="#9ADBD5" strokeWidth="2.5" fill="none" />
      {/* Half 1: Cash */}
      <rect x="30" y="86" width="84" height="48" rx="7" fill="#12752A" stroke="#9ADBD5" strokeWidth="1.5" />
      <text x="72" y="106" textAnchor="middle" fontSize="8" fontWeight="700" fill="#D5E6E5">CASH</text>
      <text x="72" y="123" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FBFCFC">₹420 ✓</text>
      {/* Half 2: UPI */}
      <rect x="146" y="86" width="84" height="48" rx="7" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="1.5" />
      <text x="188" y="106" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">UPI QR</text>
      <text x="188" y="123" textAnchor="middle" fontSize="12" fontWeight="700" fill="#12752A">₹420 ✓</text>
    </svg>
  );
}

export function ArtCafeBakerySearch() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Search bar */}
      <rect x="36" y="20" width="188" height="32" rx="16" fill="#FBFCFC" />
      <circle cx="56" cy="36" r="6" fill="none" stroke="#0F5C5C" strokeWidth="2" />
      <line x1="60" y1="40" x2="65" y2="45" stroke="#0F5C5C" strokeWidth="2" />
      <text x="136" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F5C5C">Search: Cold Coffee</text>
      {/* Croissant / Pastry + Iced Cup */}
      <ellipse cx="86" cy="100" rx="30" ry="16" fill="#A84300" />
      <ellipse cx="86" cy="96" rx="20" ry="9" fill="#D5E6E5" opacity="0.25" />
      <rect x="148" y="68" width="44" height="56" rx="6" fill="#9ADBD5" stroke="#FBFCFC" strokeWidth="2" />
      <line x1="170" y1="54" x2="178" y2="78" stroke="#FBFCFC" strokeWidth="3" strokeLinecap="round" />
      <text x="170" y="104" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0B4A4A">₹160</text>
    </svg>
  );
}

export function ArtDietaryMarks() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Veg */}
      <rect x="36" y="34" width="88" height="40" rx="8" fill="#FBFCFC" />
      <rect x="48" y="46" width="16" height="16" rx="2" fill="none" stroke="#12752A" strokeWidth="2" />
      <circle cx="56" cy="54" r="4" fill="#12752A" />
      <text x="88" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#101A1A">Veg</text>
      {/* Egg */}
      <rect x="136" y="34" width="88" height="40" rx="8" fill="#FBFCFC" />
      <rect x="148" y="46" width="16" height="16" rx="2" fill="none" stroke="#A84300" strokeWidth="2" />
      <circle cx="156" cy="54" r="4" fill="#A84300" />
      <text x="188" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#101A1A">Egg</text>
      {/* Non-Veg */}
      <rect x="36" y="86" width="88" height="40" rx="8" fill="#FBFCFC" />
      <rect x="48" y="98" width="16" height="16" rx="2" fill="none" stroke="#A51B1B" strokeWidth="2" />
      <circle cx="56" cy="106" r="4" fill="#A51B1B" />
      <text x="90" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#101A1A">Non-Veg</text>
      {/* Jain */}
      <rect x="136" y="86" width="88" height="40" rx="8" fill="#9ADBD5" />
      <text x="180" y="110" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0B4A4A">Jain · Vegan</text>
    </svg>
  );
}

export function ArtCafeBirthdayOffer() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Birthday Cake */}
      <rect x="64" y="68" width="60" height="48" rx="6" fill="#FBFCFC" />
      <rect x="64" y="68" width="60" height="16" rx="4" fill="#A84300" />
      <rect x="91" y="44" width="6" height="24" fill="#9ADBD5" />
      <circle cx="94" cy="39" r="5" fill="#A84300" className="sss-flame" />
      {/* Offer Message Bubble */}
      <rect x="138" y="44" width="92" height="58" rx="10" fill="#12752A" stroke="#9ADBD5" strokeWidth="1.8" />
      <text x="184" y="67" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FBFCFC">Happy Birthday!</text>
      <text x="184" y="83" textAnchor="middle" fontSize="8" fill="#D5E6E5">Coupon Sent ✓</text>
    </svg>
  );
}

export function ArtCounterQRStand() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Counter Stand */}
      <path d="M44 126 H112 L104 114 H52 Z" fill="#0A4343" />
      <rect x="52" y="28" width="52" height="86" rx="6" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
      <rect x="52" y="28" width="52" height="18" rx="5" fill="#0F5C5C" />
      <text x="78" y="40" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#9ADBD5">COUNTER</text>
      <rect x="66" y="56" width="24" height="24" fill="none" stroke="#101A1A" strokeWidth="2.5" />
      <rect x="74" y="64" width="8" height="8" fill="#101A1A" />
      <text x="78" y="102" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F5C5C">Scan Menu</text>
      {/* Arrow -> Guest Phone */}
      <text x="130" y="82" textAnchor="middle" fontSize="16" fontWeight="700" fill="#9ADBD5">→</text>
      <rect x="152" y="28" width="64" height="100" rx="10" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
      <rect x="162" y="46" width="44" height="24" rx="5" fill="#12752A" />
      <text x="184" y="61" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FBFCFC">Order ✓</text>
      <text x="184" y="96" textAnchor="middle" fontSize="8" fontWeight="600" fill="#4F5E5E">No App</text>
    </svg>
  );
}

export function ArtCombinedCookList() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Clipboard */}
      <rect x="56" y="20" width="148" height="118" rx="8" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
      <rect x="96" y="12" width="68" height="16" rx="4" fill="#0A4343" />
      <text x="130" y="46" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">COOK LIST (ALL TOKENS)</text>
      <rect x="70" y="58" width="120" height="22" rx="5" fill="#D5E6E5" />
      <text x="130" y="73" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#101A1A">4× Masala Dosa</text>
      <rect x="70" y="86" width="120" height="22" rx="5" fill="#E6EBEB" />
      <text x="130" y="101" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#101A1A">3× Paneer Roll</text>
    </svg>
  );
}

export function ArtTiffinPlans() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Customer Card 1 */}
      <rect x="34" y="28" width="192" height="44" rx="8" fill="#FBFCFC" />
      <circle cx="58" cy="50" r="12" fill="#0F5C5C" />
      <text x="118" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#101A1A">Amit Patel</text>
      <text x="118" y="61" textAnchor="middle" fontSize="7.5" fill="#4F5E5E">Veg Full Plan</text>
      <rect x="170" y="40" width="44" height="20" rx="10" fill="#12752A" />
      <text x="192" y="53" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FBFCFC">Active</text>
      {/* Customer Card 2 */}
      <rect x="34" y="84" width="192" height="44" rx="8" fill="#D5E6E5" />
      <circle cx="58" cy="106" r="12" fill="#157272" />
      <text x="118" y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#101A1A">Neha Shah</text>
      <text x="118" y="117" textAnchor="middle" fontSize="7.5" fill="#4F5E5E">Lunch Only Plan</text>
      <rect x="170" y="96" width="44" height="20" rx="10" fill="#0F5C5C" />
      <text x="192" y="109" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FBFCFC">Active</text>
    </svg>
  );
}

export function ArtDeliveryScooter() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Road */}
      <line x1="26" y1="122" x2="234" y2="122" stroke="#9ADBD5" strokeWidth="3" strokeDasharray="8 6" />
      {/* Delivery Box + Wheels */}
      <rect x="64" y="54" width="46" height="36" rx="5" fill="#A84300" stroke="#FBFCFC" strokeWidth="1.5" />
      <text x="87" y="76" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">TIFFIN</text>
      <path d="M62 94 H152 L142 66 H124 V94" fill="#FBFCFC" stroke="#0B4A4A" strokeWidth="2" />
      <circle cx="76" cy="110" r="13" fill="#0A4343" stroke="#9ADBD5" strokeWidth="3" />
      <circle cx="144" cy="110" r="13" fill="#0A4343" stroke="#9ADBD5" strokeWidth="3" />
      {/* Distance / Charge Tag */}
      <rect x="166" y="34" width="70" height="36" rx="8" fill="#FBFCFC" />
      <text x="201" y="50" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">Fixed or</text>
      <text x="201" y="62" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#12752A">Per-km ₹</text>
    </svg>
  );
}

export function ArtBranchJars() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Divider wall */}
      <line x1="130" y1="20" x2="130" y2="136" stroke="#9ADBD5" strokeWidth="2" strokeDasharray="4 4" />
      {/* Main Shop Jar */}
      <rect x="44" y="34" width="46" height="10" rx="3" fill="#9ADBD5" />
      <rect x="38" y="44" width="58" height="62" rx="8" fill="#FBFCFC" />
      <rect x="42" y="68" width="50" height="34" rx="4" fill="#D5E6E5" />
      <text x="67" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FBFCFC">Main Stock</text>
      {/* City Shop Jar */}
      <rect x="170" y="34" width="46" height="10" rx="3" fill="#A84300" />
      <rect x="164" y="44" width="58" height="62" rx="8" fill="#FBFCFC" />
      <rect x="168" y="82" width="50" height="20" rx="4" fill="#E6EBEB" />
      <text x="193" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FBFCFC">City Stock</text>
    </svg>
  );
}

export function ArtStaffRoleLock() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Waiter Side: Allowed */}
      <rect x="28" y="28" width="94" height="98" rx="10" fill="#FBFCFC" />
      <circle cx="75" cy="54" r="12" fill="#0F5C5C" />
      <text x="75" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#101A1A">Waiter</text>
      <rect x="40" y="96" width="70" height="20" rx="10" fill="#12752A" />
      <text x="75" y="109" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FBFCFC">Orders ✓</text>
      {/* Sales Totals: Locked for Staff */}
      <rect x="138" y="28" width="94" height="98" rx="10" fill="#0A4343" stroke="#9ADBD5" strokeWidth="1.5" />
      <rect x="171" y="54" width="28" height="22" rx="4" fill="#9ADBD5" />
      <path d="M177 54 V46 C177 40 193 40 193 46 V54" fill="none" stroke="#9ADBD5" strokeWidth="3" />
      <text x="185" y="96" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FBFCFC">Total Sales</text>
      <text x="185" y="110" textAnchor="middle" fontSize="8" fill="#9ADBD5">Owner Only 🔒</text>
    </svg>
  );
}

export function ArtKhataReminder() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Phone sending gentle payment reminder */}
      <rect x="44" y="22" width="76" height="112" rx="12" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
      <rect x="54" y="38" width="56" height="32" rx="5" fill="#D5E6E5" />
      <text x="82" y="52" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">Monthly Due</text>
      <text x="82" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#A84300">12 days</text>
      <rect x="54" y="78" width="56" height="24" rx="12" fill="#12752A" />
      <text x="82" y="93" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FBFCFC">Remind ✓</text>
      {/* Message bubble to customer */}
      <path d="M126 76 H144" stroke="#9ADBD5" strokeWidth="2.5" strokeDasharray="4 4" />
      <rect x="148" y="48" width="84" height="54" rx="10" fill="#157272" stroke="#9ADBD5" strokeWidth="1.6" />
      <text x="190" y="71" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">Amit Patel</text>
      <text x="190" y="86" textAnchor="middle" fontSize="8" fill="#D5E6E5">Reminder sent ✓</text>
    </svg>
  );
}

export function ArtBranchReports() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Printed Report Sheet */}
      <rect x="46" y="20" width="168" height="116" rx="8" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
      <text x="130" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">19 REPORTS (SAMPLE)</text>
      {/* 5 Bars (Sand #B5743C strictly in chart) */}
      <rect x="68" y="80" width="16" height="28" rx="3" fill="#0F5C5C" />
      <rect x="92" y="68" width="16" height="40" rx="3" fill="#0F5C5C" />
      <rect x="116" y="74" width="16" height="34" rx="3" fill="#0F5C5C" />
      <rect x="140" y="60" width="16" height="48" rx="3" fill="#0F5C5C" />
      <rect x="164" y="52" width="16" height="56" rx="3" fill="#B5743C" />
      {/* PDF / Excel pills */}
      <rect x="74" y="114" width="46" height="16" rx="8" fill="#0F5C5C" />
      <text x="97" y="125" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FBFCFC">PDF</text>
      <rect x="136" y="114" width="52" height="16" rx="8" fill="#12752A" />
      <text x="162" y="125" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FBFCFC">EXCEL</text>
    </svg>
  );
}

export function ArtStockJarsMini() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Bowl sold -> Jar levels */}
      <path d="M28 84 H74 C74 102 62 110 51 110 C40 110 28 102 28 84 Z" fill="#A84300" />
      <text x="51" y="74" textAnchor="middle" fontSize="8" fontWeight="700" fill="#9ADBD5">1 Sold</text>
      <text x="92" y="96" textAnchor="middle" fontSize="14" fontWeight="700" fill="#9ADBD5">→</text>
      {/* Jar 1 */}
      <rect x="116" y="34" width="42" height="9" rx="3" fill="#9ADBD5" />
      <rect x="110" y="43" width="54" height="68" rx="8" fill="#FBFCFC" />
      <rect x="114" y="66" width="46" height="41" rx="4" fill="#D5E6E5" />
      <text x="137" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">Paneer ↓</text>
      {/* Jar 2 Low */}
      <rect x="188" y="34" width="42" height="9" rx="3" fill="#A84300" />
      <rect x="182" y="43" width="54" height="68" rx="8" fill="#FBFCFC" />
      <rect x="186" y="88" width="46" height="19" rx="4" fill="#E6EBEB" />
      <text x="209" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#9ADBD5">Butter Low!</text>
    </svg>
  );
}

export function ArtWaitTimeTickets() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* 3 Colour-Coded Kitchen Slips */}
      <rect x="24" y="34" width="64" height="88" rx="6" fill="#FBFCFC" stroke="#12752A" strokeWidth="2.5" />
      <text x="56" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#12752A">#101</text>
      <text x="56" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="#12752A">2m</text>
      <text x="56" y="102" textAnchor="middle" fontSize="8" fill="#4F5E5E">Fresh</text>

      <rect x="98" y="34" width="64" height="88" rx="6" fill="#FBFCFC" stroke="#A84300" strokeWidth="2.5" />
      <text x="130" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#A84300">#102</text>
      <text x="130" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="#A84300">10m</text>
      <text x="130" y="102" textAnchor="middle" fontSize="8" fill="#4F5E5E">Hurry</text>

      <rect x="172" y="34" width="64" height="88" rx="6" fill="#FBFCFC" stroke="#A51B1B" strokeWidth="2.5" />
      <text x="204" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#A51B1B">#103</text>
      <text x="204" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="#A51B1B">18m</text>
      <text x="204" y="102" textAnchor="middle" fontSize="8" fill="#A51B1B">Late!</text>
    </svg>
  );
}

export function ArtTakeawayTableMatch() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Parcel Bag */}
      <path d="M58 46 V34 C58 24 94 24 94 34 V46" fill="none" stroke="#9ADBD5" strokeWidth="3.5" />
      <rect x="40" y="46" width="72" height="78" rx="7" fill="#FBFCFC" />
      <rect x="50" y="66" width="52" height="32" rx="5" fill="#0F5C5C" />
      <text x="76" y="80" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#9ADBD5">PARCEL</text>
      <text x="76" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FBFCFC">Table T4</text>
      {/* Match Line -> Table Badge */}
      <line x1="120" y1="84" x2="152" y2="84" stroke="#9ADBD5" strokeWidth="2.5" strokeDasharray="4 4" />
      <circle cx="192" cy="84" r="30" fill="#12752A" stroke="#9ADBD5" strokeWidth="2" />
      <text x="192" y="81" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">Table T4</text>
      <text x="192" y="95" textAnchor="middle" fontSize="8" fill="#D5E6E5">Matched ✓</text>
    </svg>
  );
}

export function ArtLunchDinnerSheets() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Morning Lunch Sheet */}
      <rect x="30" y="26" width="92" height="102" rx="8" fill="#FBFCFC" />
      <circle cx="76" cy="46" r="10" fill="#A84300" />
      <text x="76" y="70" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">LUNCH LIST</text>
      <rect x="42" y="82" width="68" height="14" rx="4" fill="#D5E6E5" />
      <text x="76" y="92" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#101A1A">24 Tiffins</text>
      <rect x="42" y="102" width="68" height="14" rx="4" fill="#E6EBEB" />
      <text x="76" y="112" textAnchor="middle" fontSize="7.5" fill="#4F5E5E">No onion notes</text>

      {/* Evening Dinner Sheet */}
      <rect x="138" y="26" width="92" height="102" rx="8" fill="#D5E6E5" />
      <circle cx="184" cy="46" r="10" fill="#0B4A4A" />
      <text x="184" y="70" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0B4A4A">DINNER LIST</text>
      <rect x="150" y="82" width="68" height="14" rx="4" fill="#FBFCFC" />
      <text x="184" y="92" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#101A1A">18 Tiffins</text>
      <rect x="150" y="102" width="68" height="14" rx="4" fill="#FBFCFC" />
      <text x="184" y="112" textAnchor="middle" fontSize="7.5" fill="#4F5E5E">Extra roti notes</text>
    </svg>
  );
}

export function ArtBranchSwitchCard() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Switcher Tabs */}
      <rect x="34" y="22" width="60" height="26" rx="13" fill="#9ADBD5" />
      <text x="64" y="38" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0B4A4A">All</text>
      <rect x="100" y="22" width="60" height="26" rx="13" fill="#157272" stroke="#9ADBD5" strokeWidth="1.2" />
      <text x="130" y="38" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">Main</text>
      <rect x="166" y="22" width="60" height="26" rx="13" fill="#157272" stroke="#9ADBD5" strokeWidth="1.2" />
      <text x="196" y="38" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">City</text>
      {/* Unified Owner Screen */}
      <rect x="44" y="60" width="172" height="72" rx="8" fill="#FBFCFC" />
      <text x="130" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">Switch in 1 tap</text>
      <text x="130" y="102" textAnchor="middle" fontSize="8" fill="#4F5E5E">Main: Separate bills</text>
      <text x="130" y="116" textAnchor="middle" fontSize="8" fill="#4F5E5E">City: Separate bills</text>
    </svg>
  );
}

export function ArtMenuBookletMini() {
  return (
    <svg viewBox="0 0 260 155" className="sss-svg" aria-hidden="true">
      {/* Open Menu Booklet */}
      <rect x="36" y="30" width="96" height="92" rx="6" fill="#0B4A4A" stroke="#9ADBD5" strokeWidth="1.8" />
      <rect x="42" y="36" width="40" height="80" rx="2" fill="#FBFCFC" />
      <rect x="86" y="36" width="40" height="80" rx="2" fill="#FBFCFC" />
      <rect x="48" y="46" width="28" height="6" rx="2" fill="#0F5C5C" />
      <line x1="48" y1="62" x2="74" y2="62" stroke="#CBD5D5" strokeWidth="2.5" />
      <line x1="48" y1="72" x2="70" y2="72" stroke="#CBD5D5" strokeWidth="2.5" />
      <text x="150" y="82" textAnchor="middle" fontSize="14" fontWeight="700" fill="#9ADBD5">→</text>
      {/* Extracted Dish Card */}
      <rect x="166" y="44" width="64" height="64" rx="10" fill="#FBFCFC" />
      <circle cx="198" cy="68" r="10" fill="#12752A" />
      <path d="M193 68 L197 72 L204 64" stroke="#FBFCFC" strokeWidth="2.2" fill="none" />
      <text x="198" y="94" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">Saved ✓</text>
    </svg>
  );
}
