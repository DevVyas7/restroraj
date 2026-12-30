import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './film.css';

const BOWL_INFO = {
  orders: 'Orders: Guests scan table QR or staff punch items in seconds.',
  kitchen: 'Kitchen: Orders reach the kitchen screen or thermal KOT printer.',
  bill: 'Bill: Prints CGST + SGST bills and accepts Cash, UPI, or Card.',
  stock: 'Stock: Ingredients drop automatically by recipe with every sale.',
  staff: 'Staff: Waiter approves table orders and tracks shifts.',
  khata: 'Khata: Tracks customer credit bills and sends gentle reminders.',
};

const BOWLS = [
  { id: 'orders', label: 'Orders', cx: 162, cy: 96 },
  { id: 'kitchen', label: 'Kitchen', cx: 398, cy: 96 },
  { id: 'khata', label: 'Khata', cx: 102, cy: 174 },
  { id: 'bill', label: 'Bill', cx: 458, cy: 174 },
  { id: 'staff', label: 'Staff', cx: 168, cy: 250 },
  { id: 'stock', label: 'Stock', cx: 392, cy: 250 },
];

export function HeroFilmCanvas() {
  const wrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(reducedMotion ? 6400 : 0);
  const [hoveredBowl, setHoveredBowl] = useState(null);
  const [pinnedBowl, setPinnedBowl] = useState(null);
  const activeBowl = hoveredBowl || pinnedBowl;

  useEffect(() => {
    if (reducedMotion) {
      setElapsedMs(6400);
    }
  }, [reducedMotion]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return undefined;
    const tick = window.setInterval(() => {
      setElapsedMs((prev) => (prev + 100) % 7000);
    }, 100);
    return () => window.clearInterval(tick);
  }, [inView, reducedMotion]);

  // 7-second story timeline (0..7000ms)
  const ticketDropped = elapsedMs >= 200;
  const ordersFilled = elapsedMs >= 1000;
  const kitchenFilled = elapsedMs >= 2100;
  const billShown = elapsedMs >= 3200;
  const stockDropped = elapsedMs >= 4200;
  const staffReady = elapsedMs >= 5100;

  // Smooth count-up between 5.8s and 6.6s (₹11,560 -> ₹12,400)
  let totalAmount = 11560;
  if (elapsedMs >= 6500) {
    totalAmount = 12400;
  } else if (elapsedMs > 5700) {
    const p = (elapsedMs - 5700) / 800;
    totalAmount = Math.round(11560 + (12400 - 11560) * p);
  }
  const formattedTotal = `₹${totalAmount.toLocaleString('en-IN')}`;

  return (
    <figure
      ref={wrapRef}
      className="ht-wrap"
      aria-label="Animated steel thali with six glass katoris for Orders, Kitchen, Bill, Stock, Staff, and Khata showing a Table 4 order updating Today's total from ₹11,560 to ₹12,400"
    >
      <svg viewBox="0 0 560 326" className="ht-svg" role="img" aria-hidden="true">
        <defs>
          <clipPath id="ht-clip-orders"><ellipse cx="162" cy="96" rx="46" ry="30" /></clipPath>
          <clipPath id="ht-clip-kitchen"><ellipse cx="398" cy="96" rx="46" ry="30" /></clipPath>
          <clipPath id="ht-clip-stock"><ellipse cx="392" cy="250" rx="46" ry="30" /></clipPath>
        </defs>

        {/* Soft Ground Shadow under angled Thali */}
        <ellipse cx="280" cy="186" rx="252" ry="130" fill="#CBD5D5" opacity="0.55" />

        {/* Steel Thali Outer Rim (slight perspective angle) */}
        <ellipse cx="280" cy="174" rx="252" ry="128" fill="#CBD5D5" stroke="#FBFCFC" strokeWidth="2.5" />
        <ellipse cx="280" cy="174" rx="238" ry="118" fill="#E6EBEB" stroke="#9ADBD5" strokeWidth="1.2" />
        <ellipse cx="280" cy="174" rx="228" ry="111" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.5" />

        {/* Subtle Inner Thali Rim Highlight */}
        <path
          d="M66 154 C 108 78, 452 78, 494 154"
          fill="none"
          stroke="#FBFCFC"
          strokeWidth="2.2"
          opacity="0.85"
        />

        {/* Dropping Order Ticket "Table 4" */}
        <g className={`ht-ticket ${ticketDropped ? 'is-dropped' : ''}`}>
          <path
            d="M242 62 H318 V108 L312 104 L306 108 L300 104 L294 108 L288 104 L282 108 L276 104 L270 108 L264 104 L258 108 L252 104 L242 108 Z"
            fill="#FBFCFC"
            stroke="#0F5C5C"
            strokeWidth="1.8"
          />
          <text x="280" y="81" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F5C5C">Table 4</text>
          <text x="280" y="96" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#4F5E5E">New Order</text>
        </g>

        {/* Centre Platter Hub: Today ₹11,560 -> ₹12,400 */}
        <ellipse cx="280" cy="176" rx="74" ry="42" fill="#0B4A4A" stroke="#9ADBD5" strokeWidth="2.2" />
        <ellipse cx="280" cy="176" rx="68" ry="37" fill="#0F5C5C" />
        <text x="280" y="166" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#9ADBD5">Today</text>
        <text x="280" y="189" textAnchor="middle" fontSize="19" fontWeight="700" fill="#FBFCFC">{formattedTotal}</text>

        {/* 6 Glass-like Katoris */}
        {BOWLS.map((b) => {
          const isSelected = activeBowl === b.id;
          return (
            <g
              key={b.id}
              className="ht-katori"
              onMouseEnter={() => setHoveredBowl(b.id)}
              onMouseLeave={() => setHoveredBowl(null)}
              onClick={() => setPinnedBowl((prev) => (prev === b.id ? null : b.id))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPinnedBowl((prev) => (prev === b.id ? null : b.id));
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={BOWL_INFO[b.id]}
            >
              {/* Soft Bowl Shadow */}
              <ellipse cx={b.cx} cy={b.cy + 5} rx="50" ry="32" fill="#CBD5D5" opacity="0.65" />

              {/* Glass-like Outer Bowl */}
              <ellipse
                cx={b.cx}
                cy={b.cy}
                rx="49"
                ry="32"
                fill="#FBFCFC"
                stroke={isSelected ? '#12752A' : '#5FB3AD'}
                strokeWidth={isSelected ? 2.6 : 1.8}
              />

              {/* Bowl Liquid / State Fill */}
              {b.id === 'orders' && (
                <g clipPath="url(#ht-clip-orders)">
                  <rect
                    x={b.cx - 50}
                    y={ordersFilled ? b.cy - 30 : b.cy + 32}
                    width="100"
                    height="64"
                    fill="#D5E6E5"
                    className="ht-liquid"
                  />
                  {ordersFilled && (
                    <path
                      d={`M${b.cx - 50} ${b.cy - 18} Q ${b.cx - 25} ${b.cy - 24}, ${b.cx} ${b.cy - 18} T ${b.cx + 50} ${b.cy - 18} V ${b.cy + 34} H ${b.cx - 50} Z`}
                      fill="#9ADBD5"
                      opacity="0.55"
                    />
                  )}
                </g>
              )}

              {b.id === 'kitchen' && (
                <g clipPath="url(#ht-clip-kitchen)">
                  <rect
                    x={b.cx - 50}
                    y={kitchenFilled ? b.cy - 30 : b.cy + 32}
                    width="100"
                    height="64"
                    fill="#D5E6E5"
                    className="ht-liquid"
                  />
                  {kitchenFilled && (
                    <path
                      d={`M${b.cx - 50} ${b.cy - 18} Q ${b.cx - 25} ${b.cy - 24}, ${b.cx} ${b.cy - 18} T ${b.cx + 50} ${b.cy - 18} V ${b.cy + 34} H ${b.cx - 50} Z`}
                      fill="#9ADBD5"
                      opacity="0.55"
                    />
                  )}
                </g>
              )}

              {b.id === 'stock' && (
                <g clipPath="url(#ht-clip-stock)">
                  <rect
                    x={b.cx - 50}
                    y={stockDropped ? b.cy + 6 : b.cy - 10}
                    width="100"
                    height="40"
                    fill={stockDropped ? '#E6EBEB' : '#D5E6E5'}
                    className="ht-liquid"
                  />
                </g>
              )}

              {/* Glass Rim Specular Highlight */}
              <ellipse
                cx={b.cx}
                cy={b.cy}
                rx="45"
                ry="28"
                fill="none"
                stroke="#FBFCFC"
                strokeWidth="1.2"
                opacity="0.9"
              />

              {/* Bowl Label & Live Value */}
              <text x={b.cx} y={b.cy - 3} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#101A1A">
                {b.label}
              </text>

              {b.id === 'orders' && (
                <text x={b.cx} y={b.cy + 14} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0F5C5C">
                  {ordersFilled ? 'Table 4 In' : 'Ready'}
                </text>
              )}
              {b.id === 'kitchen' && (
                <text x={b.cx} y={b.cy + 14} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0F5C5C">
                  {kitchenFilled ? 'Cooking' : 'Waiting'}
                </text>
              )}
              {b.id === 'bill' && (
                <text x={b.cx} y={b.cy + 14} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={billShown ? '#12752A' : '#4F5E5E'}>
                  {billShown ? '₹840' : 'GST Bill'}
                </text>
              )}
              {b.id === 'stock' && (
                <text x={b.cx} y={b.cy + 14} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={stockDropped ? '#A84300' : '#0F5C5C'}>
                  {stockDropped ? '1.8 kg' : '2.0 kg'}
                </text>
              )}
              {b.id === 'staff' && (
                <text x={b.cx} y={b.cy + 14} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={staffReady ? '#12752A' : '#4F5E5E'}>
                  {staffReady ? 'Waiter OK' : 'On shift'}
                </text>
              )}
              {b.id === 'khata' && (
                <text x={b.cx} y={b.cy + 13} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#4F5E5E">
                  For credit bills
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Interactive Bowl Info */}
      <div className="ht-footer">
        <div className="ht-controls">
          <span className="ht-info-pill" aria-live="polite">
            {activeBowl ? BOWL_INFO[activeBowl] : 'Tap or hover a bowl to see what it does'}
          </span>
        </div>
      </div>
    </figure>
  );
}
