import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Pause } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './PreviewDemos.css';

const FLOW_STEPS = [
  { id: 1, short: '1. QR Scan' },
  { id: 2, short: '2. Waiter OK' },
  { id: 3, short: '3. Kitchen Slip' },
  { id: 4, short: '4. GST Bill' },
  { id: 5, short: '5. Stock Updated' },
  { id: 6, short: '6. Income Sheet' },
];

export function PreviewOptionAC() {
  const reduced = usePrefersReducedMotion();
  const [animate, setAnimate] = useState(!reduced);
  const [activeStep, setActiveStep] = useState(1);
  const [autoStockDrop, setAutoStockDrop] = useState(true);

  useEffect(() => {
    document.title = 'Realistic Animated Objects Demo | RestroRaj';
  }, []);

  useEffect(() => {
    if (!animate) return undefined;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev >= 6 ? 1 : prev + 1));
    }, 2800);
    return () => window.clearInterval(timer);
  }, [animate]);

  useEffect(() => {
    if (!animate) return undefined;
    const stockTimer = window.setInterval(() => {
      setAutoStockDrop((s) => !s);
    }, 2400);
    return () => window.clearInterval(stockTimer);
  }, [animate]);

  // Stock drops automatically with the flow or on its own automated cycle
  const soldDish = activeStep >= 5 || autoStockDrop;
  const incomeAdded = activeStep === 6;

  return (
    <div className={`pv-page ${animate ? 'pv-anim-on' : 'pv-anim-off'}`}>
      {/* Preview Switcher Banner */}
      <div className="pv-banner">
        <div className="container pv-banner__inner">
          <span>
            <strong>Realistic Animated Objects Demo:</strong> 6-Step Order to Income Sheet Flow (Live site unchanged)
          </span>
          <div className="pv-banner__links">
            <button
              type="button"
              className="pv-play-btn"
              onClick={() => setAnimate((a) => !a)}
            >
              {animate ? <Pause size={13} /> : <Play size={13} />}
              <span>{animate ? 'Pause Flow' : 'Play Flow'}</span>
            </button>
            <Link to="/preview-option-b" className="pv-switch-btn">
              Compare Option B <ArrowRight size={14} />
            </Link>
            <Link to="/" className="pv-back-link">Back to Live Site</Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="pv-head">
            <span className="eyebrow">Order to Income Sheet</span>
            <h1>One Order. Six Connected Machines.</h1>
            <p>
              Watch Table 4 go from QR scan to waiter approval, kitchen slip, GST bill, stock drop, and today&apos;s income sheet.
            </p>
          </div>

          {/* 6-Step Connected Stepper */}
          <div className="pv-flow-bar" role="tablist" aria-label="6-step restaurant order flow">
            {FLOW_STEPS.map((step) => (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={activeStep === step.id}
                className={`pv-flow-step ${activeStep === step.id ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveStep(step.id);
                }}
              >
                {step.short}
              </button>
            ))}
          </div>

          <div className="pv-real-grid">
            {/* 1. Customer Scans Table QR & Places Order */}
            <article className={`pv-real-card ${activeStep === 1 ? 'is-highlighted' : ''}`}>
              <div className="pv-real-stage">
                <svg viewBox="0 0 360 250" className="pv-real-svg" aria-label="Customer scanning table QR code with phone browser to place order">
                  <defs>
                    <clipPath id="qr-beam-clip">
                      <rect x="42" y="88" width="96" height="96" rx="8" />
                    </clipPath>
                  </defs>

                  {/* Table 4 Standee */}
                  <rect x="34" y="54" width="112" height="148" rx="10" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2" />
                  <rect x="48" y="64" width="84" height="18" rx="4" fill="#0A4343" />
                  <text x="90" y="76" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#9ADBD5">TABLE 4</text>

                  {/* QR Code Card on Standee */}
                  <rect x="46" y="90" width="88" height="88" rx="6" fill="#FBFCFC" />
                  {/* Realistic QR Finder Squares & Modules */}
                  <rect x="54" y="98" width="22" height="22" rx="2" fill="none" stroke="#101A1A" strokeWidth="3.5" />
                  <rect x="61" y="105" width="8" height="8" fill="#101A1A" />
                  <rect x="104" y="98" width="22" height="22" rx="2" fill="none" stroke="#101A1A" strokeWidth="3.5" />
                  <rect x="111" y="105" width="8" height="8" fill="#101A1A" />
                  <rect x="54" y="148" width="22" height="22" rx="2" fill="none" stroke="#101A1A" strokeWidth="3.5" />
                  <rect x="61" y="155" width="8" height="8" fill="#101A1A" />
                  <rect x="84" y="102" width="10" height="10" fill="#0F5C5C" />
                  <rect x="84" y="120" width="12" height="12" fill="#101A1A" />
                  <rect x="104" y="128" width="16" height="10" fill="#101A1A" />
                  <rect x="86" y="144" width="14" height="14" fill="#0F5C5C" />
                  <rect x="108" y="148" width="14" height="18" fill="#101A1A" />

                  {/* Animated Laser Scan Line */}
                  <g clipPath="url(#qr-beam-clip)">
                    <rect className="mech-scan-line" x="46" y="92" width="88" height="4" fill="#12752A" />
                  </g>
                  <text x="90" y="193" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#D5E6E5">SCAN MENU (NO APP)</text>

                  {/* Arrow to Customer Phone */}
                  <path d="M154 128 H184" stroke="#9ADBD5" strokeWidth="2.5" strokeDasharray="4 4" className="mech-dash-flow" />
                  <polygon points="184,123 194,128 184,133" fill="#9ADBD5" />

                  {/* Customer Smartphone Browser */}
                  <rect x="202" y="34" width="124" height="186" rx="16" fill="#0A4343" stroke="#9ADBD5" strokeWidth="2.4" />
                  <rect x="246" y="42" width="36" height="5" rx="2.5" fill="#0F5C5C" />
                  <rect x="210" y="54" width="108" height="154" rx="10" fill="#FBFCFC" />

                  <rect x="216" y="62" width="96" height="18" rx="4" fill="#D5E6E5" />
                  <text x="264" y="74" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">Table 4 Menu</text>

                  <rect x="216" y="88" width="96" height="28" rx="5" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1" />
                  <text x="223" y="101" fontSize="8" fontWeight="700" fill="#101A1A">2× Paneer Tikka</text>
                  <text x="223" y="112" fontSize="7" fill="#4F5E5E">₹560</text>

                  <rect x="216" y="122" width="96" height="28" rx="5" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1" />
                  <text x="223" y="135" fontSize="8" fontWeight="700" fill="#101A1A">4× Butter Naan</text>
                  <text x="223" y="146" fontSize="7" fill="#4F5E5E">₹240</text>

                  {/* Animated Place Order Button */}
                  <g className="mech-tap-pulse">
                    <rect x="216" y="164" width="96" height="30" rx="6" fill="#0F5C5C" />
                    <text x="264" y="183" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">Place Order · ₹800</text>
                  </g>
                </svg>
              </div>
              <div className="pv-real-body">
                <span className="pv-pill">1 · Customer QR Scan</span>
                <h3>Customer scans QR &amp; places order</h3>
                <p>Guest scans the Table 4 standee in their phone browser and taps Place Order. No app download needed.</p>
              </div>
            </article>

            {/* 2. Waiter Approves the Order */}
            <article className={`pv-real-card ${activeStep === 2 ? 'is-highlighted' : ''}`}>
              <div className="pv-real-stage">
                <svg viewBox="0 0 360 250" className="pv-real-svg" aria-label="Waiter phone receiving Table 4 alert and tapping Approve">
                  {/* Waiter Handheld Device */}
                  <rect x="44" y="34" width="146" height="186" rx="16" fill="#0A4343" stroke="#9ADBD5" strokeWidth="2.4" />
                  <rect x="52" y="50" width="130" height="154" rx="10" fill="#FBFCFC" />

                  {/* Incoming Bell Header */}
                  <rect x="60" y="58" width="114" height="24" rx="5" fill="#0F5C5C" />
                  <text x="117" y="73" textAnchor="middle" fontSize="8" fontWeight="700" fill="#9ADBD5">WAITER ALERT · T4</text>

                  {/* Order Card inside Waiter Screen */}
                  <rect x="60" y="90" width="114" height="58" rx="6" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.2" />
                  <text x="68" y="106" fontSize="8.5" fontWeight="700" fill="#101A1A">Table 4 · QR Order</text>
                  <text x="68" y="121" fontSize="7.5" fill="#4F5E5E">2× Paneer Tikka</text>
                  <text x="68" y="134" fontSize="7.5" fill="#4F5E5E">4× Butter Naan</text>

                  {/* Approve Button with Animated Tap */}
                  <g className="mech-tap-pulse">
                    <rect x="60" y="158" width="114" height="32" rx="6" fill="#12752A" />
                    <text x="117" y="178" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FBFCFC">Tap OK · Approve ✓</text>
                  </g>

                  {/* Signal Flowing to Kitchen */}
                  <path d="M198 126 H244" stroke="#9ADBD5" strokeWidth="2.5" strokeDasharray="4 4" className="mech-dash-flow" />
                  <polygon points="244,121 254,126 244,131" fill="#9ADBD5" />

                  {/* Kitchen Gate Box */}
                  <rect x="260" y="80" width="76" height="92" rx="10" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2" />
                  <circle cx="298" cy="112" r="14" fill="#12752A" stroke="#FBFCFC" strokeWidth="1.8" />
                  <path d="M292 112 L296 116 L305 107" fill="none" stroke="#FBFCFC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="298" y="142" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FBFCFC">Approved</text>
                  <text x="298" y="156" textAnchor="middle" fontSize="7" fill="#D5E6E5">Sent to Kitchen</text>
                </svg>
              </div>
              <div className="pv-real-body">
                <span className="pv-pill">2 · Waiter Approval</span>
                <h3>Waiter checks &amp; approves the order</h3>
                <p>Alert goes to one waiter first (moves to the next if nobody answers). Kitchen gets it only after staff tap OK.</p>
              </div>
            </article>

            {/* 3. Order Slip Generates in Kitchen */}
            <article className={`pv-real-card ${activeStep === 3 ? 'is-highlighted' : ''}`}>
              <div className="pv-real-stage">
                <svg viewBox="0 0 360 250" className="pv-real-svg" aria-label="Thermal printer dropping Kitchen Slip #4 above cutaway cooking vessel">
                  <defs>
                    <clipPath id="handi-clip">
                      <rect x="85" y="118" width="190" height="82" rx="14" />
                    </clipPath>
                    <clipPath id="kot-slot-clip">
                      <rect x="130" y="30" width="100" height="72" />
                    </clipPath>
                  </defs>

                  {/* Overhead KOT Printer */}
                  <rect x="112" y="10" width="136" height="26" rx="6" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.8" />
                  <rect x="134" y="29" width="92" height="5" rx="2" fill="#0A4343" />
                  <circle cx="230" cy="22" r="3.5" fill="#9ADBD5" />

                  {/* Sliding KOT Paper Slip */}
                  <g clipPath="url(#kot-slot-clip)">
                    <g className="mech-receipt-drop">
                      <path
                        d="M140 30 H220 V94 L214 89 L208 94 L202 89 L196 94 L190 89 L184 94 L178 89 L172 94 L166 89 L160 94 L154 89 L148 94 L140 89 Z"
                        fill="#FBFCFC"
                        stroke="#CBD5D5"
                        strokeWidth="1.2"
                      />
                      <text x="180" y="48" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">KITCHEN SLIP #4</text>
                      <text x="180" y="62" textAnchor="middle" fontSize="8" fontWeight="600" fill="#101A1A">2× Paneer Tikka</text>
                      <text x="180" y="75" textAnchor="middle" fontSize="8" fontWeight="600" fill="#101A1A">4× Butter Naan</text>
                    </g>
                  </g>

                  {/* Cutaway Handi / Cooking Vessel */}
                  <rect x="78" y="112" width="204" height="94" rx="18" fill="#0B4A4A" stroke="#9ADBD5" strokeWidth="2.5" />
                  <rect x="60" y="128" width="18" height="10" rx="4" fill="#9ADBD5" />
                  <rect x="282" y="128" width="18" height="10" rx="4" fill="#9ADBD5" />

                  {/* Cutaway Interior + Animated Gravy Waves + Bubbles */}
                  <rect x="85" y="118" width="190" height="82" rx="14" fill="#0A4343" />
                  <g clipPath="url(#handi-clip)">
                    <rect x="85" y="152" width="190" height="58" fill="#A84300" />
                    <g className="mech-wave-back" transform="translate(85, 146)">
                      <path d="M0 6 Q 45 -6, 95 6 T 190 6 T 285 6 T 380 6 V 60 H 0 Z" fill="#B5743C" opacity="0.65" />
                    </g>
                    <g className="mech-wave-front" transform="translate(85, 152)">
                      <path d="M0 6 Q 45 16, 95 6 T 190 6 T 285 6 T 380 6 V 60 H 0 Z" fill="#A84300" />
                    </g>
                    <circle className="mech-bubble b1" cx="130" cy="186" r="4" fill="#FBFCFC" />
                    <circle className="mech-bubble b2" cx="180" cy="192" r="3" fill="#FBFCFC" />
                    <circle className="mech-bubble b3" cx="228" cy="185" r="4.5" fill="#FBFCFC" />
                  </g>

                  {/* Burner Stand & Animated Flames */}
                  <rect x="104" y="214" width="152" height="10" rx="4" fill="#0F5C5C" />
                  <path d="M132 214 C128 205 137 200 137 194 C143 201 145 206 141 214 Z" fill="#A84300" className="mech-flame" />
                  <path d="M176 214 C172 205 181 200 181 194 C187 201 189 206 185 214 Z" fill="#A84300" className="mech-flame" />
                  <path d="M218 214 C214 205 223 200 223 194 C229 201 231 206 227 214 Z" fill="#A84300" className="mech-flame" />
                </svg>
              </div>
              <div className="pv-real-body">
                <span className="pv-pill">3 · Kitchen Slip</span>
                <h3>Order slip generates in the kitchen</h3>
                <p>The kitchen thermal printer drops Slip #4 right above the stove so cooks prepare the exact items.</p>
              </div>
            </article>

            {/* 4. Bill Has Been Generated */}
            <article className={`pv-real-card ${activeStep === 4 ? 'is-highlighted' : ''}`}>
              <div className="pv-real-stage">
                <svg viewBox="0 0 360 250" className="pv-real-svg" aria-label="Counter register printing GST Bill for ₹840 with sliding cash drawer">
                  <defs>
                    <clipPath id="bill-clip">
                      <rect x="200" y="14" width="90" height="100" />
                    </clipPath>
                  </defs>

                  {/* Unrolling GST Bill from top of register */}
                  <g clipPath="url(#bill-clip)">
                    <g className="mech-bill-rise">
                      <path
                        d="M208 22 H282 V110 L276 105 L270 110 L264 105 L258 110 L252 105 L246 110 L240 105 L234 110 L228 105 L222 110 L216 105 L208 110 Z"
                        fill="#FBFCFC"
                        stroke="#CBD5D5"
                        strokeWidth="1.4"
                      />
                      <text x="245" y="42" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">GST BILL</text>
                      <text x="245" y="56" textAnchor="middle" fontSize="7" fill="#4F5E5E">CGST+SGST ₹40</text>
                      <text x="245" y="76" textAnchor="middle" fontSize="13" fontWeight="700" fill="#101A1A">₹840</text>
                      <text x="245" y="94" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#12752A">PAID ✓</text>
                    </g>
                  </g>

                  {/* Counter Register Top */}
                  <rect x="64" y="104" width="232" height="56" rx="8" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2" />
                  <rect x="82" y="117" width="98" height="30" rx="4" fill="#0A4343" stroke="#9ADBD5" strokeWidth="1.2" />
                  <text x="131" y="137" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9ADBD5">₹840.00</text>
                  <rect x="206" y="104" width="76" height="7" rx="3" fill="#0A4343" />

                  {/* Register Housing */}
                  <rect x="44" y="158" width="252" height="68" rx="6" fill="#0B4A4A" stroke="#9ADBD5" strokeWidth="1.8" />

                  {/* Mechanical Sliding Cash Drawer */}
                  <g className="mech-drawer-slide">
                    <rect x="52" y="170" width="236" height="46" rx="4" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.8" />
                    <rect x="70" y="160" width="64" height="14" rx="2" fill="#12752A" stroke="#9ADBD5" strokeWidth="1" />
                    <rect x="144" y="160" width="64" height="14" rx="2" fill="#12752A" stroke="#9ADBD5" strokeWidth="1" />
                    <rect x="218" y="160" width="52" height="14" rx="2" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1" />
                    <rect x="142" y="188" width="56" height="8" rx="4" fill="#9ADBD5" />
                    <circle cx="256" cy="192" r="4" fill="#0A4343" />
                  </g>
                </svg>
              </div>
              <div className="pv-real-body">
                <span className="pv-pill">4 · Bill Generated</span>
                <h3>GST bill prints &amp; payment is collected</h3>
                <p>Prints thermal or A4 GST bill (CGST + SGST), accepts Cash, UPI, or Card, and works even offline.</p>
              </div>
            </article>

            {/* 5. Stock Is Updated */}
            <article className={`pv-real-card ${activeStep === 5 ? 'is-highlighted' : ''}`}>
              <div className="pv-real-stage">
                <svg viewBox="0 0 360 212" className="pv-real-svg" aria-label="Cutaway store room ingredient tanks dropping automatically when dish is billed">
                  <defs>
                    <clipPath id="milk-clip">
                      <rect x="46" y="34" width="104" height="132" rx="10" />
                    </clipPath>
                    <clipPath id="butter-clip">
                      <rect x="196" y="34" width="104" height="132" rx="10" />
                    </clipPath>
                  </defs>

                  {/* Tank 1: Paneer Vat */}
                  <rect x="74" y="16" width="48" height="12" rx="4" fill="#9ADBD5" />
                  <rect x="42" y="28" width="112" height="144" rx="12" fill="#0A4343" stroke="#9ADBD5" strokeWidth="2.2" />
                  <g clipPath="url(#milk-clip)">
                    <rect
                      x="46"
                      y={soldDish ? 88 : 60}
                      width="104"
                      height={soldDish ? 88 : 116}
                      fill="#D5E6E5"
                      className="mech-level-drop"
                    />
                    <g className="mech-wave-front" transform={`translate(46, ${soldDish ? 84 : 56})`}>
                      <path d="M0 4 Q 26 -4, 52 4 T 104 4 T 156 4 T 208 4 V 25 H 0 Z" fill="#FBFCFC" />
                    </g>
                    <text x="98" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F5C5C">
                      {soldDish ? '1.8 kg' : '2.2 kg'}
                    </text>
                  </g>
                  <text x="98" y="194" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">Paneer Vat</text>

                  {/* Vertical Gauge Scale */}
                  <line x1="170" y1="34" x2="170" y2="168" stroke="#9ADBD5" strokeWidth="1.5" />
                  {[44, 74, 104, 134, 164].map((y) => (
                    <line key={y} x1="164" y1={y} x2="176" y2={y} stroke="#9ADBD5" strokeWidth="1.5" />
                  ))}

                  {/* Tank 2: Butter Vat */}
                  <rect x="224" y="16" width="48" height="12" rx="4" fill={soldDish ? '#A84300' : '#9ADBD5'} />
                  <rect x="192" y="28" width="112" height="144" rx="12" fill="#0A4343" stroke={soldDish ? '#A84300' : '#9ADBD5'} strokeWidth="2.2" />
                  <g clipPath="url(#butter-clip)">
                    <rect
                      x="196"
                      y={soldDish ? 130 : 98}
                      width="104"
                      height={soldDish ? 48 : 78}
                      fill={soldDish ? '#A84300' : '#9ADBD5'}
                      className="mech-level-drop"
                    />
                    <text x="248" y="154" textAnchor="middle" fontSize="12" fontWeight="700" fill={soldDish ? '#FBFCFC' : '#0B4A4A'}>
                      {soldDish ? '0.4 kg LOW!' : '0.6 kg'}
                    </text>
                  </g>
                  <text x="248" y="194" textAnchor="middle" fontSize="10" fontWeight="700" fill={soldDish ? '#9ADBD5' : '#FBFCFC'}>
                    {soldDish ? 'Butter (Low Alert!)' : 'Butter Vat'}
                  </text>
                </svg>
              </div>
              <div className="pv-real-body">
                <span className="pv-pill">5 · Stock Updated</span>
                <h3>Store room tanks drop by recipe</h3>
                <p>When Table 4 is billed, Paneer &amp; Butter drop automatically and trigger a Low Stock alert.</p>
              </div>
            </article>

            {/* 6. Income Added to the Income Sheet */}
            <article className={`pv-real-card ${activeStep === 6 ? 'is-highlighted' : ''}`}>
              <div className="pv-real-stage">
                <svg viewBox="0 0 360 250" className="pv-real-svg" aria-label="Daily Income Sheet register book adding ₹840 from Table 4">
                  {/* Ledger Book Cover & Spiral Spine */}
                  <rect x="44" y="18" width="272" height="214" rx="10" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2" />
                  <rect x="58" y="26" width="248" height="198" rx="6" fill="#FBFCFC" />
                  {[42, 68, 94, 120, 146, 172, 198].map((y) => (
                    <rect key={y} x="38" y={y} width="16" height="6" rx="3" fill="#9ADBD5" />
                  ))}

                  {/* Sheet Header */}
                  <rect x="68" y="34" width="228" height="26" rx="4" fill="#D5E6E5" />
                  <text x="80" y="51" fontSize="9.5" fontWeight="700" fill="#0F5C5C">TODAY&apos;S INCOME SHEET</text>
                  <text x="284" y="51" textAnchor="end" fontSize="8.5" fontWeight="700" fill="#0F5C5C">CASH + UPI</text>

                  {/* Existing Rows */}
                  <line x1="68" y1="84" x2="296" y2="84" stroke="#E6EBEB" strokeWidth="1.2" />
                  <text x="80" y="77" fontSize="8.5" fontWeight="600" fill="#4F5E5E">Table 1 · Paid (Cash)</text>
                  <text x="284" y="77" textAnchor="end" fontSize="8.5" fontWeight="700" fill="#101A1A">₹620</text>

                  <line x1="68" y1="108" x2="296" y2="108" stroke="#E6EBEB" strokeWidth="1.2" />
                  <text x="80" y="101" fontSize="8.5" fontWeight="600" fill="#4F5E5E">Table 2 · Paid (UPI)</text>
                  <text x="284" y="101" textAnchor="end" fontSize="8.5" fontWeight="700" fill="#101A1A">₹940</text>

                  {/* Newly Added Row: Table 4 (+₹840) */}
                  <g className={incomeAdded ? 'mech-row-new is-active' : 'mech-row-new'}>
                    <rect x="68" y="116" width="228" height="28" rx="4" fill="#12752A" />
                    <text x="80" y="134" fontSize="9" fontWeight="700" fill="#FBFCFC">Table 4 · Added ✓</text>
                    <text x="284" y="134" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#FBFCFC">+₹840</text>
                  </g>

                  {/* Total Footer Box */}
                  <rect x="68" y="166" width="228" height="44" rx="6" fill="#0B4A4A" />
                  <text x="82" y="185" fontSize="8" fontWeight="600" fill="#D5E6E5">DAY TOTAL</text>
                  <text x="82" y="200" fontSize="8" fill="#9ADBD5">Cash + UPI + Card</text>
                  <text x="282" y="195" textAnchor="end" fontSize="16" fontWeight="700" fill="#FBFCFC">
                    {incomeAdded ? '₹12,400' : '₹11,560'}
                  </text>
                </svg>
              </div>
              <div className="pv-real-body">
                <span className="pv-pill">6 · Income Sheet</span>
                <h3>Income added to today&apos;s sheet</h3>
                <p>Every paid bill automatically adds to your daily income sheet so you always know your exact total.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
