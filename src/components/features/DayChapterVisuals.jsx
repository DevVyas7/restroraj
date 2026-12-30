import React, { useEffect, useState } from 'react';
import {
  Camera,
  Check,
  Search,
  Bell,
  Receipt,
  Utensils,
  Lock,
  AlertTriangle,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './DayChapterVisuals.css';

/* Real-object flat SVG visuals (exact README Section 3 palette, zero gradients) */

export function StageMenuImport() {
  return (
    <div className="dcv dcv--blended" aria-label="Open printed paper menu scanned by camera turning into digital menu items">
      <div className="dcv-top">
      </div>

      <svg viewBox="60 12 720 236" className="dcv-blend-svg" aria-label="Printed paper menu scanned by camera turning into Paneer Tikka and Egg Curry on phone">
        <defs>
          <clipPath id="dcv-mo1-scan-clip">
            <rect x="108" y="42" width="184" height="168" rx="8" />
          </clipPath>
        </defs>

        {/* LEFT: Open Printed Paper Menu */}
        <rect x="104" y="38" width="192" height="176" rx="10" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="2.4" />
        <line x1="200" y1="46" x2="200" y2="206" stroke="#CBD5D5" strokeWidth="1.5" />
        <text x="152" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">MENU</text>
        <rect x="120" y="80" width="62" height="6" rx="3" fill="#CBD5D5" />
        <rect x="120" y="96" width="54" height="6" rx="3" fill="#CBD5D5" />
        <rect x="120" y="112" width="64" height="6" rx="3" fill="#CBD5D5" />
        <rect x="120" y="128" width="48" height="6" rx="3" fill="#CBD5D5" />
        <text x="152" y="168" textAnchor="middle" fontSize="8" fontWeight="600" fill="#4F5E5E">Gujarati · Hindi</text>
        <text x="152" y="182" textAnchor="middle" fontSize="8" fontWeight="600" fill="#4F5E5E">English</text>

        <rect x="216" y="80" width="62" height="6" rx="3" fill="#CBD5D5" />
        <rect x="216" y="96" width="52" height="6" rx="3" fill="#CBD5D5" />
        <rect x="216" y="112" width="60" height="6" rx="3" fill="#CBD5D5" />
        <rect x="216" y="128" width="46" height="6" rx="3" fill="#CBD5D5" />
        <circle cx="228" cy="170" r="5" fill="#12752A" />
        <circle cx="246" cy="170" r="5" fill="#A84300" />
        <circle cx="264" cy="170" r="5" fill="#0F5C5C" />

        {/* Camera Viewfinder Corners + Scan Beam */}
        <path d="M94 62 V30 H126 M274 30 H306 V62 M94 190 V222 H126 M274 222 H306 V190" fill="none" stroke="#12752A" strokeWidth="3" strokeLinecap="round" />
        <g clipPath="url(#dcv-mo1-scan-clip)">
          <rect className="dcv-scan-beam" x="108" y="48" width="184" height="4" fill="#12752A" />
        </g>

        {/* Flowing Dashed Connector */}
        <path d="M332 126 H448" stroke="#0F5C5C" strokeWidth="2.5" strokeDasharray="6 6" className="dcv-dash-flow" />
        <polygon points="448,120 460,126 448,132" fill="#0F5C5C" />

        {/* RIGHT: Clean Digital Menu Card on Phone */}
        <rect x="484" y="24" width="246" height="212" rx="18" fill="#0B4A4A" stroke="#0F5C5C" strokeWidth="2.4" />
        <rect x="578" y="34" width="58" height="5" rx="2.5" fill="#5FB3AD" />
        <rect x="496" y="48" width="222" height="174" rx="10" fill="#FBFCFC" />

        <rect x="508" y="58" width="198" height="24" rx="5" fill="#D5E6E5" />
        <text x="520" y="74" fontSize="9.5" fontWeight="700" fill="#0F5C5C">DIGITAL MENU</text>
        <text x="694" y="74" textAnchor="end" fontSize="8.5" fontWeight="700" fill="#12752A">READY ✓</text>

        {/* Item 1: Paneer Tikka */}
        <rect x="508" y="92" width="198" height="48" rx="7" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.2" />
        <circle cx="526" cy="116" r="6" fill="#12752A" />
        <text x="542" y="113" fontSize="11" fontWeight="700" fill="#101A1A">Paneer Tikka</text>
        <text x="542" y="128" fontSize="8.5" fill="#4F5E5E">Veg</text>
        <text x="692" y="120" textAnchor="end" fontSize="12" fontWeight="700" fill="#0F5C5C">₹300</text>

        {/* Item 2: Egg Curry */}
        <rect x="508" y="148" width="198" height="48" rx="7" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.2" />
        <circle cx="526" cy="172" r="6" fill="#A84300" />
        <text x="542" y="169" fontSize="11" fontWeight="700" fill="#101A1A">Egg Curry</text>
        <text x="542" y="184" fontSize="8.5" fill="#4F5E5E">Egg</text>
        <text x="692" y="176" textAnchor="end" fontSize="12" fontWeight="700" fill="#0F5C5C">₹240</text>
      </svg>
    </div>
  );
}

export function StageStockPurchases() {
  const reduced = usePrefersReducedMotion();
  const [sold, setSold] = useState(false);

  useEffect(() => {
    if (reduced) return undefined;
    const t = window.setInterval(() => setSold((s) => !s), 2600);
    return () => window.clearInterval(t);
  }, [reduced]);

  return (
    <div className="dcv" aria-label="Kitchen ingredient jars dropping when dish sells">
      <div className="dcv-top">
        <button type="button" className="dcv-action-btn" onClick={() => setSold((s) => !s)}>
          {sold ? 'Reset jars' : 'Sell 1 Paneer Tikka'}
        </button>
      </div>

      {/* Real objects: Kitchen Storage Jars + Supplier Bill */}
      <div className="dcv-jars-row">
        {/* Jar 1: Paneer */}
        <div className="dcv-jar-item">
          <svg viewBox="0 0 72 86" className="dcv-jar-svg" aria-hidden="true">
            {/* Lid */}
            <rect x="18" y="6" width="36" height="9" rx="3" fill="#0B4A4A" />
            {/* Glass body */}
            <rect x="12" y="15" width="48" height="62" rx="8" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.8" />
            {/* Ingredient fill */}
            <rect
              x="15"
              y={sold ? 42 : 28}
              width="42"
              height={sold ? 32 : 46}
              rx="5"
              fill="#D5E6E5"
            />
            <text x="36" y="62" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">
              {sold ? '1.8kg' : '2.2kg'}
            </text>
          </svg>
          <strong>Paneer</strong>
        </div>

        {/* Jar 2: Butter */}
        <div className="dcv-jar-item">
          <svg viewBox="0 0 72 86" className="dcv-jar-svg" aria-hidden="true">
            <rect x="18" y="6" width="36" height="9" rx="3" fill={sold ? '#A84300' : '#0B4A4A'} />
            <rect x="12" y="15" width="48" height="62" rx="8" fill="#FBFCFC" stroke={sold ? '#A84300' : '#CBD5D5'} strokeWidth="1.8" />
            <rect
              x="15"
              y={sold ? 58 : 44}
              width="42"
              height={sold ? 16 : 30}
              rx="5"
              fill={sold ? '#E6EBEB' : '#9ADBD5'}
            />
            <text x="36" y="69" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={sold ? '#A84300' : '#0F5C5C'}>
              {sold ? '0.4kg' : '0.6kg'}
            </text>
          </svg>
          <strong className={sold ? 'dcv-warn-text' : ''}>
            {sold ? <><AlertTriangle size={11} /> Butter Low!</> : 'Butter'}
          </strong>
        </div>

        {/* Supplier Paper Bill */}
        <div className="dcv-jar-item">
          <svg viewBox="0 0 72 86" className="dcv-jar-svg" aria-hidden="true">
            <path d="M14 10 H58 V74 L52 70 L46 74 L40 70 L34 74 L28 70 L22 74 L14 70 Z" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.5" />
            <rect x="20" y="18" width="32" height="5" rx="2" fill="#0F5C5C" />
            <line x1="20" y1="30" x2="52" y2="30" stroke="#CBD5D5" strokeWidth="2" />
            <line x1="20" y1="38" x2="46" y2="38" stroke="#CBD5D5" strokeWidth="2" />
            <line x1="20" y1="46" x2="50" y2="46" stroke="#CBD5D5" strokeWidth="2" />
            <circle cx="48" cy="59" r="7" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.2" />
            <path d="M45 59 L47 61 L51 57" stroke="#0F5C5C" strokeWidth="1.5" fill="none" />
          </svg>
          <strong>Supplier Bill</strong>
        </div>
      </div>

      <div className="dcv-foot-chips">
        <span>Snap supplier bill photo</span>
        <span>AI recipes (paid add-on)</span>
      </div>
    </div>
  );
}

export function StageStaffShifts() {
  const reduced = usePrefersReducedMotion();
  const [tab, setTab] = useState('shifts');

  useEffect(() => {
    if (reduced) return undefined;
    const t = window.setInterval(() => setTab((cur) => (cur === 'shifts' ? 'pay' : 'shifts')), 2800);
    return () => window.clearInterval(t);
  }, [reduced]);

  return (
    <div className="dcv" aria-label="Staff attendance and salary envelope visual">
      <div className="dcv-top">
        <div className="dcv-mini-tabs">
          <button type="button" className={tab === 'shifts' ? 'is-on' : ''} onClick={() => setTab('shifts')}>Attendance</button>
          <button type="button" className={tab === 'pay' ? 'is-on' : ''} onClick={() => setTab('pay')}>Salary</button>
        </div>
      </div>

      {tab === 'shifts' ? (
        <div className="dcv-staff-obj-row">
          {/* Waiter Person + Clock */}
          <div className="dcv-person-card">
            <svg viewBox="0 0 64 64" className="dcv-person-svg" aria-hidden="true">
              <circle cx="32" cy="19" r="10" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.6" />
              <path d="M14 54 C14 40 50 40 50 54 Z" fill="#0F5C5C" />
              {/* Bowtie */}
              <polygon points="27,36 32,39 27,42" fill="#9ADBD5" />
              <polygon points="37,36 32,39 37,42" fill="#9ADBD5" />
            </svg>
            <strong>Raju (Waiter)</strong>
            <span className="dcv-ok-pill">Morning · Present ✓</span>
          </div>

          {/* Chef with Chef Hat */}
          <div className="dcv-person-card">
            <svg viewBox="0 0 64 64" className="dcv-person-svg" aria-hidden="true">
              {/* Chef hat */}
              <path d="M22 14 C18 14 18 8 23 8 C25 4 39 4 41 8 C46 8 46 14 42 14 Z" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.5" />
              <rect x="23" y="13" width="18" height="4" fill="#0F5C5C" />
              <circle cx="32" cy="24" r="9" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.6" />
              <path d="M14 54 C14 40 50 40 50 54 Z" fill="#0B4A4A" />
            </svg>
            <strong>Sita (Cook)</strong>
            <span className="dcv-ok-pill">+1 hr Overtime ✓</span>
          </div>
        </div>
      ) : (
        /* Salary Envelope + Payslip */
        <div className="dcv-salary-scene">
          <svg viewBox="0 0 80 68" className="dcv-env-svg" aria-hidden="true">
            <rect x="6" y="14" width="68" height="46" rx="6" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.6" />
            <path d="M6 16 L40 40 L74 16" fill="none" stroke="#0F5C5C" strokeWidth="1.6" />
            <circle cx="40" cy="40" r="10" fill="#0F5C5C" />
            <text x="40" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9ADBD5">₹</text>
          </svg>
          <div className="dcv-pay-slip">
            <div><span>Salary (Raju)</span><strong className="tabular-nums">₹12,000</strong></div>
            <div><span>Advance</span><strong className="tabular-nums">− ₹2,000</strong></div>
            <div className="dcv-pay-total"><span>Payslip</span><strong className="tabular-nums">₹10,000</strong></div>
          </div>
        </div>
      )}

      <div className="dcv-foot-chips">
        <span>Shift swaps &amp; leave</span>
        <span>Daily tasks &amp; staff meals</span>
      </div>
    </div>
  );
}

export function StageTablesFloor() {
  const reduced = usePrefersReducedMotion();
  const [query, setQuery] = useState('Paneer');

  useEffect(() => {
    if (reduced) return undefined;
    const t = window.setInterval(() => setQuery((q) => (q === 'Paneer' ? 'Naan' : 'Paneer')), 2600);
    return () => window.clearInterval(t);
  }, [reduced]);

  return (
    <div className="dcv" aria-label="Top-down restaurant tables with chairs">
      <div className="dcv-top">
        <button
          type="button"
          className="dcv-action-btn"
          onClick={() => setQuery((q) => (q === 'Paneer' ? 'Naan' : 'Paneer'))}
        >
          Search “{query === 'Paneer' ? 'Naan' : 'Paneer'}”
        </button>
      </div>

      <div className="dcv-search-hero">
        <Search size={14} />
        <span>Typed <strong>“{query}”</strong> → <strong>{query === 'Paneer' ? 'Paneer Tikka' : 'Butter Naan'}</strong></span>
      </div>

      {/* Real top-down dining tables with 4 chairs each */}
      <div className="dcv-tables-floor">
        {[
          { num: 'T1', label: 'Free', fill: '#FBFCFC', stroke: '#CBD5D5', text: '#4F5E5E', plate: false },
          { num: 'T2', label: 'Eating', fill: '#D5E6E5', stroke: '#0F5C5C', text: '#0F5C5C', plate: true },
          { num: 'T4', label: '₹840', fill: '#0F5C5C', stroke: '#0B4A4A', text: '#FBFCFC', plate: true },
          { num: 'T5', label: 'Bill', fill: '#FBFCFC', stroke: '#A84300', text: '#A84300', plate: false },
        ].map((t) => (
          <div key={t.num} className="dcv-table-unit">
            <svg viewBox="0 0 72 72" className="dcv-table-svg" aria-hidden="true">
              {/* 4 Chairs */}
              <rect x="26" y="4" width="20" height="7" rx="3" fill="#E6EBEB" stroke={t.stroke} strokeWidth="1.2" />
              <rect x="26" y="61" width="20" height="7" rx="3" fill="#E6EBEB" stroke={t.stroke} strokeWidth="1.2" />
              <rect x="4" y="26" width="7" height="20" rx="3" fill="#E6EBEB" stroke={t.stroke} strokeWidth="1.2" />
              <rect x="61" y="26" width="7" height="20" rx="3" fill="#E6EBEB" stroke={t.stroke} strokeWidth="1.2" />
              {/* Table top */}
              <circle cx="36" cy="36" r="21" fill={t.fill} stroke={t.stroke} strokeWidth="1.8" />
              {/* Small plates if occupied */}
              {t.plate && (
                <>
                  <circle cx="28" cy="28" r="3" fill="#9ADBD5" opacity="0.6" />
                  <circle cx="44" cy="44" r="3" fill="#9ADBD5" opacity="0.6" />
                </>
              )}
              <text x="36" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={t.text}>{t.num}</text>
              <text x="36" y="45" textAnchor="middle" fontSize="7.5" fontWeight="600" fill={t.text}>{t.label}</text>
            </svg>
          </div>
        ))}
      </div>

      <div className="dcv-foot-chips">
        <span>Join or split tables</span>
        <span>Bookings &amp; QSR tokens</span>
      </div>
    </div>
  );
}

export function StageQRMenu() {
  const reduced = usePrefersReducedMotion();
  const [action, setAction] = useState('Order');

  useEffect(() => {
    if (reduced) return undefined;
    const seq = ['Order', 'Staff', 'Bill'];
    const t = window.setInterval(() => {
      setAction((cur) => seq[(seq.indexOf(cur) + 1) % seq.length]);
    }, 2400);
    return () => window.clearInterval(t);
  }, [reduced]);

  const waiterAction = {
    Order: 'Waiter Raju taps OK → Goes to Kitchen ✓',
    Staff: 'Waiter Raju called to Table 4!',
    Bill: 'Counter brings Table 4 bill!',
  };

  return (
    <div className="dcv" aria-label="Tabletop QR standee and phone visual">
      <div className="dcv-top">
        <span className="dcv-note-tag">Phone browser · No app</span>
      </div>

      <div className="dcv-qr-obj-scene">
        {/* Physical Table QR Tent / Standee */}
        <svg viewBox="0 0 80 92" className="dcv-stand-svg" aria-hidden="true">
          {/* Base stand */}
          <path d="M14 82 H66 L60 72 H20 Z" fill="#0B4A4A" />
          {/* Acrylic card */}
          <rect x="18" y="8" width="44" height="64" rx="5" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.8" />
          <rect x="18" y="8" width="44" height="14" rx="4" fill="#0F5C5C" />
          <text x="40" y="18" textAnchor="middle" fontSize="7" fontWeight="700" fill="#9ADBD5">TABLE 4</text>
          {/* QR grid */}
          <rect x="27" y="27" width="10" height="10" rx="1.5" fill="none" stroke="#101A1A" strokeWidth="2" />
          <rect x="43" y="27" width="10" height="10" rx="1.5" fill="none" stroke="#101A1A" strokeWidth="2" />
          <rect x="27" y="43" width="10" height="10" rx="1.5" fill="none" stroke="#101A1A" strokeWidth="2" />
          <rect x="44" y="44" width="4" height="4" fill="#101A1A" />
          <rect x="50" y="49" width="4" height="4" fill="#101A1A" />
          <text x="40" y="65" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#0F5C5C">SCAN MENU</text>
        </svg>

        <span className="dcv-step-arr">→</span>

        {/* Physical Smartphone Frame */}
        <div className="dcv-phone-frame">
          <div className="dcv-phone-notch" aria-hidden="true" />
          <div className="dcv-qr-pills">
            <button type="button" className={action === 'Order' ? 'is-on' : ''} onClick={() => setAction('Order')}>
              <Utensils size={11} /> Order
            </button>
            <button type="button" className={action === 'Staff' ? 'is-on' : ''} onClick={() => setAction('Staff')}>
              <Bell size={11} /> Waiter
            </button>
            <button type="button" className={action === 'Bill' ? 'is-on' : ''} onClick={() => setAction('Bill')}>
              <Receipt size={11} /> Bill
            </button>
          </div>
          <div className="dcv-phone-msg">{waiterAction[action]}</div>
        </div>
      </div>

      <div className="dcv-foot-chips">
        <span>Moves to next waiter if nobody answers</span>
      </div>
    </div>
  );
}

export function StageKitchenKOT() {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduced) return undefined;
    const t = window.setInterval(() => setReady((r) => !r), 2600);
    return () => window.clearInterval(t);
  }, [reduced]);

  return (
    <div className="dcv" aria-label="Hanging kitchen slips on a ticket rail">
      <div className="dcv-top">
        <button type="button" className="dcv-action-btn" onClick={() => setReady((r) => !r)}>
          {ready ? 'Reset Table 4' : 'Mark Table 4 Ready'}
        </button>
      </div>

      {/* Physical Kitchen Ticket Rail + Hanging Paper KOT Slips */}
      <div className="dcv-rail-wrap">
        <div className="dcv-metal-rail" aria-hidden="true" />
        <div className="dcv-slips-row">
          <div className="dcv-kot-slip is-ok">
            <span className="dcv-clip" aria-hidden="true" />
            <strong>T2 · 4m</strong>
            <small>Fresh</small>
            <span>2× Dosa</span>
          </div>
          <div className={`dcv-kot-slip ${ready ? 'is-done' : 'is-warn'}`}>
            <span className="dcv-clip" aria-hidden="true" />
            <strong>{ready ? 'T4 · Ready ✓' : 'T4 · 11m'}</strong>
            <small>{ready ? 'Waiter told!' : 'Cooking'}</small>
            <span>2× Paneer, 4× Naan</span>
          </div>
          <div className="dcv-kot-slip is-late">
            <span className="dcv-clip" aria-hidden="true" />
            <strong>T7 · 18m</strong>
            <small>Late!</small>
            <span>1× Biryani</span>
          </div>
        </div>
      </div>

      <div className="dcv-foot-chips">
        <span>KOT slip printer</span>
        <span>One list of dishes left to cook</span>
      </div>
    </div>
  );
}

export function StageBillingUPI() {
  const reduced = usePrefersReducedMotion();
  const [mode, setMode] = useState('UPI');

  useEffect(() => {
    if (reduced) return undefined;
    const seq = ['UPI', 'Cash', 'Card'];
    const t = window.setInterval(() => {
      setMode((cur) => seq[(seq.indexOf(cur) + 1) % seq.length]);
    }, 2400);
    return () => window.clearInterval(t);
  }, [reduced]);

  return (
    <div className="dcv" aria-label="Thermal bill printer and UPI QR visual">
      <div className="dcv-top">
        <div className="dcv-mini-tabs">
          {['UPI', 'Cash', 'Card'].map((m) => (
            <button key={m} type="button" className={mode === m ? 'is-on' : ''} onClick={() => setMode(m)}>{m}</button>
          ))}
        </div>
      </div>

      {/* Real Receipt Printer Machine + Paper Receipt coming out */}
      <div className="dcv-printer-scene">
        <svg viewBox="0 0 92 92" className="dcv-printer-svg" aria-hidden="true">
          {/* Printer body */}
          <rect x="8" y="8" width="76" height="30" rx="6" fill="#0B4A4A" />
          <rect x="18" y="28" width="56" height="5" rx="2" fill="#0A4343" />
          <circle cx="72" cy="18" r="3" fill="#9ADBD5" />
          {/* Paper receipt coming out */}
          <path d="M20 31 H72 V84 L66 80 L60 84 L54 80 L48 84 L42 80 L36 84 L30 80 L24 84 L20 80 Z" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.4" />
          <text x="46" y="44" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#0F5C5C">GST BILL</text>
          <text x="46" y="54" textAnchor="middle" fontSize="6" fill="#4F5E5E">CGST+SGST ₹40</text>
          <text x="46" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#101A1A">₹840</text>
          <text x="46" y="75" textAnchor="middle" fontSize="6" fontWeight="700" fill="#12752A">{mode} PAID</text>
        </svg>

        <div className="dcv-bill-details">
          <div className="dcv-bill-row"><span>2× Paneer + 4× Naan</span><strong>₹800</strong></div>
          <div className="dcv-bill-row"><span>CGST + SGST</span><strong>₹40</strong></div>
          <div className="dcv-bill-total"><span>Total ({mode})</span><strong>₹840</strong></div>
          <div className="dcv-upi-tag">UPI QR printed on bill</div>
        </div>
      </div>

      <div className="dcv-foot-chips">
        <span>80/58mm thermal &amp; A4</span>
        <span>WhatsApp PDF (Windows PC)</span>
      </div>
    </div>
  );
}

export function StageKhataLoyalty() {
  const reduced = usePrefersReducedMotion();
  const [paid, setPaid] = useState(false);

  useEffect(() => {
    if (reduced) return undefined;
    const t = window.setInterval(() => setPaid((p) => !p), 2600);
    return () => window.clearInterval(t);
  }, [reduced]);

  return (
    <div className="dcv" aria-label="Stitched Khata ledger notebook visual">
      <div className="dcv-top">
        <button type="button" className="dcv-action-btn" onClick={() => setPaid((p) => !p)}>
          {paid ? 'Undo payment' : '+ Record ₹600 Paid'}
        </button>
      </div>

      {/* Physical Bahi-Khata Notebook SVG + Balance */}
      <div className="dcv-khata-scene">
        <svg viewBox="0 0 80 86" className="dcv-book-svg" aria-hidden="true">
          {/* Notebook cover */}
          <rect x="10" y="6" width="60" height="72" rx="5" fill="#0B4A4A" stroke="#0F5C5C" strokeWidth="1.6" />
          {/* Spine stitch */}
          <rect x="10" y="6" width="11" height="72" rx="3" fill="#0A4343" />
          <line x1="15" y1="16" x2="15" y2="68" stroke="#9ADBD5" strokeWidth="1.5" strokeDasharray="3 4" />
          {/* White label */}
          <rect x="27" y="18" width="35" height="22" rx="3" fill="#FBFCFC" />
          <text x="44.5" y="29" textAnchor="middle" fontSize="7" fontWeight="700" fill="#0F5C5C">KHATA</text>
          <text x="44.5" y="37" textAnchor="middle" fontSize="5.5" fill="#4F5E5E">Ramesh Bhai</text>
          {/* Bookmark ribbon */}
          <path d="M52 78 V85 L56 82 L60 85 V78 Z" fill="#9ADBD5" />
        </svg>

        <div className="dcv-khata-info">
          <small>Balance Due (12 days)</small>
          <strong className="tabular-nums">{paid ? '₹600' : '₹1,200'}</strong>
          <span>120 Loyalty Points · Birthday offer ready</span>
        </div>
      </div>

      <div className="dcv-foot-chips">
        <span>Payment reminders</span>
        <span>Coupons &amp; happy hours</span>
      </div>
    </div>
  );
}

export function StageBulkTiffin() {
  const reduced = usePrefersReducedMotion();
  const [tab, setTab] = useState('tiffin');

  useEffect(() => {
    if (reduced) return undefined;
    const t = window.setInterval(() => setTab((cur) => (cur === 'tiffin' ? 'event' : 'tiffin')), 2800);
    return () => window.clearInterval(t);
  }, [reduced]);

  return (
    <div className="dcv" aria-label="Steel tiffin dabba and party catering cloche">
      <div className="dcv-top">
        <div className="dcv-mini-tabs">
          <button type="button" className={tab === 'tiffin' ? 'is-on' : ''} onClick={() => setTab('tiffin')}>Daily Tiffin</button>
          <button type="button" className={tab === 'event' ? 'is-on' : ''} onClick={() => setTab('event')}>Parties &amp; Events</button>
        </div>
      </div>

      {tab === 'tiffin' ? (
        <div className="dcv-tiffin-scene">
          {/* Real 3-Tier Steel Tiffin Dabba */}
          <svg viewBox="0 0 82 90" className="dcv-dabba-svg" aria-hidden="true">
            {/* Handle */}
            <path d="M26 24 V12 C26 8 56 8 56 12 V24" fill="none" stroke="#0B4A4A" strokeWidth="2.5" />
            <rect x="33" y="6" width="16" height="5" rx="2" fill="#0F5C5C" />
            {/* 3 stacked tiffin boxes */}
            <rect x="20" y="24" width="42" height="17" rx="4" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.6" />
            <rect x="20" y="42" width="42" height="17" rx="4" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.6" />
            <rect x="20" y="60" width="42" height="18" rx="4" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.6" />
            {/* Side clasps */}
            <line x1="17" y1="26" x2="17" y2="74" stroke="#0B4A4A" strokeWidth="2.5" />
            <line x1="65" y1="26" x2="65" y2="74" stroke="#0B4A4A" strokeWidth="2.5" />
          </svg>
          <div className="dcv-tiffin-lists">
            <div className="dcv-bt-mini is-on"><strong>Lunch List:</strong> 24 tiffins</div>
            <div className="dcv-bt-mini"><strong>Dinner List:</strong> 18 tiffins</div>
          </div>
        </div>
      ) : (
        <div className="dcv-tiffin-scene">
          {/* Real Serving Cloche / Dome */}
          <svg viewBox="0 0 88 76" className="dcv-dabba-svg" aria-hidden="true">
            <circle cx="44" cy="18" r="5" fill="#0F5C5C" />
            <path d="M14 54 C14 28 74 28 74 54 Z" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.8" />
            <rect x="8" y="54" width="72" height="7" rx="3" fill="#0B4A4A" />
          </svg>
          <div className="dcv-tiffin-lists">
            <div className="dcv-bt-mini is-on">1. Quote → 2. Advance</div>
            <div className="dcv-bt-mini">3. Kitchen list → 4. Final bill</div>
          </div>
        </div>
      )}

      <div className="dcv-foot-chips">
        <span>Customer tiffin plans</span>
        <span>Separate lunch &amp; dinner lists</span>
      </div>
    </div>
  );
}

export function StageReportsClose() {
  const bars = [
    { d: 'M', h: 42, sand: false },
    { d: 'T', h: 64, sand: false },
    { d: 'W', h: 52, sand: false },
    { d: 'T', h: 78, sand: false },
    { d: 'F', h: 94, sand: true },
  ];

  return (
    <div className="dcv" aria-label="Cash drawer and printed sales report visual">
      <div className="dcv-top">
        <span className="dcv-note-tag">19 reports · PDF or Excel</span>
      </div>

      {/* Physical Cash Drawer + Bar Chart Sheet */}
      <div className="dcv-close-scene">
        {/* Cash Drawer SVG */}
        <svg viewBox="0 0 86 78" className="dcv-cash-svg" aria-hidden="true">
          {/* Open cash box */}
          <rect x="8" y="10" width="70" height="28" rx="4" fill="#0B4A4A" />
          <rect x="4" y="36" width="78" height="34" rx="5" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.8" />
          {/* Cash compartments */}
          <rect x="10" y="42" width="20" height="20" rx="2" fill="#D5E6E5" stroke="#CBD5D5" />
          <rect x="33" y="42" width="20" height="20" rx="2" fill="#D5E6E5" stroke="#CBD5D5" />
          <rect x="56" y="42" width="20" height="20" rx="2" fill="#9ADBD5" stroke="#0F5C5C" />
          <text x="43" y="27" textAnchor="middle" fontSize="8" fontWeight="700" fill="#9ADBD5">₹12,400 ✓</text>
        </svg>

        <div className="dcv-rep-bars">
          {bars.map((b, i) => (
            <div key={i} className="dcv-rep-col">
              <div className="dcv-rep-track">
                <i className={b.sand ? 'is-sand' : 'is-teal'} style={{ height: `${b.h}%` }} />
              </div>
              <span>{b.d}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="dcv-foot-chips">
        <span>Count cash &amp; blind stock</span>
        <span><Lock size={10} /> 2-step login &amp; staff permissions</span>
      </div>
    </div>
  );
}

export function StageMultiBranch() {
  const reduced = usePrefersReducedMotion();
  const [branch, setBranch] = useState('All');

  useEffect(() => {
    if (reduced) return undefined;
    const seq = ['All', 'Main', 'City'];
    const t = window.setInterval(() => {
      setBranch((cur) => seq[(seq.indexOf(cur) + 1) % seq.length]);
    }, 2400);
    return () => window.clearInterval(t);
  }, [reduced]);

  return (
    <div className="dcv" aria-label="Physical restaurant storefronts connected to one screen">
      <div className="dcv-top">
        <div className="dcv-mini-tabs">
          {['All', 'Main', 'City'].map((b) => (
            <button key={b} type="button" className={branch === b ? 'is-on' : ''} onClick={() => setBranch(b)}>{b}</button>
          ))}
        </div>
      </div>

      {/* Real Storefront Awnings connected to 1 Owner Laptop */}
      <div className="dcv-shops-scene">
        <div className="dcv-shopfronts">
          {[
            { name: 'Main Shop', active: branch === 'All' || branch === 'Main' },
            { name: 'City Shop', active: branch === 'All' || branch === 'City' },
          ].map((s) => (
            <div key={s.name} className={`dcv-shop-card ${s.active ? 'is-lit' : ''}`}>
              <svg viewBox="0 0 76 58" className="dcv-shop-svg" aria-hidden="true">
                {/* Awning */}
                <path d="M8 20 L14 8 H62 L68 20 Z" fill="#0F5C5C" />
                <line x1="25" y1="8" x2="22" y2="20" stroke="#9ADBD5" strokeWidth="2" />
                <line x1="38" y1="8" x2="38" y2="20" stroke="#9ADBD5" strokeWidth="2" />
                <line x1="51" y1="8" x2="54" y2="20" stroke="#9ADBD5" strokeWidth="2" />
                {/* Shop wall & door */}
                <rect x="12" y="20" width="52" height="32" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.5" />
                <rect x="20" y="28" width="16" height="24" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.2" />
                <rect x="42" y="28" width="14" height="12" fill="#E6EBEB" stroke="#CBD5D5" strokeWidth="1.2" />
              </svg>
              <strong>{s.name}</strong>
              <span>Own staff &amp; stock</span>
            </div>
          ))}
        </div>

        {/* Owner Laptop */}
        <div className="dcv-branch-owner">
          <svg viewBox="0 0 42 30" className="dcv-laptop-svg" aria-hidden="true">
            <rect x="6" y="3" width="30" height="20" rx="2" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.4" />
            <path d="M2 24 H40 L37 28 H5 Z" fill="#9ADBD5" />
          </svg>
          <div>
            <strong>{branch === 'All' ? '1 Owner Login: Sees All Shops' : `${branch} Shop View`}</strong>
            <span>Switch anytime · Branch count depends on plan</span>
          </div>
        </div>
      </div>
    </div>
  );
}
