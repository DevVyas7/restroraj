import { useEffect, useState } from 'react';
import { useIsPhone } from '../../hooks/useIsPhone';
import './RestaurantScene.css';

const CAPTIONS = [
  'Every counter order gets a token',
  'Type initials, find the dish',
  'Three kinds of orders, never mixed',
  'Charge a fixed fee or by distance',
];

export function QsrScene({ feature = 0 }) {
  const isPhone = useIsPhone();
  const [phase, setPhase] = useState('before');
  const [loopTick, setLoopTick] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPhase('after');
      return undefined;
    }

    setPhase('before');
    const timer = window.setTimeout(() => {
      setPhase('after');
    }, 650);
    return () => window.clearTimeout(timer);
  }, [feature, loopTick]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return undefined;
    }
    const interval = window.setInterval(() => {
      setLoopTick((n) => n + 1);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [feature]);

  const isAfter = phase === 'after';
  const caption = CAPTIONS[feature] || CAPTIONS[0];

  return (
    <div className="rscene-card">
      <div className="rscene-stage">
        {isPhone && feature === 0 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Service counter with token printer feeding #101 and customer hand taking it"
          >
            <rect x="10" y="138" width="300" height="12" rx="4" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="2" />
            <rect x="20" y="150" width="280" height="36" rx="6" fill="#0B4A4A" />
            <rect x="30" y="80" width="96" height="58" rx="10" fill="#0F3D3D" />
            <rect x="42" y="92" width="72" height="8" rx="3" fill="#1E4E4E" />
            <circle cx="110" cy="118" r="4" fill="#15803D" />

            <g style={{ transform: isAfter ? 'translate(52px, -14px)' : 'translate(0px, 0px)', transition: 'transform 0.5s ease' }}>
              <path d="M46 34 H114 V92 L106 87 L98 92 L90 87 L82 92 L74 87 L66 92 L58 87 L46 92 Z" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2" />
              <text x="80" y="54" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">TOKEN</text>
              <text x="80" y="78" textAnchor="middle" fontSize="20" fontWeight="700" fill="#0B4A4A">#101</text>
            </g>

            <g style={{ transform: isAfter ? 'translateX(-22px)' : 'translateX(8px)', transition: 'transform 0.5s ease' }}>
              <rect x="226" y="48" width="84" height="30" rx="14" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="2" />
              <path d="M226 51 H200 C193 51 188 54 182 57 L172 58 C168 58 168 64 172 64 L186 64 L174 67 C170 68 171 74 176 73 L190 71 L182 75 C178 77 180 82 186 80 L200 76 H226 Z" fill="#FDF2E6" stroke="#B5743C" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M202 51 L188 45 C183 43 179 47 184 51 L194 56" fill="#FDF2E6" stroke="#B5743C" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          </svg>
        )}

        {isPhone && feature === 1 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Billing screen typing pbm to find Paneer Butter Masala"
          >
            <rect x="10" y="12" width="300" height="176" rx="14" fill="#0F3D3D" />
            <rect x="17" y="19" width="286" height="162" rx="10" fill="#FFFFFF" />
            <rect x="28" y="30" width="264" height="36" rx="9" fill="#F7F9F9" stroke="#0F5C5C" strokeWidth="1.8" />
            <circle cx="48" cy="48" r="6.5" fill="none" stroke="#0F5C5C" strokeWidth="2" />
            <line x1="53" y1="53" x2="58" y2="58" stroke="#0F5C5C" strokeWidth="2" strokeLinecap="round" />
            <text x="68" y="54" fontSize="16" fontWeight="700" fill="#142222">{isAfter ? 'pbm' : 'p'}</text>

            <g
              style={{
                opacity: isAfter ? 1 : 0.25,
                transform: isAfter ? 'translateY(0px)' : 'translateY(8px)',
                transition: 'opacity 0.45s ease, transform 0.45s ease',
              }}
            >
              <rect x="28" y="80" width="264" height="86" rx="12" fill="#EEF7F6" stroke="#0F5C5C" strokeWidth="1.8" />
              <circle cx="68" cy="123" r="24" fill="#EA580C" />
              <rect x="59" y="114" width="8" height="8" rx="1.5" fill="#FEF3C7" />
              <rect x="70" y="112" width="7" height="7" rx="1.5" fill="#FEF3C7" />
              <rect x="63" y="126" width="8" height="8" rx="1.5" fill="#FEF3C7" />
              <text x="104" y="116" fontSize="14" fontWeight="700" fill="#142222">Paneer Butter</text>
              <text x="104" y="135" fontSize="14" fontWeight="700" fill="#142222">Masala · ₹220</text>
              <rect x="248" y="107" width="32" height="32" rx="9" fill="#0B4A4A" />
              <path d="M258 123 H270 M264 117 V129" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
            </g>
          </svg>
        )}

        {isPhone && feature === 2 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Three separate lanes: Dine-in #101, Takeaway #102, Delivery #103"
          >
            {[
              { title: 'Dine-in', num: '#101', tag: 'Ready', x: 8, c: '#0B4A4A', bg: '#DCFCE7', tc: '#15803D', delay: '0s' },
              { title: 'Takeaway', num: '#102', tag: 'Packing', x: 112, c: '#B5743C', bg: '#FDF2E6', tc: '#B45309', delay: '0.08s' },
              { title: 'Delivery', num: '#103', tag: 'Rider', x: 216, c: '#0F5C5C', bg: '#E6F2F1', tc: '#0B4A4A', delay: '0.16s' },
            ].map((l) => (
              <g key={l.title}>
                <rect x={l.x} y="14" width="96" height="172" rx="12" fill="#F7F9F9" stroke="#D5E1E0" strokeWidth="1.5" />
                <text x={l.x + 48} y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={l.c}>{l.title}</text>
                <g
                  style={{
                    transform: isAfter ? 'translateY(0px)' : 'translateY(14px)',
                    opacity: isAfter ? 1 : 0.35,
                    transition: `transform 0.45s ease ${l.delay}, opacity 0.45s ease ${l.delay}`,
                  }}
                >
                  <rect x={l.x + 10} y="58" width="76" height="112" rx="10" fill="#FFFFFF" stroke={l.c} strokeWidth="2" />
                  <text x={l.x + 48} y="106" textAnchor="middle" fontSize="19" fontWeight="700" fill="#142222">{l.num}</text>
                  <rect x={l.x + 18} y="128" width="60" height="24" rx="12" fill={l.bg} />
                  <text x={l.x + 48} y="144" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={l.tc}>{l.tag}</text>
                </g>
              </g>
            ))}
          </svg>
        )}

        {isPhone && feature === 3 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Delivery motorcycle from Shop to Home with ₹150 food + ₹30 delivery = ₹180"
          >
            {/* Shop & Home */}
            <rect x="14" y="34" width="42" height="36" rx="4" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.8" />
            <path d="M10 34 L18 22 H52 L60 34 Z" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="1.8" />
            <text x="35" y="86" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#475569">Shop</text>

            <line x1="66" y1="64" x2="254" y2="64" stroke="#CBD5E1" strokeWidth="2.2" strokeDasharray="5 4" />
            <g style={{ transform: isAfter ? 'translateX(84px)' : 'translateX(0px)', transition: 'transform 0.65s ease' }}>
              <circle cx="98" cy="58" r="8" fill="#FFFFFF" stroke="#0F3D3D" strokeWidth="2.6" />
              <circle cx="136" cy="58" r="8" fill="#FFFFFF" stroke="#0F3D3D" strokeWidth="2.6" />
              <rect x="108" y="47" width="16" height="10" rx="2" fill="#334155" />
              <path d="M126 36 L136 58" stroke="#0B4A4A" strokeWidth="2.6" strokeLinecap="round" />
              <rect x="88" y="28" width="18" height="15" rx="3" fill="#B5743C" />
            </g>

            <path d="M264 38 L285 20 L306 38 V70 H264 Z" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.8" />
            <text x="285" y="86" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#475569">Home</text>

            <rect x="14" y="106" width="90" height="28" rx="14" fill="#0B4A4A" />
            <text x="59" y="125" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Fixed ₹30</text>
            <rect x="112" y="106" width="124" height="28" rx="14" fill="#F1F5F9" stroke="#CBD5E1" />
            <text x="174" y="125" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#475569">₹10/km × 3 km</text>

            <rect x="14" y="144" width="292" height="44" rx="12" fill="#EEF7F6" stroke="#0F5C5C" strokeWidth="1.8" />
            <text x="160" y="172" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#0B4A4A">
              ₹150 food + ₹30 = ₹180
            </text>
          </svg>
        )}

        {!isPhone && feature === 0 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Service counter with a token printer feeding out #101 and a customer hand taking it"
          >
            {/* Service counter */}
            <rect x="28" y="164" width="424" height="14" rx="5" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="2" />
            <rect x="44" y="178" width="392" height="50" rx="8" fill="#0B4A4A" />

            {/* Token printer on counter */}
            <rect x="74" y="92" width="132" height="72" rx="12" fill="#0F3D3D" />
            <rect x="90" y="106" width="100" height="10" rx="4" fill="#1E4E4E" />
            <circle cx="184" cy="140" r="5" fill="#15803D" />
            <rect x="94" y="135" width="42" height="10" rx="4" fill="#9ADBD5" />

            {/* Token ticket #101 feeding out and moving toward hand */}
            <g
              style={{
                transform: isAfter ? 'translate(76px, -18px)' : 'translate(0px, 0px)',
                transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <path
                d="M102 42 H178 V108 L170 102 L162 108 L154 102 L146 108 L138 102 L130 108 L122 102 L114 108 L102 102 Z"
                fill="#FFFFFF"
                stroke="#0F5C5C"
                strokeWidth="2"
              />
              <text x="140" y="64" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
                TOKEN
              </text>
              <text x="140" y="90" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0B4A4A">
                #101
              </text>
            </g>

            {/* Customer hand reaching in from right to take token */}
            <g
              style={{
                transform: isAfter ? 'translateX(-34px)' : 'translateX(12px)',
                transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Sleeve & cuff */}
              <rect x="336" y="60" width="108" height="36" rx="16" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="2" />
              <rect x="332" y="58" width="14" height="40" rx="5" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="2" />
              {/* Palm & fingers */}
              <path
                d="M332 64 H304 C296 64 290 67 284 71 L272 72 C267 72 267 79 272 79 L288 79 L274 82 C269 83 270 90 276 89 L292 87 L282 91 C277 93 280 99 286 97 L304 92 H332 Z"
                fill="#FDF2E6"
                stroke="#B5743C"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Thumb on top */}
              <path
                d="M304 64 L288 57 C282 54 277 59 282 64 L294 70"
                fill="#FDF2E6"
                stroke="#B5743C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        )}

        {!isPhone && feature === 1 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Billing screen where typing pbm brings up Paneer Butter Masala with its picture"
          >
            {/* Billing screen bezel */}
            <rect x="44" y="18" width="392" height="214" rx="18" fill="#0F3D3D" />
            <rect x="54" y="28" width="372" height="194" rx="12" fill="#FFFFFF" />

            {/* Search bar */}
            <rect x="74" y="44" width="332" height="40" rx="10" fill="#F7F9F9" stroke="#0F5C5C" strokeWidth="2" />
            <circle cx="96" cy="64" r="7.5" fill="none" stroke="#0F5C5C" strokeWidth="2.2" />
            <line x1="101.5" y1="69.5" x2="107" y2="75" stroke="#0F5C5C" strokeWidth="2.2" strokeLinecap="round" />
            <text x="120" y="70" fontSize="18" fontWeight="700" fill="#142222">
              {isAfter ? 'pbm' : 'p'}
            </text>
            <line
              x1={isAfter ? 161 : 134}
              y1="54"
              x2={isAfter ? 161 : 134}
              y2="74"
              stroke="#0B4A4A"
              strokeWidth="2"
            />

            {/* Result card */}
            <g
              style={{
                opacity: isAfter ? 1 : 0.25,
                transform: isAfter ? 'translateY(0px)' : 'translateY(8px)',
                transition: 'opacity 0.45s ease, transform 0.45s ease',
              }}
            >
              <rect x="74" y="102" width="332" height="98" rx="14" fill="#EEF7F6" stroke="#0F5C5C" strokeWidth="2" />

              {/* Dish bowl illustration (Paneer Butter Masala) */}
              <circle cx="128" cy="151" r="34" fill="#FFFFFF" stroke="#D5E1E0" strokeWidth="1.5" />
              <circle cx="128" cy="151" r="26" fill="#EA580C" />
              {/* Paneer cubes + cream swirl */}
              <rect x="116" y="140" width="10" height="10" rx="2" fill="#FEF3C7" />
              <rect x="131" y="138" width="9" height="9" rx="2" fill="#FEF3C7" />
              <rect x="122" y="155" width="10" height="10" rx="2" fill="#FEF3C7" />
              <path d="M114 150 Q128 144 142 152" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

              {/* Dish name & price */}
              <text x="178" y="142" fontSize="16" fontWeight="700" fill="#142222">
                Paneer Butter Masala
              </text>
              <text x="178" y="168" fontSize="15" fontWeight="700" fill="#0B4A4A">
                ₹220
              </text>

              {/* Green add badge */}
              <rect x="356" y="132" width="34" height="34" rx="10" fill="#0B4A4A" />
              <path d="M366 149 H380 M373 142 V156" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </svg>
        )}

        {!isPhone && feature === 2 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Three separate order lanes: Dine-in tray #101, Takeaway bag #102, and Delivery scooter #103"
          >
            {/* Lane 1: Dine-in */}
            <rect x="22" y="22" width="136" height="206" rx="14" fill="#F7F9F9" stroke="#D5E1E0" strokeWidth="1.6" />
            {/* Tray icon */}
            <path d="M56 54 H124 L116 66 H64 Z" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.8" />
            <circle cx="90" cy="48" r="10" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.8" />
            <text x="90" y="92" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0B4A4A">
              Dine-in
            </text>
            <g
              style={{
                transform: isAfter ? 'translateY(0px)' : 'translateY(14px)',
                opacity: isAfter ? 1 : 0.4,
                transition: 'transform 0.45s ease, opacity 0.45s ease',
              }}
            >
              <rect x="38" y="114" width="104" height="86" rx="12" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.2" />
              <text x="90" y="152" textAnchor="middle" fontSize="20" fontWeight="700" fill="#142222">#101</text>
              <rect x="56" y="166" width="68" height="22" rx="11" fill="#DCFCE7" />
              <text x="90" y="181" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803D">Ready</text>
            </g>

            {/* Lane 2: Takeaway */}
            <rect x="172" y="22" width="136" height="206" rx="14" fill="#F7F9F9" stroke="#D5E1E0" strokeWidth="1.6" />
            {/* Bag icon */}
            <path d="M228 46 C228 36 252 36 252 46" fill="none" stroke="#B5743C" strokeWidth="2" />
            <rect x="220" y="46" width="40" height="24" rx="4" fill="#FDF2E6" stroke="#B5743C" strokeWidth="1.8" />
            <text x="240" y="92" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#B45309">
              Takeaway
            </text>
            <g
              style={{
                transform: isAfter ? 'translateY(0px)' : 'translateY(14px)',
                opacity: isAfter ? 1 : 0.4,
                transition: 'transform 0.5s ease 0.08s, opacity 0.5s ease 0.08s',
              }}
            >
              <rect x="188" y="114" width="104" height="86" rx="12" fill="#FFFFFF" stroke="#B5743C" strokeWidth="2.2" />
              <text x="240" y="152" textAnchor="middle" fontSize="20" fontWeight="700" fill="#142222">#102</text>
              <rect x="206" y="166" width="68" height="22" rx="11" fill="#FDF2E6" />
              <text x="240" y="181" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B45309">Packing</text>
            </g>

            {/* Lane 3: Delivery */}
            <rect x="322" y="22" width="136" height="206" rx="14" fill="#F7F9F9" stroke="#D5E1E0" strokeWidth="1.6" />
            {/* Motorcycle icon */}
            <g>
              <circle cx="372" cy="64" r="6.5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.4" />
              <circle cx="408" cy="64" r="6.5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.4" />
              <path
                d="M372 64 L382 54 H396 L408 64 M396 54 L401 44 H406"
                fill="none"
                stroke="#0B4A4A"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M382 54 C386 48 394 48 397 54 Z" fill="#0B4A4A" />
              <rect x="366" y="42" width="15" height="12" rx="2.5" fill="#B5743C" />
            </g>
            <text x="390" y="92" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F5C5C">
              Delivery
            </text>
            <g
              style={{
                transform: isAfter ? 'translateY(0px)' : 'translateY(14px)',
                opacity: isAfter ? 1 : 0.4,
                transition: 'transform 0.5s ease 0.16s, opacity 0.5s ease 0.16s',
              }}
            >
              <rect x="338" y="114" width="104" height="86" rx="12" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.2" />
              <text x="390" y="152" textAnchor="middle" fontSize="20" fontWeight="700" fill="#142222">#103</text>
              <rect x="356" y="166" width="68" height="22" rx="11" fill="#E6F2F1" />
              <text x="390" y="181" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0B4A4A">Rider out</text>
            </g>
          </svg>
        )}

        {!isPhone && feature === 3 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Delivery scooter traveling from shop to home with ₹150 food + ₹30 delivery = ₹180 and fee rule toggle"
          >
            {/* Shop icon on left */}
            <g>
              <rect x="34" y="46" width="52" height="44" rx="5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2" />
              <path d="M28 46 L40 30 H80 L92 46 Z" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="2" />
              <rect x="52" y="64" width="16" height="26" rx="2" fill="#0B4A4A" />
              <text x="60" y="106" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">Shop</text>
            </g>

            {/* Route line */}
            <line x1="98" y1="84" x2="382" y2="84" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="6 5" />

            {/* Moving delivery motorcycle */}
            <g
              style={{
                transform: isAfter ? 'translateX(150px)' : 'translateX(0px)',
                transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Exhaust pipe */}
              <rect x="122" y="72" width="16" height="4" rx="2" fill="#475569" />
              {/* Wheels */}
              <circle cx="136" cy="76" r="9.5" fill="#FFFFFF" stroke="#0F3D3D" strokeWidth="3" />
              <circle cx="136" cy="76" r="3" fill="#0F3D3D" />
              <circle cx="180" cy="76" r="9.5" fill="#FFFFFF" stroke="#0F3D3D" strokeWidth="3" />
              <circle cx="180" cy="76" r="3" fill="#0F3D3D" />
              {/* Engine & frame */}
              <rect x="148" y="64" width="18" height="12" rx="3" fill="#334155" />
              {/* Front fork & headlight */}
              <line x1="168" y1="48" x2="180" y2="76" stroke="#0B4A4A" strokeWidth="3" strokeLinecap="round" />
              <line x1="164" y1="48" x2="173" y2="48" stroke="#0B4A4A" strokeWidth="3" strokeLinecap="round" />
              <circle cx="176" cy="54" r="3.5" fill="#F59E0B" />
              {/* Fuel tank & seat */}
              <path d="M144 58 H168 C170 52 162 49 156 51 L144 55 Z" fill="#0B4A4A" />
              {/* Rear delivery box */}
              <rect x="123" y="40" width="21" height="18" rx="3.5" fill="#B5743C" stroke="#7C4719" strokeWidth="1.5" />
            </g>

            {/* Home icon on right */}
            <g>
              <path d="M394 52 L420 30 L446 52 V90 H394 Z" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2" />
              <path d="M388 54 L420 26 L452 54" fill="none" stroke="#0B4A4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="412" y="64" width="16" height="26" rx="2" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="1.5" />
              <text x="420" y="106" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">Home</text>
            </g>

            {/* Fee Rule Toggle Pills */}
            <g>
              <rect x="34" y="138" width="96" height="32" rx="16" fill="#0B4A4A" />
              <text x="82" y="158" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">
                Fixed ₹30
              </text>

              <rect x="34" y="180" width="132" height="30" rx="15" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.4" />
              <text x="100" y="199" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">
                ₹10 per km × 3 km
              </text>
            </g>

            {/* Math Breakdown Card */}
            <rect x="184" y="134" width="266" height="84" rx="14" fill="#EEF7F6" stroke="#0F5C5C" strokeWidth="2" />
            <text x="226" y="166" textAnchor="middle" fontSize="13" fontWeight="600" fill="#475569">Food</text>
            <text x="226" y="194" textAnchor="middle" fontSize="19" fontWeight="700" fill="#142222">₹150</text>

            <text x="272" y="184" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0F5C5C">+</text>

            <text x="318" y="166" textAnchor="middle" fontSize="13" fontWeight="600" fill="#475569">Delivery</text>
            <text x="318" y="194" textAnchor="middle" fontSize="19" fontWeight="700" fill="#B45309">₹30</text>

            <text x="364" y="184" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0F5C5C">=</text>

            <text x="410" y="166" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B4A4A">Total</text>
            <text x="410" y="196" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0B4A4A">₹180</text>
          </svg>
        )}
      </div>

      <p className="rscene-caption">{caption}</p>
    </div>
  );
}
