import React, { useEffect, useState } from 'react';
import './film.css';

const WHEEL_FEATURES = [
  { id: 'qr', short: 'QR Menu', label: 'Tables & QR', line1: 'Guests scan QR in phone browser.', line2: 'Waiter taps OK before kitchen.' },
  { id: 'kot', short: 'Kitchen', label: 'Kitchen Slips', line1: 'Thermal KOT slips print or show', line2: 'on screen with live wait times.' },
  { id: 'bill', short: 'GST Bills', label: 'GST Billing', line1: 'CGST + SGST bills, Cash, UPI or Card.', line2: 'Works smoothly even offline.' },
  { id: 'stock', short: 'Stock', label: 'Stock & Recipes', line1: 'Ingredients drop automatically by recipe', line2: 'with instant low-stock alerts.' },
  { id: 'khata', short: 'Khata', label: 'Customer Khata', line1: 'Track customer credit, ageing,', line2: 'and gentle payment reminders.' },
  { id: 'staff', short: 'Staff', label: 'Staff & Salary', line1: 'Attendance, shifts, advances,', line2: 'overtime, and monthly payslips.' },
  { id: 'reports', short: 'Reports', label: '19 Reports', line1: 'Sales, GST summaries, and cash counts', line2: 'ready in PDF and Excel.' },
  { id: 'shops', short: 'All Shops', label: 'Multi-Branch', line1: 'One owner login to switch branches', line2: 'or view all outlets together.' },
];

export function OneAppBento() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % WHEEL_FEATURES.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  const activeFeature = WHEEL_FEATURES[activeIdx];

  return (
    <div className="wheel-stage" aria-label="RestroRaj Restaurant Control Wheel showing 8 connected capabilities">
      <svg viewBox="0 0 860 396" className="wheel-svg" aria-label="Restaurant Control Wheel with 8 clickable feature spokes">
        {/* Outer Ring */}
        <circle cx="216" cy="198" r="150" fill="none" stroke="#D5E6E5" strokeWidth="24" />
        <circle cx="216" cy="198" r="150" fill="none" stroke="#5FB3AD" strokeWidth="1.8" strokeDasharray="5 7" />

        {/* Spokes & 8 Outer Nodes */}
        {WHEEL_FEATURES.map((item, idx) => {
          const angle = ((idx * 45 - 90) * Math.PI) / 180;
          const nx = 216 + Math.cos(angle) * 150;
          const ny = 198 + Math.sin(angle) * 150;
          const isSelected = idx === activeIdx;
          return (
            <g key={item.id} style={{ cursor: 'pointer' }} onClick={() => setActiveIdx(idx)}>
              <line
                x1="216"
                y1="198"
                x2={nx}
                y2={ny}
                stroke={isSelected ? '#12752A' : '#CBD5D5'}
                strokeWidth={isSelected ? 4 : 1.8}
              />
              <rect
                x={nx - 46}
                y={ny - 18}
                width="92"
                height="36"
                rx="18"
                fill={isSelected ? '#0F5C5C' : '#FBFCFC'}
                stroke={isSelected ? '#0B4A4A' : '#CBD5D5'}
                strokeWidth={isSelected ? 2.2 : 1.5}
              />
              <text
                x={nx}
                y={ny + 4.5}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill={isSelected ? '#FBFCFC' : '#101A1A'}
              >
                {item.short}
              </text>
            </g>
          );
        })}

        {/* Center Crown Hub */}
        <circle cx="216" cy="198" r="54" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="2.8" />
        <path d="M198 196 L193 178 L207 188 L216 172 L225 188 L239 178 L234 196 Z" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="1.4" />
        <text x="216" y="217" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9ADBD5">RESTRORAJ</text>

        {/* Right Live Preview Panel */}
        <rect x="434" y="105" width="404" height="186" rx="16" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.6" />
        <rect x="458" y="128" width="104" height="24" rx="12" fill="#12752A" />
        <text x="510" y="143.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">INCLUDED ✓</text>
        <text x="458" y="186" fontSize="24" fontWeight="700" fill="#101A1A">{activeFeature.label}</text>
        <text x="458" y="222" fontSize="13" fill="#4F5E5E">
          {activeFeature.line1}
        </text>
        <text x="458" y="244" fontSize="13" fill="#4F5E5E">
          {activeFeature.line2}
        </text>
      </svg>
    </div>
  );
}
