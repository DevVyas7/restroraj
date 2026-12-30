import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './PreviewDemos.css';

export function PreviewHeroOptions() {
  const reduced = usePrefersReducedMotion();
  const [animate, setAnimate] = useState(!reduced);

  useEffect(() => {
    document.title = 'Crown & Dome Hero Options | RestroRaj';
  }, []);

  return (
    <div className={`pv-page ${animate ? 'pv-anim-on' : 'pv-anim-off'}`}>
      {/* Preview Banner */}
      <div className="pv-banner">
        <div className="container pv-banner__inner">
          <span>
            <strong>Crown &amp; Serving Dome Hero Demo (3 Options):</strong> Choose what the dome reveals (Live site unchanged)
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
            <Link to="/preview-option-ac" className="pv-switch-btn">
              6-Step Flow Demo <ArrowRight size={14} />
            </Link>
            <Link to="/" className="pv-back-link">Back to Live Site</Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="pv-head">
            <span className="eyebrow">Crown &amp; Serving Dome · 3 Variations</span>
            <h1>One Royal Object. Three Ways to Show Growth.</h1>
            <p>
              Same RestroRaj Crown &amp; Serving Dome centerpiece, revealing increased income or cash control inside.
            </p>
          </div>

          <div className="pv-hero-list">
            {/* OPTION 1: Crown & Serving Dome + Rising Income Bars */}
            <article className="pv-hero-option" id="hero-crown-1">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Option 1 · Recommended</span>
                <h2>Crown &amp; Dome + Rising Income Bars</h2>
                <p>
                  The crowned dome lifts to reveal 4 growing income bars and an upward rupee trend.
                </p>
              </div>

              <div className="pv-hero-stage">
                <svg viewBox="0 -22 840 312" className="pv-hero-svg" aria-label="RestroRaj crowned serving dome lifting to reveal rising income bars">
                  {/* Serving Platter */}
                  <rect x="210" y="232" width="420" height="14" rx="7" fill="#9ADBD5" />
                  <rect x="244" y="246" width="352" height="10" rx="5" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.5" />

                  {/* Rising Income Bars Inside Platter */}
                  <g className="hd-bars-reveal">
                    <rect x="342" y="202" width="26" height="30" rx="4" fill="#5FB3AD" className="hd-bar b1" />
                    <rect x="380" y="190" width="26" height="42" rx="4" fill="#9ADBD5" className="hd-bar b2" />
                    <rect x="418" y="176" width="26" height="56" rx="4" fill="#FBFCFC" className="hd-bar b3" />
                    <rect x="456" y="160" width="28" height="72" rx="4" fill="#B5743C" className="hd-bar b4" />

                    {/* Upward Growth Arrow + Rupee Badge */}
                    <path d="M336 192 L388 176 L428 164 L474 148" fill="none" stroke="#9ADBD5" strokeWidth="3" strokeLinecap="round" />
                    <polygon points="468,144 480,145 475,156" fill="#9ADBD5" />
                    <circle cx="508" cy="172" r="15" fill="#12752A" stroke="#FBFCFC" strokeWidth="1.8" />
                    <text x="508" y="178" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FBFCFC">₹</text>
                  </g>

                  {/* Lifting Serving Dome + RestroRaj Crown */}
                  <g className="ho-dome-lift">
                    <path d="M236 194 C236 84, 604 84, 604 194 Z" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2.6" />
                    <path d="M274 176 C284 118, 556 118, 566 176" fill="none" stroke="#5FB3AD" strokeWidth="2" strokeLinecap="round" />

                    {/* Royal RestroRaj Crown */}
                    <rect x="382" y="86" width="76" height="12" rx="4" fill="#9ADBD5" />
                    <path d="M386 86 L378 54 L404 72 L420 44 L436 72 L462 54 L454 86 Z" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" strokeLinejoin="round" />
                    <circle cx="378" cy="51" r="4.5" fill="#9ADBD5" className="ho-crown-gem" />
                    <circle cx="420" cy="40" r="5.5" fill="#12752A" stroke="#9ADBD5" strokeWidth="1.5" className="ho-crown-gem" />
                    <circle cx="462" cy="51" r="4.5" fill="#9ADBD5" className="ho-crown-gem" />
                  </g>
                </svg>
              </div>
            </article>

            {/* OPTION 2: Crown & Serving Dome + Stacked Rupee Notes & Upward Arrow */}
            <article className="pv-hero-option" id="hero-crown-2">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Option 2</span>
                <h2>Crown &amp; Dome + Rupee Stack &amp; Growth Arrow</h2>
                <p>
                  The crowned dome lifts to reveal stacked rupee notes and a bold upward growth arrow.
                </p>
              </div>

              <div className="pv-hero-stage">
                <svg viewBox="0 -22 840 312" className="pv-hero-svg" aria-label="RestroRaj crowned serving dome lifting to reveal stacked rupee notes and upward growth arrow">
                  {/* Serving Platter */}
                  <rect x="210" y="232" width="420" height="14" rx="7" fill="#9ADBD5" />
                  <rect x="244" y="246" width="352" height="10" rx="5" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.5" />

                  {/* Stacked Rupee Notes + Upward Arrow */}
                  <g className="hd-bars-reveal">
                    {/* Bottom Note */}
                    <rect x="342" y="206" width="120" height="26" rx="4" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.6" />
                    {/* Middle Note */}
                    <rect x="348" y="188" width="120" height="26" rx="4" fill="#12752A" stroke="#9ADBD5" strokeWidth="1.6" />
                    {/* Top Note */}
                    <rect x="354" y="170" width="120" height="26" rx="4" fill="#12752A" stroke="#FBFCFC" strokeWidth="1.8" />
                    <circle cx="414" cy="183" r="9" fill="#FBFCFC" />
                    <text x="414" y="187" textAnchor="middle" fontSize="11" fontWeight="700" fill="#12752A">₹</text>

                    {/* Rising Arrow */}
                    <path d="M494 222 V164" stroke="#9ADBD5" strokeWidth="5" strokeLinecap="round" className="hd-arrow-rise" />
                    <polygon points="482,170 494,150 506,170" fill="#9ADBD5" className="hd-arrow-rise" />
                  </g>

                  {/* Lifting Serving Dome + RestroRaj Crown */}
                  <g className="ho-dome-lift">
                    <path d="M236 194 C236 84, 604 84, 604 194 Z" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2.6" />
                    <path d="M274 176 C284 118, 556 118, 566 176" fill="none" stroke="#5FB3AD" strokeWidth="2" strokeLinecap="round" />

                    {/* Royal RestroRaj Crown */}
                    <rect x="382" y="86" width="76" height="12" rx="4" fill="#9ADBD5" />
                    <path d="M386 86 L378 54 L404 72 L420 44 L436 72 L462 54 L454 86 Z" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" strokeLinejoin="round" />
                    <circle cx="378" cy="51" r="4.5" fill="#9ADBD5" className="ho-crown-gem" />
                    <circle cx="420" cy="40" r="5.5" fill="#12752A" stroke="#9ADBD5" strokeWidth="1.5" className="ho-crown-gem" />
                    <circle cx="462" cy="51" r="4.5" fill="#9ADBD5" className="ho-crown-gem" />
                  </g>
                </svg>
              </div>
            </article>

            {/* OPTION 3: Crown & Serving Dome + Balanced Money Scale */}
            <article className="pv-hero-option" id="hero-crown-3">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Option 3</span>
                <h2>Crown &amp; Dome + Balanced Cash Scale</h2>
                <p>
                  The crowned dome lifts to reveal a balanced mechanical scale, showing zero leaks and full cash control.
                </p>
              </div>

              <div className="pv-hero-stage">
                <svg viewBox="0 -22 840 312" className="pv-hero-svg" aria-label="RestroRaj crowned serving dome lifting to reveal a balanced cash scale">
                  {/* Serving Platter */}
                  <rect x="210" y="232" width="420" height="14" rx="7" fill="#9ADBD5" />
                  <rect x="244" y="246" width="352" height="10" rx="5" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.5" />

                  {/* Balanced Mechanical Scale Inside */}
                  <g className="hd-bars-reveal">
                    <rect x="386" y="220" width="68" height="12" rx="4" fill="#9ADBD5" />
                    <path d="M412 220 L428 220 L423 156 L417 156 Z" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="1.5" />
                    <circle cx="420" cy="154" r="6" fill="#9ADBD5" />

                    {/* Rocking Beam */}
                    <g className="hd-scale-beam">
                      <rect x="348" y="150" width="144" height="8" rx="4" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="1.4" />
                      <circle cx="356" cy="154" r="3.5" fill="#0F5C5C" />
                      <circle cx="484" cy="154" r="3.5" fill="#0F5C5C" />
                    </g>

                    {/* Left Pan: Bills */}
                    <g className="mech-pan-left">
                      <line x1="356" y1="154" x2="334" y2="198" stroke="#9ADBD5" strokeWidth="1.5" />
                      <line x1="356" y1="154" x2="378" y2="198" stroke="#9ADBD5" strokeWidth="1.5" />
                      <path d="M326 198 Q 356 214 386 198 Z" fill="#9ADBD5" />
                      <rect x="342" y="178" width="28" height="20" rx="3" fill="#FBFCFC" />
                      <text x="356" y="192" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">BILL</text>
                    </g>

                    {/* Right Pan: Cash */}
                    <g className="mech-pan-right">
                      <line x1="484" y1="154" x2="462" y2="198" stroke="#9ADBD5" strokeWidth="1.5" />
                      <line x1="484" y1="154" x2="506" y2="198" stroke="#9ADBD5" strokeWidth="1.5" />
                      <path d="M454 198 Q 484 214 514 198 Z" fill="#9ADBD5" />
                      <rect x="470" y="178" width="28" height="20" rx="3" fill="#12752A" stroke="#FBFCFC" strokeWidth="1" />
                      <text x="484" y="192" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">₹</text>
                    </g>

                    {/* Center Check */}
                    <circle cx="420" cy="196" r="12" fill="#12752A" stroke="#FBFCFC" strokeWidth="1.5" />
                    <path d="M415 196 L418.5 199.5 L425.5 192.5" fill="none" stroke="#FBFCFC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </g>

                  {/* Lifting Serving Dome + RestroRaj Crown */}
                  <g className="ho-dome-lift">
                    <path d="M236 194 C236 84, 604 84, 604 194 Z" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2.6" />
                    <path d="M274 176 C284 118, 556 118, 566 176" fill="none" stroke="#5FB3AD" strokeWidth="2" strokeLinecap="round" />

                    {/* Royal RestroRaj Crown */}
                    <rect x="382" y="86" width="76" height="12" rx="4" fill="#9ADBD5" />
                    <path d="M386 86 L378 54 L404 72 L420 44 L436 72 L462 54 L454 86 Z" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" strokeLinejoin="round" />
                    <circle cx="378" cy="51" r="4.5" fill="#9ADBD5" className="ho-crown-gem" />
                    <circle cx="420" cy="40" r="5.5" fill="#12752A" stroke="#9ADBD5" strokeWidth="1.5" className="ho-crown-gem" />
                    <circle cx="462" cy="51" r="4.5" fill="#9ADBD5" className="ho-crown-gem" />
                  </g>
                </svg>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
