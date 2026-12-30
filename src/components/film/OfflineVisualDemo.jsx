import React, { useEffect, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import './film.css';

export function OfflineVisualDemo() {
  const [offline, setOffline] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const timer = window.setInterval(() => {
      setOffline((prev) => !prev);
    }, 3400);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="ov-wrap" aria-label="Offline billing machine and receipt printer demonstration">
      <div className="ov-switch-row">
        <span
          className={`ov-switch-slider ${offline ? 'is-off' : ''}`}
          aria-hidden="true"
        />
        <button
          type="button"
          className={!offline ? 'is-active' : ''}
          onClick={() => setOffline(false)}
        >
          <Wifi size={15} aria-hidden="true" />
          Online
        </button>
        <button
          type="button"
          className={offline ? 'is-active is-off' : ''}
          onClick={() => setOffline(true)}
        >
          <WifiOff size={15} aria-hidden="true" />
          Cut Internet
        </button>
      </div>

      {/* Blended Option 1: Unplugged Wi-Fi Router + Working Bill Printer + Saved Bills Tray */}
      <div className="ov-scene-stage">
        <div className="ov-scene-head">
          <span className="ov-scene-status">
            {offline
              ? 'Internet Cut · Stored Locally (Sync to Cloud within 5 hrs)'
              : 'Wi-Fi Connected · Synced to Cloud'}
          </span>
        </div>

        <svg viewBox="0 0 840 242" className="ov-scene-svg ov-scene-svg--desktop" aria-label="Wi-Fi router off while RestroRaj bill printer keeps printing into saved counter tray">
          <defs>
            <clipPath id="ov-bill-clip">
              <rect x="366" y="16" width="108" height="84" />
            </clipPath>
          </defs>

          {/* LEFT: Physical Wi-Fi Router */}
          <line x1="110" y1="84" x2="100" y2="46" stroke="#0F5C5C" strokeWidth="4" strokeLinecap="round" />
          <line x1="166" y1="84" x2="176" y2="46" stroke="#0F5C5C" strokeWidth="4" strokeLinecap="round" />
          <rect x="84" y="84" width="108" height="44" rx="8" fill="#0F5C5C" stroke={offline ? '#A84300' : '#0B4A4A'} strokeWidth="2.2" />
          <circle cx="104" cy="106" r="5" fill={offline ? '#A84300' : '#12752A'} />
          <circle cx="122" cy="106" r="5" fill={offline ? '#A84300' : '#9ADBD5'} />
          <text x="156" y="110" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">
            {offline ? 'OFF' : 'ON'}
          </text>
          <rect x="86" y="142" width="104" height="24" rx="12" fill={offline ? '#A84300' : '#12752A'} />
          <text x="138" y="158" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">
            {offline ? 'No Internet' : 'Wi-Fi Active'}
          </text>

          {/* CENTER: Working Thermal Bill Printer */}
          <g clipPath="url(#ov-bill-clip)">
            <g className="ov-bill-rise">
              <path
                d="M376 26 H464 V96 L458 91 L452 96 L446 91 L440 96 L434 91 L428 96 L422 91 L416 96 L410 91 L404 96 L398 91 L392 96 L386 91 L376 96 Z"
                fill="#FBFCFC"
                stroke="#CBD5D5"
                strokeWidth="1.4"
              />
              <text x="420" y="46" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">GST BILL</text>
              <text x="420" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101A1A">₹840</text>
              <text x="420" y="82" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#12752A">SAVED</text>
            </g>
          </g>
          <rect x="336" y="98" width="168" height="72" rx="12" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="2.2" />
          <rect x="370" y="98" width="100" height="8" rx="3" fill="#0A4343" />
          <rect x="358" y="122" width="124" height="28" rx="6" fill="#12752A" />
          <text x="420" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FBFCFC">BILLING ON</text>

          {/* RIGHT: Saved Bills Tray on Desk -> Syncs to Backup */}
          <rect x="574" y="90" width="188" height="94" rx="10" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.8" />
          <text x="668" y="110" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">
            {offline ? 'LOCAL STORAGE (5 HR WINDOW)' : 'SYNCED TO CLOUD'}
          </text>
          <rect x="590" y="122" width="48" height="44" rx="5" fill={offline ? '#FBFCFC' : '#D5E6E5'} stroke="#CBD5D5" strokeWidth="1.2" />
          <text x="614" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">₹840</text>
          <rect x="644" y="122" width="48" height="44" rx="5" fill={offline ? '#FBFCFC' : '#D5E6E5'} stroke="#CBD5D5" strokeWidth="1.2" />
          <text x="668" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">₹520</text>
          <rect x="698" y="122" width="48" height="44" rx="5" fill={offline ? '#FBFCFC' : '#D5E6E5'} stroke="#CBD5D5" strokeWidth="1.2" />
          <text x="722" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">₹1,140</text>

          {/* Dashed line from Printer to Tray */}
          <path d="M510 136 H564" stroke="#0F5C5C" strokeWidth="2.5" strokeDasharray="5 5" className="ov-dash-flow" />
          <polygon points="564,131 572,136 564,141" fill="#0F5C5C" />

          {/* Desk Surface */}
          <rect x="44" y="202" width="752" height="12" rx="6" fill="#0B4A4A" />
        </svg>

        {/* Compact Mobile Layout (larger legible text on phones) */}
        <svg viewBox="0 0 360 332" className="ov-scene-svg ov-scene-svg--mobile" aria-label="Wi-Fi router off while RestroRaj bill printer keeps printing into saved counter tray">
          <defs>
            <clipPath id="ov-bill-clip-mob">
              <rect x="192" y="10" width="124" height="72" />
            </clipPath>
          </defs>

          {/* TOP LEFT: Wi-Fi Router */}
          <line x1="56" y1="68" x2="48" y2="36" stroke="#0F5C5C" strokeWidth="4" strokeLinecap="round" />
          <line x1="104" y1="68" x2="112" y2="36" stroke="#0F5C5C" strokeWidth="4" strokeLinecap="round" />
          <rect x="24" y="68" width="112" height="46" rx="9" fill="#0F5C5C" stroke={offline ? '#A84300' : '#0B4A4A'} strokeWidth="2.2" />
          <circle cx="46" cy="91" r="5.5" fill={offline ? '#A84300' : '#12752A'} />
          <circle cx="66" cy="91" r="5.5" fill={offline ? '#A84300' : '#9ADBD5'} />
          <text x="104" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FBFCFC">
            {offline ? 'OFF' : 'ON'}
          </text>
          <rect x="24" y="124" width="112" height="28" rx="14" fill={offline ? '#A84300' : '#12752A'} />
          <text x="80" y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FBFCFC">
            {offline ? 'No Internet' : 'Wi-Fi Active'}
          </text>

          {/* TOP RIGHT: Thermal Bill Printer */}
          <g clipPath="url(#ov-bill-clip-mob)">
            <g className="ov-bill-rise">
              <path
                d="M206 16 H302 V78 L294 73 L286 78 L278 73 L270 78 L262 73 L254 78 L246 73 L238 78 L230 73 L222 78 L214 73 L206 78 Z"
                fill="#FBFCFC"
                stroke="#CBD5D5"
                strokeWidth="1.5"
              />
              <text x="254" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F5C5C">GST BILL</text>
              <text x="254" y="56" textAnchor="middle" fontSize="14" fontWeight="700" fill="#101A1A">₹840</text>
            </g>
          </g>
          <rect x="172" y="80" width="164" height="72" rx="12" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="2.2" />
          <rect x="206" y="80" width="96" height="8" rx="3" fill="#0A4343" />
          <rect x="190" y="106" width="128" height="30" rx="7" fill="#12752A" />
          <text x="254" y="126" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FBFCFC">BILLING ON</text>

          {/* Vertical dashed connector down to Tray */}
          <path d="M254 156 V190" stroke="#0F5C5C" strokeWidth="2.5" strokeDasharray="5 5" className="ov-dash-flow" />
          <polygon points="248,188 254,197 260,188" fill="#0F5C5C" />

          {/* BOTTOM: Saved Bills Tray */}
          <rect x="24" y="200" width="312" height="106" rx="12" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.8" />
          <text x="180" y="224" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0F5C5C">
            {offline ? 'LOCAL STORAGE (5 HR WINDOW)' : 'SYNCED TO CLOUD'}
          </text>
          <rect x="44" y="238" width="82" height="52" rx="7" fill={offline ? '#FBFCFC' : '#D5E6E5'} stroke="#CBD5D5" strokeWidth="1.4" />
          <text x="85" y="269" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F5C5C">₹840</text>
          <rect x="139" y="238" width="82" height="52" rx="7" fill={offline ? '#FBFCFC' : '#D5E6E5'} stroke="#CBD5D5" strokeWidth="1.4" />
          <text x="180" y="269" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F5C5C">₹520</text>
          <rect x="234" y="238" width="82" height="52" rx="7" fill={offline ? '#FBFCFC' : '#D5E6E5'} stroke="#CBD5D5" strokeWidth="1.4" />
          <text x="275" y="269" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F5C5C">₹1,140</text>

          {/* Desk Surface */}
          <rect x="16" y="316" width="328" height="10" rx="5" fill="#0B4A4A" />
        </svg>
      </div>
    </div>
  );
}
