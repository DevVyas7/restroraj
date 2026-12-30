import React from 'react';
import {
  QrCode,
  Search,
  Printer,
  Bell,
  Receipt,
  Camera,
  Check,
  Utensils,
  Lock,
  Calendar,
} from 'lucide-react';
import './FeatureMiniVisuals.css';

/* 11 compact, flat, README-palette UI micro-visuals for the Features table */

export function MiniTablesVisual() {
  return (
    <div className="mv mv-tables" aria-hidden="true">
      <div className="mv-search">
        <Search size={10} />
        <span>“pbm” → Paneer B.M.</span>
      </div>
      <div className="mv-tgrid">
        <span className="mv-t mv-t--free">T1</span>
        <span className="mv-t mv-t--busy">T2</span>
        <span className="mv-t mv-t--ready">T3</span>
        <span className="mv-t mv-t--active">T4</span>
        <span className="mv-t mv-t--bill">T5</span>
        <span className="mv-t mv-t--resv">T6</span>
      </div>
      <div className="mv-legend">
        <span><i className="mv-dot mv-dot--green" />Ready</span>
        <span><i className="mv-dot mv-dot--orange" />Help</span>
        <span><i className="mv-dot mv-dot--blue" />Resv</span>
      </div>
    </div>
  );
}

export function MiniQRVisual() {
  return (
    <div className="mv mv-qr" aria-hidden="true">
      <div className="mv-qr-box">
        <QrCode size={32} strokeWidth={1.6} />
        <span>T4 QR</span>
      </div>
      <span className="mv-arrow">→</span>
      <div className="mv-qr-phone">
        <span className="mv-qr-pill is-on">Order</span>
        <span className="mv-qr-pill"><Bell size={8} /> Staff</span>
        <span className="mv-qr-pill"><Receipt size={8} /> Bill</span>
      </div>
    </div>
  );
}

export function MiniKitchenVisual() {
  return (
    <div className="mv mv-kitchen" aria-hidden="true">
      <div className="mv-kot-head">
        <Printer size={10} />
        <span>KOT · Wait time</span>
      </div>
      <div className="mv-kot-row">
        <span className="mv-kot mv-kot--ok"><strong>T2</strong><small>4m</small></span>
        <span className="mv-kot mv-kot--warn"><strong>T4</strong><small>11m</small></span>
        <span className="mv-kot mv-kot--late"><strong>T7</strong><small>18m</small></span>
      </div>
      <div className="mv-kot-foot">One list to cook → Ready alert</div>
    </div>
  );
}

export function MiniBillingVisual() {
  return (
    <div className="mv mv-bill" aria-hidden="true">
      <div className="mv-bill-paper">
        <div className="mv-bill-top">
          <strong>SAMPLE ₹840</strong>
          <QrCode size={18} strokeWidth={1.6} />
        </div>
        <div className="mv-bill-line"><span>CGST + SGST</span><span>₹40</span></div>
        <div className="mv-bill-modes">
          <span>Cash</span><span>UPI</span><span>Card</span>
        </div>
      </div>
      <span className="mv-bill-meta">80/58mm · A4 · PDF</span>
    </div>
  );
}

export function MiniKhataVisual() {
  return (
    <div className="mv mv-khata" aria-hidden="true">
      <div className="mv-khata-row">
        <span>Ledger (sample)</span>
        <strong className="tabular-nums">₹1,200</strong>
      </div>
      <div className="mv-khata-row mv-khata-row--paid">
        <span>Paid</span>
        <strong className="tabular-nums">−₹600</strong>
      </div>
      <div className="mv-chip-mini-row">
        <span>Points</span>
        <span>Coupons</span>
        <span>Wishes</span>
      </div>
    </div>
  );
}

export function MiniMenuVisual() {
  return (
    <div className="mv mv-menu" aria-hidden="true">
      <div className="mv-menu-flow">
        <span className="mv-menu-step">
          <Camera size={12} />
          <small>Guj/Hin/Eng</small>
        </span>
        <span className="mv-arrow">→</span>
        <span className="mv-menu-step mv-menu-step--ok">
          <Check size={12} />
          <small>Review</small>
        </span>
      </div>
      <div className="mv-diet-row">
        <span className="mv-diet"><i className="mv-dot mv-dot--green" />Veg</span>
        <span className="mv-diet"><i className="mv-dot mv-dot--red" />Non</span>
        <span className="mv-diet"><i className="mv-dot mv-dot--orange" />Egg</span>
        <span className="mv-diet mv-diet--tag">Jain</span>
      </div>
    </div>
  );
}

export function MiniStockVisual() {
  return (
    <div className="mv mv-stock" aria-hidden="true">
      <div className="mv-sbar">
        <span>Paneer</span>
        <div className="mv-strack"><i style={{ width: '64%' }} /></div>
      </div>
      <div className="mv-sbar">
        <span>Butter</span>
        <div className="mv-strack"><i className="mv-low" style={{ width: '24%' }} /></div>
      </div>
      <div className="mv-chip-mini-row">
        <span className="mv-alert-pill">Low alert</span>
        <span>Bill photo</span>
      </div>
    </div>
  );
}

export function MiniStaffVisual() {
  return (
    <div className="mv mv-staff" aria-hidden="true">
      <div className="mv-shift-grid">
        <span className="mv-sh-lbl">A</span>
        <span className="mv-sh mv-sh--on">AM</span>
        <span className="mv-sh mv-sh--on">PM</span>
        <span className="mv-sh">Off</span>
      </div>
      <div className="mv-shift-grid">
        <span className="mv-sh-lbl">B</span>
        <span className="mv-sh">Off</span>
        <span className="mv-sh mv-sh--on">AM</span>
        <span className="mv-sh mv-sh--on">PM</span>
      </div>
      <div className="mv-chip-mini-row">
        <span>Salary</span>
        <span>Advance</span>
        <span>OT</span>
      </div>
    </div>
  );
}

export function MiniBulkTiffinVisual() {
  return (
    <div className="mv mv-tiffin" aria-hidden="true">
      <div className="mv-bt-row">
        <Calendar size={11} />
        <span><strong>Event:</strong> Quote → Bill</span>
      </div>
      <div className="mv-bt-split">
        <span className="mv-bt-pill is-on">
          <Utensils size={9} /> Lunch
        </span>
        <span className="mv-bt-pill">
          <Utensils size={9} /> Dinner
        </span>
      </div>
    </div>
  );
}

export function MiniReportsVisual() {
  const heights = [40, 62, 50, 76, 94];
  return (
    <div className="mv mv-reports" aria-hidden="true">
      <div className="mv-rep-head">
        <strong>19 reports</strong>
        <Lock size={10} />
      </div>
      <div className="mv-bars">
        {heights.map((h, i) => (
          <div key={i} className="mv-bar-track">
            <i
              className={i === 4 ? 'mv-bar--sand' : 'mv-bar--teal'}
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mv-bill-meta">PDF / Excel · 2-step login</div>
    </div>
  );
}

export function MiniBranchVisual() {
  return (
    <div className="mv mv-branch" aria-hidden="true">
      <svg viewBox="0 0 180 68" className="mv-branch-svg">
        <path
          d="M40 19 L90 34 M40 49 L90 34 M140 19 L90 34 M140 49 L90 34"
          stroke="#0F5C5C"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          fill="none"
        />
        <rect x="4" y="8" width="42" height="21" rx="5" fill="#F1F4F4" stroke="#CBD5D5" />
        <text x="25" y="22" textAnchor="middle" fontSize="8" fontWeight="600" fill="#101A1A">Main</text>
        <rect x="4" y="39" width="42" height="21" rx="5" fill="#F1F4F4" stroke="#CBD5D5" />
        <text x="25" y="53" textAnchor="middle" fontSize="8" fontWeight="600" fill="#101A1A">City</text>
        <rect x="134" y="8" width="42" height="21" rx="5" fill="#F1F4F4" stroke="#CBD5D5" />
        <text x="155" y="22" textAnchor="middle" fontSize="8" fontWeight="600" fill="#101A1A">West</text>
        <rect x="134" y="39" width="42" height="21" rx="5" fill="#F1F4F4" stroke="#CBD5D5" />
        <text x="155" y="53" textAnchor="middle" fontSize="8" fontWeight="600" fill="#101A1A">North</text>
        <rect x="61" y="20" width="58" height="28" rx="6" fill="#0B4A4A" stroke="#0F5C5C" />
        <text x="90" y="37" textAnchor="middle" fontSize="8" fontWeight="700" fill="#9ADBD5">1 LOGIN</text>
      </svg>
    </div>
  );
}
