import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Wifi, WifiOff, ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './PreviewDemos.css';

export function PreviewOfflineOptions() {
  const reduced = usePrefersReducedMotion();
  const [offline, setOffline] = useState(true);

  useEffect(() => {
    document.title = 'Offline Billing Visual Options | RestroRaj';
  }, []);

  useEffect(() => {
    if (reduced) return undefined;
    const timer = window.setInterval(() => {
      setOffline((prev) => !prev);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <div className={`pv-page ${!reduced ? 'pv-anim-on' : 'pv-anim-off'}`}>
      {/* Preview Banner */}
      <div className="pv-banner">
        <div className="container pv-banner__inner">
          <span>
            <strong>Offline Billing Visual Demo (3 Options):</strong> Compare before updating Homepage (Live site unchanged)
          </span>
          <div className="pv-banner__links">
            <button
              type="button"
              className="pv-play-btn"
              onClick={() => setOffline((o) => !o)}
            >
              {offline ? <WifiOff size={13} /> : <Wifi size={13} />}
              <span>{offline ? 'State: Internet Cut' : 'State: Online'}</span>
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
            <span className="eyebrow">No Internet? Keep Billing.</span>
            <h1>Three Real-World Offline Visuals.</h1>
            <p>
              Each demo switches automatically between <strong>Online</strong> and <strong>Internet Cut</strong> every 3.6 seconds (or toggle manually above).
            </p>
          </div>

          <div className="pv-hero-list">
            {/* OPTION 1: Unplugged Wi-Fi Router + Working Bill Printer */}
            <article className="pv-hero-option" id="offline-opt-1">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Option 1 · Recommended</span>
                <h2>Unplugged Wi-Fi Router + Working Bill Printer</h2>
                <p>
                  Router signal drops to OFF on the left, while the RestroRaj printer keeps rolling out bills into the desk tray.
                </p>
              </div>

              <div className="pv-hero-stage">
                <div className="pv-hero-stage__top">
                  <span className="hf-sample-pill">SAMPLE DATA</span>
                  <span className="pv-hero-stage__caption">
                    {offline ? 'Internet Cut · Printer Keeps Rolling Out Bills' : 'Internet Back · Saved Bills Synced ✓'}
                  </span>
                </div>

                <svg viewBox="0 0 840 270" className="pv-hero-svg" aria-label="Option 1: Wi-Fi router off while RestroRaj bill printer keeps printing into saved tray">
                  <defs>
                    <clipPath id="oo1-bill-clip">
                      <rect x="366" y="24" width="108" height="84" />
                    </clipPath>
                  </defs>

                  {/* LEFT: Physical Wi-Fi Router */}
                  <line x1="110" y1="92" x2="100" y2="54" stroke="#9ADBD5" strokeWidth="4" strokeLinecap="round" />
                  <line x1="166" y1="92" x2="176" y2="54" stroke="#9ADBD5" strokeWidth="4" strokeLinecap="round" />
                  <rect x="84" y="92" width="108" height="44" rx="8" fill="#0F5C5C" stroke={offline ? '#A84300' : '#9ADBD5'} strokeWidth="2.2" />
                  <circle cx="104" cy="114" r="5" fill={offline ? '#A84300' : '#12752A'} />
                  <circle cx="122" cy="114" r="5" fill={offline ? '#A84300' : '#9ADBD5'} />
                  <text x="156" y="118" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">
                    {offline ? 'OFF' : 'ON'}
                  </text>
                  <rect x="86" y="150" width="104" height="24" rx="12" fill={offline ? '#A84300' : '#12752A'} />
                  <text x="138" y="166" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">
                    {offline ? 'No Internet' : 'Wi-Fi Active ✓'}
                  </text>

                  {/* CENTER: Working Thermal Bill Printer */}
                  <g clipPath="url(#oo1-bill-clip)">
                    <g className="mech-bill-rise">
                      <path
                        d="M376 34 H464 V104 L458 99 L452 104 L446 99 L440 104 L434 99 L428 104 L422 99 L416 104 L410 99 L404 104 L398 99 L392 104 L386 99 L376 104 Z"
                        fill="#FBFCFC"
                        stroke="#CBD5D5"
                        strokeWidth="1.4"
                      />
                      <text x="420" y="54" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">GST BILL</text>
                      <text x="420" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101A1A">₹840</text>
                      <text x="420" y="90" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#12752A">SAVED ✓</text>
                    </g>
                  </g>
                  <rect x="336" y="106" width="168" height="72" rx="12" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2.2" />
                  <rect x="370" y="106" width="100" height="8" rx="3" fill="#0A4343" />
                  <rect x="358" y="130" width="124" height="28" rx="6" fill="#12752A" />
                  <text x="420" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FBFCFC">BILLING ON ✓</text>

                  {/* RIGHT: Saved Bills Tray on Desk -> Syncs to Backup */}
                  <rect x="574" y="98" width="188" height="94" rx="10" fill="#0A4343" stroke="#9ADBD5" strokeWidth="2" />
                  <text x="668" y="118" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9ADBD5">
                    {offline ? 'SAVED ON COUNTER (3)' : 'BACKUP SYNCED ✓'}
                  </text>
                  <rect x="590" y="130" width="48" height="44" rx="5" fill={offline ? '#FBFCFC' : '#D5E6E5'} />
                  <text x="614" y="156" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">₹840</text>
                  <rect x="644" y="130" width="48" height="44" rx="5" fill={offline ? '#FBFCFC' : '#D5E6E5'} />
                  <text x="668" y="156" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">₹520</text>
                  <rect x="698" y="130" width="48" height="44" rx="5" fill={offline ? '#FBFCFC' : '#D5E6E5'} />
                  <text x="722" y="156" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">₹1,140</text>

                  {/* Dashed line from Printer to Tray */}
                  <path d="M510 144 H564" stroke="#9ADBD5" strokeWidth="2.5" strokeDasharray="5 5" className="mech-dash-flow" />
                  <polygon points="564,139 572,144 564,149" fill="#9ADBD5" />

                  {/* Desk Surface */}
                  <rect x="44" y="210" width="752" height="14" rx="7" fill="#9ADBD5" />
                </svg>
              </div>
            </article>

            {/* OPTION 2: Cutaway "Saved Bills Tank" (PetroMitra Tank Style) */}
            <article className="pv-hero-option" id="offline-opt-2">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Option 2</span>
                <h2>Cutaway &ldquo;Saved Bills Tank&rdquo; (PetroMitra Style)</h2>
                <p>
                  When the internet valve closes, bills fill up the cutaway Counter Tank. When internet returns, the valve opens and syncs.
                </p>
              </div>

              <div className="pv-hero-stage">
                <div className="pv-hero-stage__top">
                  <span className="hf-sample-pill">SAMPLE DATA</span>
                  <span className="pv-hero-stage__caption">
                    {offline ? 'Top Valve Closed · 3 Bills Stored in Counter Tank' : 'Top Valve Open · Tank Draining to Backup ✓'}
                  </span>
                </div>

                <svg viewBox="0 0 840 270" className="pv-hero-svg" aria-label="Option 2: Cutaway saved bills tank filling when offline and syncing when online">
                  <defs>
                    <clipPath id="oo2-tank-clip">
                      <rect x="336" y="88" width="168" height="130" rx="12" />
                    </clipPath>
                  </defs>

                  {/* LEFT: Counter Register Pumping Bills */}
                  <rect x="74" y="138" width="160" height="84" rx="10" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2.2" />
                  <rect x="92" y="152" width="124" height="32" rx="5" fill="#0A4343" />
                  <text x="154" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#9ADBD5">BILLING ON ✓</text>
                  <text x="154" y="204" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">₹840 · ₹520 · ₹1,140</text>

                  {/* Pipe from Counter to Cutaway Tank */}
                  <rect x="234" y="174" width="96" height="12" fill="#0F5C5C" />
                  <path d="M240 180 H324" stroke="#9ADBD5" strokeWidth="2.5" strokeDasharray="5 5" className="mech-dash-flow" />

                  {/* CENTER: Cutaway Glass Backup Tank */}
                  <rect x="330" y="82" width="180" height="142" rx="16" fill="#0A4343" stroke="#9ADBD5" strokeWidth="2.6" />
                  <g clipPath="url(#oo2-tank-clip)">
                    <rect
                      x="336"
                      y={offline ? 120 : 186}
                      width="168"
                      height={offline ? 104 : 38}
                      fill={offline ? '#A84300' : '#12752A'}
                      className="mech-level-drop"
                    />
                    <g className="mech-wave-front" transform={`translate(336, ${offline ? 116 : 182})`}>
                      <path d="M0 5 Q 42 -4, 84 5 T 168 5 T 252 5 T 336 5 V 30 H 0 Z" fill={offline ? '#B5743C' : '#9ADBD5'} opacity="0.55" />
                    </g>
                    <text x="420" y="168" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FBFCFC">
                      {offline ? '3 Bills Saved' : 'Synced ✓'}
                    </text>
                  </g>
                  <text x="420" y="244" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9ADBD5">LOCAL COUNTER TANK</text>

                  {/* Top Pipe & Valve to Cloud Backup */}
                  <rect x="414" y="34" width="12" height="48" fill="#0F5C5C" />
                  <rect x="546" y="34" width="184" height="58" rx="10" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2" />
                  <text x="638" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9ADBD5">CLOUD BACKUP</text>
                  <text x="638" y="76" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">
                    {offline ? 'Waiting for Internet' : 'All 3 Bills Saved ✓'}
                  </text>
                  <path d="M420 40 H546" stroke={offline ? '#A84300' : '#9ADBD5'} strokeWidth="4" />

                  {/* Valve Wheel */}
                  <circle cx="420" cy="40" r="14" fill={offline ? '#A84300' : '#12752A'} stroke="#FBFCFC" strokeWidth="2" />
                  <text x="420" y="44" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FBFCFC">
                    {offline ? 'SHUT' : 'OPEN'}
                  </text>
                </svg>
              </div>
            </article>

            {/* OPTION 3: Shop "Inverter" Switch */}
            <article className="pv-hero-option" id="offline-opt-3">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Option 3</span>
                <h2>Shop &ldquo;Inverter&rdquo; Switch</h2>
                <p>
                  Just like a shop inverter: when the Internet switch flips OFF, Local Counter Backup flips ON so billing never stops.
                </p>
              </div>

              <div className="pv-hero-stage">
                <div className="pv-hero-stage__top">
                  <span className="hf-sample-pill">SAMPLE DATA</span>
                  <span className="pv-hero-stage__caption">
                    {offline ? 'Internet OFF -> Local Backup ON ✓' : 'Internet ON -> Auto-Sync Active ✓'}
                  </span>
                </div>

                <svg viewBox="0 0 840 250" className="pv-hero-svg" aria-label="Option 3: Shop inverter style switch between internet and local counter backup">
                  {/* Switch 1: Internet Line */}
                  <rect x="116" y="34" width="236" height="92" rx="12" fill="#0A4343" stroke={offline ? '#A84300' : '#9ADBD5'} strokeWidth="2.2" />
                  <text x="234" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9ADBD5">INTERNET LINE</text>
                  <rect x="164" y="76" width="140" height="32" rx="16" fill={offline ? '#A84300' : '#12752A'} />
                  <text x="234" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">
                    {offline ? 'OFF (Cut)' : 'ON ✓'}
                  </text>

                  {/* Switch 2: Local Counter Backup (Inverter) */}
                  <rect x="488" y="34" width="236" height="92" rx="12" fill="#0A4343" stroke={offline ? '#12752A' : '#9ADBD5'} strokeWidth="2.2" />
                  <text x="606" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9ADBD5">LOCAL BACKUP (INVERTER)</text>
                  <rect x="536" y="76" width="140" height="32" rx="16" fill="#12752A" />
                  <text x="606" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">
                    {offline ? 'RUNNING ON ✓' : 'READY ✓'}
                  </text>

                  {/* Power Wires to Counter */}
                  <path d="M234 126 V158 H420" fill="none" stroke={offline ? '#A84300' : '#9ADBD5'} strokeWidth="3" />
                  <path d="M606 126 V158 H420" fill="none" stroke="#12752A" strokeWidth="3.5" strokeDasharray="6 6" className="mech-dash-flow" />

                  {/* Bottom: Active Counter */}
                  <rect x="256" y="158" width="328" height="66" rx="12" fill="#0F5C5C" stroke="#12752A" strokeWidth="2.4" />
                  <text x="420" y="186" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FBFCFC">
                    COUNTER BILLING &amp; KOT PRINTING: ON ✓
                  </text>
                  <text x="420" y="206" textAnchor="middle" fontSize="9" fontWeight="600" fill="#9ADBD5">
                    ₹840 · ₹520 · ₹1,140 saved safely on your device
                  </text>
                </svg>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
