import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './film.css';

gsap.registerPlugin(ScrollTrigger);

const JOURNEY_STEPS = [
  {
    key: 'qr',
    num: 1,
    title: 'Customer scans QR',
    desc: 'Guest scans the table QR in their phone browser and places the order.',
  },
  {
    key: 'waiter',
    num: 2,
    title: 'Waiter approves it',
    desc: 'Alert goes to one waiter first. Staff tap OK before it reaches the kitchen.',
  },
  {
    key: 'kitchen',
    num: 3,
    title: 'Order slip in kitchen',
    desc: 'Thermal printer drops Slip #4 right above the stove so cooking begins.',
  },
  {
    key: 'bill',
    num: 4,
    title: 'Bill is generated',
    desc: 'Prints the GST bill with CGST and SGST, and opens the cash drawer.',
  },
  {
    key: 'stock',
    num: 5,
    title: 'Stock is updated',
    desc: 'Paneer and butter drop automatically by recipe with low-stock alerts.',
  },
  {
    key: 'income',
    num: 6,
    title: 'Added to income sheet',
    desc: "Paid bill adds to today's income sheet and updates your daily total.",
  },
];

export function RestroScrollJourney() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const [soldDish, setSoldDish] = useState(false);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 860px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const items = gsap.utils.toArray('.rsj-step', root);
        items.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 52%',
            end: 'bottom 52%',
            invalidateOnRefresh: true,
            onEnter: () => setActive(idx),
            onEnterBack: () => setActive(idx),
          });
        });
      }, root);
      return () => ctx.revert();
    });

    mm.add('(max-width: 859px)', () => {
      const stickyCol = root.querySelector('.rsj-sticky-col');
      const items = Array.from(root.querySelectorAll('.rsj-step'));
      if (!items.length) return undefined;

      let rafId = null;
      const syncMobileStep = () => {
        rafId = null;
        const stickyBottom = stickyCol
          ? stickyCol.getBoundingClientRect().bottom
          : window.innerHeight * 0.35;

        let nextIdx = items.length - 1;
        for (let i = 0; i < items.length; i += 1) {
          const r = items[i].getBoundingClientRect();
          if (r.top + r.height * 0.45 >= stickyBottom) {
            nextIdx = i;
            break;
          }
        }
        setActive(nextIdx);
      };

      const onScroll = () => {
        if (rafId == null) {
          rafId = window.requestAnimationFrame(syncMobileStep);
        }
      };

      syncMobileStep();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (rafId != null) window.cancelAnimationFrame(rafId);
      };
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (JOURNEY_STEPS[active].key !== 'stock') return undefined;
    if (reduced) {
      setSoldDish(true);
      return undefined;
    }

    setSoldDish(false);
    const initialDrop = window.setTimeout(() => setSoldDish(true), 600);
    const cycle = window.setInterval(() => {
      setSoldDish((s) => !s);
    }, 2600);

    return () => {
      window.clearTimeout(initialDrop);
      window.clearInterval(cycle);
    };
  }, [active]);

  const pct = (active / (JOURNEY_STEPS.length - 1)) * 100;
  const currentKey = JOURNEY_STEPS[active].key;

  return (
    <div ref={sectionRef} className="rsj-grid" aria-label="Scroll-linked 6-step restaurant journey">
      {/* Left: Scrollable numbered steps with growing vertical progress rail */}
      <div className="rsj-rail-col">
        <ol className="rsj-steps">
          <div className="rsj-rail-line" aria-hidden="true">
            <div className="rsj-rail-fill" style={{ height: `${pct}%` }} />
          </div>
          {JOURNEY_STEPS.map((s, idx) => (
            <li
              key={s.key}
              className={`rsj-step ${idx === active ? 'is-active' : idx < active ? 'is-done' : ''}`}
            >
              <button
                type="button"
                className="rsj-step-btn"
                onClick={() => setActive(idx)}
                aria-current={idx === active ? 'step' : undefined}
              >
                <span className="rsj-num">{s.num}</span>
                <div className="rsj-step-text">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Right: Sticky realistic cutaway & mechanical object stage */}
      <div className="rsj-sticky-col">
        <div className="rsj-card">
          <div className="rsj-card-head">
            <span className="rsj-meal-pill">Table 4 · 2× Paneer Tikka, 4× Butter Naan · ₹840</span>
          </div>

          <div className="rsj-stage rsj-stage--deep" key={currentKey}>
            {currentKey === 'qr' && (
              <div className="rsj-scene">
                <svg viewBox="0 0 360 250" className="rsj-svg" aria-label="Customer scanning table QR code with phone browser to place order">
                  <defs>
                    <clipPath id="rsj-qr-beam-clip">
                      <rect x="42" y="88" width="96" height="96" rx="8" />
                    </clipPath>
                  </defs>

                  <rect x="30" y="50" width="116" height="154" rx="10" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2" />
                  <rect x="44" y="60" width="88" height="20" rx="4" fill="#0A4343" />
                  <text x="88" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9ADBD5">TABLE 4</text>

                  <rect x="44" y="88" width="88" height="88" rx="6" fill="#FBFCFC" />
                  <rect x="52" y="96" width="22" height="22" rx="2" fill="none" stroke="#101A1A" strokeWidth="3.5" />
                  <rect x="59" y="103" width="8" height="8" fill="#101A1A" />
                  <rect x="102" y="96" width="22" height="22" rx="2" fill="none" stroke="#101A1A" strokeWidth="3.5" />
                  <rect x="109" y="103" width="8" height="8" fill="#101A1A" />
                  <rect x="52" y="146" width="22" height="22" rx="2" fill="none" stroke="#101A1A" strokeWidth="3.5" />
                  <rect x="59" y="153" width="8" height="8" fill="#101A1A" />
                  <rect x="82" y="100" width="10" height="10" fill="#0F5C5C" />
                  <rect x="82" y="118" width="12" height="12" fill="#101A1A" />
                  <rect x="102" y="126" width="16" height="10" fill="#101A1A" />
                  <rect x="84" y="142" width="14" height="14" fill="#0F5C5C" />
                  <rect x="106" y="146" width="14" height="18" fill="#101A1A" />

                  <g clipPath="url(#rsj-qr-beam-clip)">
                    <rect className="rsj-mech-scan-line" x="44" y="90" width="88" height="4" fill="#12752A" />
                  </g>
                  <text x="88" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#D5E6E5">SCAN TO ORDER</text>

                  <path d="M150 128 H174" stroke="#9ADBD5" strokeWidth="2.5" strokeDasharray="4 4" className="rsj-mech-dash-flow" />
                  <polygon points="174,123 184,128 174,133" fill="#9ADBD5" />

                  <rect x="190" y="26" width="142" height="198" rx="16" fill="#0A4343" stroke="#9ADBD5" strokeWidth="2.4" />
                  <rect x="242" y="34" width="38" height="5" rx="2.5" fill="#0F5C5C" />
                  <rect x="198" y="46" width="126" height="168" rx="10" fill="#FBFCFC" />

                  <rect x="204" y="54" width="114" height="22" rx="5" fill="#D5E6E5" />
                  <text x="261" y="69" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F5C5C">Table 4 Menu</text>

                  <rect x="204" y="84" width="114" height="34" rx="5" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1" />
                  <text x="212" y="99" fontSize="10.5" fontWeight="700" fill="#101A1A">2× Paneer Tikka</text>
                  <text x="212" y="113" fontSize="9.5" fontWeight="600" fill="#4F5E5E">₹560</text>

                  <rect x="204" y="124" width="114" height="34" rx="5" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1" />
                  <text x="212" y="139" fontSize="10.5" fontWeight="700" fill="#101A1A">4× Butter Naan</text>
                  <text x="212" y="153" fontSize="9.5" fontWeight="600" fill="#4F5E5E">₹240</text>

                  <g className="rsj-mech-tap-pulse">
                    <rect x="204" y="168" width="114" height="34" rx="6" fill="#0F5C5C" />
                    <text x="261" y="189" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FBFCFC">Place Order · ₹800</text>
                  </g>
                </svg>
                <p className="rsj-cap rsj-cap--light">Guest scans the Table 4 QR in their phone browser (no app needed)</p>
              </div>
            )}

            {currentKey === 'waiter' && (
              <div className="rsj-scene">
                <svg viewBox="0 0 360 250" className="rsj-svg" aria-label="Waiter phone receiving Table 4 alert and tapping Approve">
                  <rect x="30" y="28" width="160" height="196" rx="16" fill="#0A4343" stroke="#9ADBD5" strokeWidth="2.4" />
                  <rect x="38" y="44" width="144" height="164" rx="10" fill="#FBFCFC" />

                  <rect x="46" y="52" width="128" height="26" rx="5" fill="#0F5C5C" />
                  <text x="110" y="69" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#9ADBD5">WAITER ALERT · T4</text>

                  <rect x="46" y="86" width="128" height="66" rx="6" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.2" />
                  <text x="54" y="104" fontSize="10.5" fontWeight="700" fill="#101A1A">Table 4 · QR Order</text>
                  <text x="54" y="122" fontSize="10" fill="#4F5E5E">2× Paneer Tikka</text>
                  <text x="54" y="138" fontSize="10" fill="#4F5E5E">4× Butter Naan</text>

                  <g className="rsj-mech-tap-pulse">
                    <rect x="46" y="162" width="128" height="34" rx="6" fill="#12752A" />
                    <text x="110" y="183" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">Tap OK · Approve</text>
                  </g>

                  <path d="M196 126 H232" stroke="#9ADBD5" strokeWidth="2.5" strokeDasharray="4 4" className="rsj-mech-dash-flow" />
                  <polygon points="232,121 242,126 232,131" fill="#9ADBD5" />

                  <rect x="248" y="74" width="90" height="104" rx="10" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2" />
                  <circle cx="293" cy="108" r="15" fill="#12752A" stroke="#FBFCFC" strokeWidth="1.8" />
                  <path d="M286 108 L291 113 L301 103" fill="none" stroke="#FBFCFC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="293" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">Approved</text>
                  <text x="293" y="160" textAnchor="middle" fontSize="9.5" fill="#D5E6E5">To Kitchen</text>
                </svg>
                <p className="rsj-cap rsj-cap--light">Waiter taps OK before the order is sent to the kitchen</p>
              </div>
            )}

            {currentKey === 'kitchen' && (
              <div className="rsj-scene">
                <svg viewBox="0 0 360 250" className="rsj-svg" aria-label="Thermal printer dropping Kitchen Slip #4 above cutaway cooking vessel">
                  <defs>
                    <clipPath id="rsj-handi-clip">
                      <rect x="85" y="118" width="190" height="82" rx="14" />
                    </clipPath>
                    <clipPath id="rsj-kot-slot-clip">
                      <rect x="130" y="30" width="100" height="72" />
                    </clipPath>
                  </defs>

                  <rect x="112" y="10" width="136" height="26" rx="6" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.8" />
                  <rect x="134" y="29" width="92" height="5" rx="2" fill="#0A4343" />
                  <circle cx="230" cy="22" r="3.5" fill="#9ADBD5" />

                  <g clipPath="url(#rsj-kot-slot-clip)">
                    <g className="rsj-mech-receipt-drop">
                      <path
                        d="M124 30 H236 V96 L228 91 L220 96 L212 91 L204 96 L196 91 L188 96 L180 91 L172 96 L164 91 L156 96 L148 91 L140 96 L132 91 L124 96 Z"
                        fill="#FBFCFC"
                        stroke="#CBD5D5"
                        strokeWidth="1.2"
                      />
                      <text x="180" y="49" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F5C5C">KITCHEN SLIP #4</text>
                      <text x="180" y="66" textAnchor="middle" fontSize="10" fontWeight="600" fill="#101A1A">2× Paneer Tikka</text>
                      <text x="180" y="81" textAnchor="middle" fontSize="10" fontWeight="600" fill="#101A1A">4× Butter Naan</text>
                    </g>
                  </g>

                  <rect x="78" y="112" width="204" height="94" rx="18" fill="#0B4A4A" stroke="#9ADBD5" strokeWidth="2.5" />
                  <rect x="60" y="128" width="18" height="10" rx="4" fill="#9ADBD5" />
                  <rect x="282" y="128" width="18" height="10" rx="4" fill="#9ADBD5" />

                  <rect x="85" y="118" width="190" height="82" rx="14" fill="#0A4343" />
                  <g clipPath="url(#rsj-handi-clip)">
                    <rect x="85" y="152" width="190" height="58" fill="#A84300" />
                    <g className="rsj-mech-wave-back" transform="translate(85, 146)">
                      <path d="M0 6 Q 45 -6, 95 6 T 190 6 T 285 6 T 380 6 V 60 H 0 Z" fill="#B5743C" opacity="0.65" />
                    </g>
                    <g className="rsj-mech-wave-front" transform="translate(85, 152)">
                      <path d="M0 6 Q 45 16, 95 6 T 190 6 T 285 6 T 380 6 V 60 H 0 Z" fill="#A84300" />
                    </g>
                    <circle className="rsj-mech-bubble b1" cx="130" cy="186" r="4" fill="#FBFCFC" />
                    <circle className="rsj-mech-bubble b2" cx="180" cy="192" r="3" fill="#FBFCFC" />
                    <circle className="rsj-mech-bubble b3" cx="228" cy="185" r="4.5" fill="#FBFCFC" />
                  </g>

                  <rect x="104" y="214" width="152" height="10" rx="4" fill="#0F5C5C" />
                  <path d="M132 214 C128 205 137 200 137 194 C143 201 145 206 141 214 Z" fill="#A84300" className="rsj-mech-flame" />
                  <path d="M176 214 C172 205 181 200 181 194 C187 201 189 206 185 214 Z" fill="#A84300" className="rsj-mech-flame" />
                  <path d="M218 214 C214 205 223 200 223 194 C229 201 231 206 227 214 Z" fill="#A84300" className="rsj-mech-flame" />
                </svg>
                <p className="rsj-cap rsj-cap--light">Kitchen slip prints right above the stove &amp; dishes start cooking</p>
              </div>
            )}

            {currentKey === 'bill' && (
              <div className="rsj-scene">
                <svg viewBox="0 0 360 250" className="rsj-svg" aria-label="Counter register printing GST Bill for ₹840 with sliding cash drawer">
                  <defs>
                    <clipPath id="rsj-bill-clip">
                      <rect x="200" y="14" width="90" height="100" />
                    </clipPath>
                  </defs>

                  <g clipPath="url(#rsj-bill-clip)">
                    <g className="rsj-mech-bill-rise">
                      <path
                        d="M202 22 H288 V110 L282 105 L276 110 L270 105 L264 110 L258 105 L252 110 L246 105 L240 110 L234 105 L228 110 L222 105 L216 110 L208 105 L202 110 Z"
                        fill="#FBFCFC"
                        stroke="#CBD5D5"
                        strokeWidth="1.4"
                      />
                      <text x="245" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F5C5C" className="rsj-bill-line l1">GST BILL</text>
                      <text x="245" y="58" textAnchor="middle" fontSize="9.5" fill="#4F5E5E" className="rsj-bill-line l2">CGST+SGST ₹40</text>
                      <text x="245" y="79" textAnchor="middle" fontSize="15" fontWeight="700" fill="#101A1A" className="rsj-bill-line l3">₹840</text>
                      <text x="245" y="97" textAnchor="middle" fontSize="10" fontWeight="700" fill="#12752A" className="rsj-bill-line l4">PAID</text>
                    </g>
                  </g>

                  <rect x="64" y="104" width="232" height="56" rx="8" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2" />
                  <rect x="82" y="117" width="98" height="30" rx="4" fill="#0A4343" stroke="#9ADBD5" strokeWidth="1.2" />
                  <text x="131" y="138" textAnchor="middle" fontSize="14" fontWeight="700" fill="#9ADBD5">₹840.00</text>
                  <rect x="206" y="104" width="76" height="7" rx="3" fill="#0A4343" />

                  <rect x="44" y="158" width="252" height="68" rx="6" fill="#0B4A4A" stroke="#9ADBD5" strokeWidth="1.8" />

                  <g className="rsj-mech-drawer-slide">
                    <rect x="52" y="170" width="236" height="46" rx="4" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.8" />
                    <rect x="70" y="160" width="64" height="14" rx="2" fill="#12752A" stroke="#9ADBD5" strokeWidth="1" />
                    <rect x="144" y="160" width="64" height="14" rx="2" fill="#12752A" stroke="#9ADBD5" strokeWidth="1" />
                    <rect x="218" y="160" width="52" height="14" rx="2" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1" />
                    <rect x="142" y="188" width="56" height="8" rx="4" fill="#9ADBD5" />
                    <circle cx="256" cy="192" r="4" fill="#0A4343" />
                  </g>
                </svg>
                <p className="rsj-cap rsj-cap--light">GST bill prints &amp; cash drawer records Cash, UPI, or Card</p>
              </div>
            )}

            {currentKey === 'stock' && (
              <div className="rsj-scene">
                <svg viewBox="0 0 360 212" className="rsj-svg" aria-label="Cutaway store room ingredient tanks dropping automatically when dish is billed">
                  <defs>
                    <clipPath id="rsj-milk-clip">
                      <rect x="46" y="34" width="104" height="132" rx="10" />
                    </clipPath>
                    <clipPath id="rsj-butter-clip">
                      <rect x="196" y="34" width="104" height="132" rx="10" />
                    </clipPath>
                  </defs>

                  <rect x="74" y="16" width="48" height="12" rx="4" fill="#9ADBD5" />
                  <rect x="42" y="28" width="112" height="144" rx="12" fill="#0A4343" stroke="#9ADBD5" strokeWidth="2.2" />
                  <g clipPath="url(#rsj-milk-clip)">
                    <rect
                      x="46"
                      y={soldDish ? 88 : 60}
                      width="104"
                      height={soldDish ? 88 : 116}
                      fill="#D5E6E5"
                      className="rsj-mech-level-drop"
                    />
                    <g className="rsj-mech-wave-front" transform={`translate(46, ${soldDish ? 84 : 56})`}>
                      <path d="M0 4 Q 26 -4, 52 4 T 104 4 T 156 4 T 208 4 V 25 H 0 Z" fill="#FBFCFC" />
                    </g>
                    <text x="98" y="132" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F5C5C">
                      {soldDish ? '1.8 kg' : '2.2 kg'}
                    </text>
                  </g>
                  <text x="98" y="195" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FBFCFC">Paneer Vat</text>

                  <line x1="170" y1="34" x2="170" y2="168" stroke="#9ADBD5" strokeWidth="1.5" />
                  {[44, 74, 104, 134, 164].map((y) => (
                    <line key={y} x1="164" y1={y} x2="176" y2={y} stroke="#9ADBD5" strokeWidth="1.5" />
                  ))}

                  <rect x="224" y="16" width="48" height="12" rx="4" fill={soldDish ? '#A84300' : '#9ADBD5'} />
                  <rect x="192" y="28" width="112" height="144" rx="12" fill="#0A4343" stroke={soldDish ? '#A84300' : '#9ADBD5'} strokeWidth="2.2" />
                  <g clipPath="url(#rsj-butter-clip)">
                    <rect
                      x="196"
                      y={soldDish ? 130 : 98}
                      width="104"
                      height={soldDish ? 48 : 78}
                      fill={soldDish ? '#A84300' : '#9ADBD5'}
                      className="rsj-mech-level-drop"
                    />
                    <text x="248" y="155" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={soldDish ? '#FBFCFC' : '#0B4A4A'}>
                      {soldDish ? '0.4 kg LOW!' : '0.6 kg'}
                    </text>
                  </g>
                  <text x="248" y="195" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={soldDish ? '#9ADBD5' : '#FBFCFC'}>
                    {soldDish ? 'Butter (Low Alert!)' : 'Butter Vat'}
                  </text>
                </svg>
                <p className="rsj-cap rsj-cap--light">Ingredients drop on their own when you sell a dish</p>
              </div>
            )}

            {currentKey === 'income' && (
              <div className="rsj-scene">
                <svg viewBox="0 0 360 250" className="rsj-svg" aria-label="Daily Income Sheet register book adding ₹840 from Table 4">
                  <rect x="44" y="18" width="272" height="214" rx="10" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2" />
                  <rect x="58" y="26" width="248" height="198" rx="6" fill="#FBFCFC" />
                  {[42, 68, 94, 120, 146, 172, 198].map((y) => (
                    <rect key={y} x="38" y={y} width="16" height="6" rx="3" fill="#9ADBD5" />
                  ))}

                  <rect x="68" y="34" width="228" height="28" rx="4" fill="#D5E6E5" />
                  <text x="78" y="52" fontSize="11" fontWeight="700" fill="#0F5C5C">TODAY&apos;S INCOME SHEET</text>
                  <text x="288" y="52" textAnchor="end" fontSize="10" fontWeight="700" fill="#0F5C5C">CASH + UPI</text>

                  <line x1="68" y1="86" x2="296" y2="86" stroke="#E6EBEB" strokeWidth="1.2" />
                  <text x="78" y="79" fontSize="10.5" fontWeight="600" fill="#4F5E5E">Table 1 · Paid (Cash)</text>
                  <text x="288" y="79" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#101A1A">₹620</text>

                  <line x1="68" y1="112" x2="296" y2="112" stroke="#E6EBEB" strokeWidth="1.2" />
                  <text x="78" y="105" fontSize="10.5" fontWeight="600" fill="#4F5E5E">Table 2 · Paid (UPI)</text>
                  <text x="288" y="105" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#101A1A">₹940</text>

                  <g>
                    <rect x="68" y="120" width="228" height="30" rx="4" fill="#12752A" />
                    <text x="78" y="139" fontSize="11" fontWeight="700" fill="#FBFCFC">Table 4 · Added</text>
                    <text x="288" y="139" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#FBFCFC">+₹840</text>
                  </g>

                  <rect x="68" y="164" width="228" height="46" rx="6" fill="#0B4A4A" />
                  <text x="80" y="183" fontSize="10" fontWeight="600" fill="#D5E6E5">DAY TOTAL</text>
                  <text x="80" y="200" fontSize="10" fill="#9ADBD5">Cash + UPI + Card</text>
                  <text x="284" y="196" textAnchor="end" fontSize="17" fontWeight="700" fill="#FBFCFC">₹12,400</text>
                </svg>
                <p className="rsj-cap rsj-cap--light">₹840 is added to today&apos;s income sheet automatically</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
