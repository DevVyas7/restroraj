import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './PreviewDemos.css';

export function PreviewMenuOptions() {
  const reduced = usePrefersReducedMotion();
  const [animate, setAnimate] = useState(!reduced);

  useEffect(() => {
    document.title = 'Add Your Menu Visual Options | RestroRaj';
  }, []);

  return (
    <div className={`pv-page ${animate ? 'pv-anim-on' : 'pv-anim-off'}`}>
      <div className="pv-banner">
        <div className="container pv-banner__inner">
          <span>
            <strong>Add Your Menu Demo (3 Cardless Options):</strong> Blended on white (Live site unchanged)
          </span>
          <div className="pv-banner__links">
            <button
              type="button"
              className="pv-play-btn"
              onClick={() => setAnimate((a) => !a)}
            >
              {animate ? <Pause size={13} /> : <Play size={13} />}
              <span>{animate ? 'Pause All' : 'Play All'}</span>
            </button>
            <Link to="/features" className="pv-switch-btn">
              Features Page <ArrowRight size={14} />
            </Link>
            <Link to="/" className="pv-back-link">Back to Live Site</Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="pv-head">
            <span className="eyebrow">01 · Morning · Add Your Menu</span>
            <h1>Three Cardless Menu Import Visuals.</h1>
            <p>
              Blended directly onto the white background with no outer gray card box and automated motion.
            </p>
          </div>

          <div className="pv-hero-list">
            {/* OPTION 1: Camera Phone Snapping a Printed Paper Menu */}
            <article className="pv-hero-option" id="menu-opt-1">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Option 1 · Recommended</span>
                <h2>Phone Camera Snapping a Printed Paper Menu</h2>
                <p>
                  Printed paper menu (Gujarati, Hindi, English) scanned by a camera viewfinder, turning into clean Veg &amp; Egg menu items on the phone.
                </p>
              </div>

              <div className="pv-blend-stage">
                <svg viewBox="0 0 840 260" className="pv-hero-svg" aria-label="Option 1: Open printed menu scanned by camera turning into digital menu items">
                  <defs>
                    <clipPath id="mo1-scan-clip">
                      <rect x="108" y="42" width="184" height="168" rx="8" />
                    </clipPath>
                  </defs>

                  {/* LEFT: Open Printed Paper Menu */}
                  <rect x="104" y="38" width="192" height="176" rx="10" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="2.4" />
                  <line x1="200" y1="46" x2="200" y2="206" stroke="#CBD5D5" strokeWidth="1.5" />
                  {/* Left Page Text Lines */}
                  <text x="152" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">MENU</text>
                  <rect x="120" y="80" width="62" height="6" rx="3" fill="#CBD5D5" />
                  <rect x="120" y="96" width="54" height="6" rx="3" fill="#CBD5D5" />
                  <rect x="120" y="112" width="64" height="6" rx="3" fill="#CBD5D5" />
                  <rect x="120" y="128" width="48" height="6" rx="3" fill="#CBD5D5" />
                  <text x="152" y="168" textAnchor="middle" fontSize="8" fontWeight="600" fill="#4F5E5E">Gujarati · Hindi</text>
                  <text x="152" y="182" textAnchor="middle" fontSize="8" fontWeight="600" fill="#4F5E5E">English</text>

                  {/* Right Page Text Lines */}
                  <rect x="216" y="80" width="62" height="6" rx="3" fill="#CBD5D5" />
                  <rect x="216" y="96" width="52" height="6" rx="3" fill="#CBD5D5" />
                  <rect x="216" y="112" width="60" height="6" rx="3" fill="#CBD5D5" />
                  <rect x="216" y="128" width="46" height="6" rx="3" fill="#CBD5D5" />
                  <circle cx="228" cy="170" r="5" fill="#12752A" />
                  <circle cx="246" cy="170" r="5" fill="#A84300" />
                  <circle cx="264" cy="170" r="5" fill="#0F5C5C" />

                  {/* Camera Viewfinder Corners + Scan Beam */}
                  <path d="M94 62 V30 H126 M274 30 H306 V62 M94 190 V222 H126 M274 222 H306 V190" fill="none" stroke="#12752A" strokeWidth="3" strokeLinecap="round" />
                  <g clipPath="url(#mo1-scan-clip)">
                    <rect className="mo-scan-beam" x="108" y="48" width="184" height="4" fill="#12752A" />
                  </g>

                  {/* Flowing Dashed Connector */}
                  <path d="M332 126 H448" stroke="#0F5C5C" strokeWidth="2.5" strokeDasharray="6 6" className="mech-dash-flow" />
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
            </article>

            {/* OPTION 2: Menu Booklet + Pop-Out Price Tags */}
            <article className="pv-hero-option" id="menu-opt-2">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Option 2</span>
                <h2>Menu Booklet + Pop-Out Dish Tags</h2>
                <p>
                  One compact menu booklet with a camera lens snapping above it while tagged Veg, Egg, and Jain dishes fan out beside it.
                </p>
              </div>

              <div className="pv-blend-stage">
                <svg viewBox="0 0 840 240" className="pv-hero-svg" aria-label="Option 2: Menu booklet with camera lens and pop-out Veg, Egg, and Jain tags">
                  {/* Center-Left Menu Booklet */}
                  <rect x="180" y="64" width="150" height="128" rx="10" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="2.2" />
                  <rect x="194" y="76" width="122" height="104" rx="6" fill="#FBFCFC" />
                  <text x="255" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F5C5C">MENU</text>
                  <rect x="212" y="120" width="86" height="6" rx="3" fill="#D5E6E5" />
                  <rect x="212" y="134" width="70" height="6" rx="3" fill="#D5E6E5" />
                  <rect x="212" y="148" width="80" height="6" rx="3" fill="#D5E6E5" />

                  {/* Camera Lens Badge Pulsing on Corner */}
                  <g className="mech-tap-pulse">
                    <circle cx="326" cy="64" r="24" fill="#12752A" stroke="#FBFCFC" strokeWidth="2.4" />
                    <rect x="314" y="56" width="24" height="16" rx="4" fill="#FBFCFC" />
                    <circle cx="326" cy="64" r="4.5" fill="#12752A" />
                  </g>

                  {/* Pop-out Dish Tags */}
                  <g className="mo-tag-slide">
                    <rect x="410" y="42" width="250" height="44" rx="10" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.6" />
                    <circle cx="432" cy="64" r="6" fill="#12752A" />
                    <text x="448" y="68" fontSize="12" fontWeight="700" fill="#101A1A">Paneer Tikka · Veg</text>
                    <text x="642" y="68" textAnchor="end" fontSize="12" fontWeight="700" fill="#0F5C5C">₹300</text>

                    <rect x="410" y="98" width="250" height="44" rx="10" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.4" />
                    <circle cx="432" cy="120" r="6" fill="#A84300" />
                    <text x="448" y="124" fontSize="12" fontWeight="700" fill="#101A1A">Egg Curry · Egg</text>
                    <text x="642" y="124" textAnchor="end" fontSize="12" fontWeight="700" fill="#0F5C5C">₹240</text>

                    <rect x="410" y="154" width="250" height="44" rx="10" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.4" />
                    <circle cx="432" cy="176" r="6" fill="#0F5C5C" />
                    <text x="448" y="180" fontSize="12" fontWeight="700" fill="#101A1A">Jain Dal Fry · Jain</text>
                    <text x="642" y="180" textAnchor="end" fontSize="12" fontWeight="700" fill="#0F5C5C">₹180</text>
                  </g>
                </svg>
              </div>
            </article>

            {/* OPTION 3: Paper Menu Passing Under a Scanner Bar */}
            <article className="pv-hero-option" id="menu-opt-3">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Option 3</span>
                <h2>Paper Menu Passing Under a Scanner Bar</h2>
                <p>
                  Printed menu sheet feeds under a scanner bar and outputs ready-to-bill digital cards with easy price updates.
                </p>
              </div>

              <div className="pv-blend-stage">
                <svg viewBox="0 0 840 240" className="pv-hero-svg" aria-label="Option 3: Printed menu passing under a scanner bar into digital menu cards">
                  {/* Printed Menu Sheet on Left */}
                  <rect x="92" y="54" width="160" height="132" rx="8" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="2" />
                  <text x="172" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4F5E5E">PAPER MENU</text>
                  <rect x="116" y="98" width="112" height="7" rx="3.5" fill="#E6EBEB" />
                  <rect x="116" y="114" width="96" height="7" rx="3.5" fill="#E6EBEB" />
                  <rect x="116" y="130" width="106" height="7" rx="3.5" fill="#E6EBEB" />
                  <rect x="116" y="146" width="88" height="7" rx="3.5" fill="#E6EBEB" />

                  {/* Center Scanner Arch */}
                  <rect x="336" y="36" width="168" height="168" rx="14" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="2.4" />
                  <rect x="358" y="64" width="124" height="112" rx="8" fill="#0A4343" />
                  <rect x="366" y="116" width="108" height="6" rx="3" fill="#12752A" className="ho-crown-gem" />
                  <text x="420" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#9ADBD5">PHOTO SCAN</text>
                  <text x="420" y="146" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#D5E6E5">No typing needed</text>

                  {/* Connectors */}
                  <path d="M262 120 H324" stroke="#0F5C5C" strokeWidth="2.5" strokeDasharray="5 5" className="mech-dash-flow" />
                  <path d="M514 120 H576" stroke="#0F5C5C" strokeWidth="2.5" strokeDasharray="5 5" className="mech-dash-flow" />

                  {/* Output Digital Menu Cards on Right */}
                  <rect x="588" y="54" width="166" height="58" rx="10" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.8" />
                  <circle cx="608" cy="83" r="5.5" fill="#12752A" />
                  <text x="622" y="80" fontSize="10.5" fontWeight="700" fill="#101A1A">Paneer Tikka</text>
                  <text x="622" y="95" fontSize="8.5" fill="#4F5E5E">Veg · ₹300 → ₹320</text>

                  <rect x="588" y="124" width="166" height="58" rx="10" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.4" />
                  <circle cx="608" cy="153" r="5.5" fill="#A84300" />
                  <text x="622" y="150" fontSize="10.5" fontWeight="700" fill="#101A1A">Egg Curry</text>
                  <text x="622" y="165" fontSize="8.5" fill="#4F5E5E">Egg · ₹240</text>
                </svg>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
