import { useEffect, useState } from 'react';
import { useIsPhone } from '../../hooks/useIsPhone';
import './RestaurantScene.css';

const CAPTIONS = [
  'One item, three sizes, the right price',
  'Add extras and the price updates',
  'Give regulars a reason to return',
  'Discounts apply at the hours you set',
];

export function CafeScene({ feature = 0 }) {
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
            aria-label="Small cup ₹140, Medium cup ₹170 selected, and Large cup ₹200"
          >
            {/* Small cup */}
            <polygon points="34,74 82,74 75,144 41,144" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
            <rect x="30" y="65" width="56" height="9" rx="3.5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.5" />
            <polygon points="36,96 80,96 78,120 38,120" fill="#E6F2F1" />
            <text x="58" y="113" textAnchor="middle" fontSize="14" fontWeight="700" fill="#142222">S</text>
            <rect x="26" y="156" width="64" height="24" rx="12" fill="#475569" />
            <text x="58" y="173" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">₹140</text>

            {/* Medium cup */}
            <g style={{ transform: isAfter ? 'translateY(-4px)' : 'translateY(0px)', transition: 'transform 0.4s ease' }}>
              <polygon points="130,54 190,54 182,144 138,144" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2.8" />
              <rect x="125" y="44" width="70" height="10" rx="4" fill="#9ADBD5" stroke="#0B4A4A" strokeWidth="1.6" />
              <polygon points="133,82 187,82 184,112 136,112" fill={isAfter ? '#0B4A4A' : '#E6F2F1'} />
              <text x="160" y="102" textAnchor="middle" fontSize="15" fontWeight="700" fill={isAfter ? '#FFFFFF' : '#142222'}>M</text>
              {isAfter && (
                <g>
                  <circle cx="188" cy="40" r="11" fill="#15803D" />
                  <path d="M183 40 L186.5 43.5 L193 36.5" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
              <rect x="126" y="156" width="68" height="26" rx="13" fill={isAfter ? '#0B4A4A' : '#475569'} />
              <text x="160" y="174" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">₹170</text>
            </g>

            {/* Large cup */}
            <polygon points="230,36 294,36 285,144 239,144" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
            <rect x="225" y="26" width="74" height="11" rx="4" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.5" />
            <polygon points="234,72 290,72 288,104 236,104" fill="#E6F2F1" />
            <text x="262" y="93" textAnchor="middle" fontSize="15" fontWeight="700" fill="#142222">L</text>
            <rect x="230" y="156" width="64" height="24" rx="12" fill="#475569" />
            <text x="262" y="173" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">₹200</text>
          </svg>
        )}

        {isPhone && feature === 1 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Espresso machine and syrup bottle updating Medium ₹170 + ₹30 = ₹200"
          >
            {/* Machine */}
            <rect x="10" y="28" width="76" height="142" rx="12" fill="#0F3D3D" />
            <rect x="18" y="36" width="60" height="20" rx="5" fill="#E6F2F1" />
            <circle cx="32" cy="46" r="5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.4" />
            <circle cx="52" cy="46" r="3.5" fill="#B5743C" />
            <circle cx="66" cy="46" r="3.5" fill="#15803D" />
            <rect x="78" y="68" width="32" height="10" rx="3" fill="#334155" />
            <line x1="102" y1="78" x2="102" y2="106" stroke="#B45309" strokeWidth={isAfter ? '3.5' : '0'} strokeLinecap="round" />

            {/* Cup */}
            <polygon points="90,104 138,104 132,170 96,170" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2.4" />
            <polygon points="93,124 135,124 133,144 95,144" fill="#0B4A4A" />
            <text x="114" y="139" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">M</text>

            {/* Syrup */}
            <rect x="152" y="84" width="38" height="86" rx="8" fill="#FDF2E6" stroke="#B5743C" strokeWidth="2" />
            <rect x="163" y="68" width="16" height="16" rx="3" fill="#B5743C" />
            <path d="M171 68 V54 H126 L124 60" fill="none" stroke="#0F3D3D" strokeWidth="2.6" strokeLinecap="round" />
            <text x="171" y="132" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B5743C">SYRUP</text>
            <path
              d="M124 64 C124 64 119 72 119 76 A5 5 0 0 0 129 76 C129 72 124 64 124 64 Z"
              fill="#B5743C"
              style={{
                opacity: isAfter ? 1 : 0,
                transform: isAfter ? 'translateY(22px)' : 'translateY(0px)',
                transition: 'opacity 0.35s ease, transform 0.5s ease',
              }}
            />

            {/* Price Card */}
            <rect x="204" y="34" width="108" height="136" rx="14" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2" />
            <text x="214" y="62" fontSize="13" fontWeight="600" fill="#475569">Cup</text>
            <text x="302" y="62" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#142222">₹170</text>
            <text x="214" y="88" fontSize="13" fontWeight="600" fill="#B45309">+Shot</text>
            <text x="302" y="88" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#B45309">₹30</text>
            <line x1="214" y1="104" x2="302" y2="104" stroke="#E2E8F0" strokeWidth="1.5" />
            <text x="258" y="144" textAnchor="middle" fontSize="24" fontWeight="700" fill="#0F5C5C">
              {isAfter ? '₹200' : '₹170'}
            </text>
          </svg>
        )}

        {isPhone && feature === 2 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Loyalty points card for Customer A, gift box, and birthday cupcake"
          >
            {/* Loyalty Points Card */}
            <rect x="8" y="28" width="166" height="144" rx="14" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.2" />
            <rect x="8" y="28" width="166" height="36" rx="12" fill="#0B4A4A" />
            <text x="20" y="51" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Customer A</text>
            <text x="91" y="102" textAnchor="middle" fontSize="28" fontWeight="800" fill="#0B4A4A">
              {isAfter ? '250 pts' : '240 pts'}
            </text>
            <text x="91" y="124" textAnchor="middle" fontSize="13" fontWeight="600" fill="#475569">
              {isAfter ? '+10 pts added' : 'Loyalty card'}
            </text>
            <rect x="24" y="138" width="134" height="22" rx="11" fill={isAfter ? '#DCFCE7' : '#F1F5F9'} />
            <text x="91" y="154" textAnchor="middle" fontSize="13" fontWeight="700" fill={isAfter ? '#15803D' : '#64748B'}>
              {isAfter ? 'Birthday -₹50' : 'Regular member'}
            </text>

            {/* Gift box */}
            <g style={{ transform: isAfter ? 'translateY(-4px)' : 'translateY(0px)', transition: 'transform 0.45s ease' }}>
              <rect x="188" y="88" width="58" height="54" rx="6" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="2" />
              <rect x="184" y="76" width="66" height="16" rx="5" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="2" />
              <rect x="212" y="76" width="10" height="66" fill="#B5743C" />
              <path d="M217 76 C206 60 192 66 202 76 Z" fill="#B5743C" />
              <path d="M217 76 C228 60 242 66 232 76 Z" fill="#B5743C" />
            </g>

            {/* Cupcake */}
            <g style={{ transform: isAfter ? 'translateY(-4px)' : 'translateY(0px)', transition: 'transform 0.45s ease' }}>
              <polygon points="262,110 308,110 302,144 268,144" fill="#FDF2E6" stroke="#B5743C" strokeWidth="2" />
              <path d="M259 110 C258 94 270 86 285 86 C300 86 312 94 311 110 Z" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2" />
              <rect x="282" y="64" width="6" height="22" rx="2.5" fill="#0F5C5C" />
              <path
                d="M285 46 C285 46 279 56 279 60 A6 6 0 0 0 291 60 C291 56 285 46 285 46 Z"
                fill="#F59E0B"
                style={{ opacity: isAfter ? 1 : 0.35, transition: 'opacity 0.4s ease' }}
              />
            </g>
          </svg>
        )}

        {isPhone && feature === 3 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Clock at 4 PM, 20% off coupon, and ₹200 dropping to ₹160"
          >
            {/* Clock */}
            <circle cx="56" cy="86" r="40" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="3" />
            <line x1="56" y1="86" x2="56" y2="58" stroke="#0B4A4A" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="56" y1="86" x2="76" y2="98" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
            <circle cx="56" cy="86" r="3.5" fill="#0B4A4A" />
            <rect x="26" y="138" width="60" height="24" rx="12" fill="#0B4A4A" />
            <text x="56" y="155" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">4 PM</text>

            {/* Coupon */}
            <g style={{ transform: isAfter ? 'scale(1.04)' : 'scale(0.96)', transformOrigin: '159px 92px', transition: 'transform 0.45s ease' }}>
              <rect x="110" y="54" width="98" height="76" rx="10" fill="#FDF2E6" stroke="#B5743C" strokeWidth="2.2" strokeDasharray="5 3" />
              <text x="159" y="90" textAnchor="middle" fontSize="19" fontWeight="700" fill="#B45309">20% off</text>
              <text x="159" y="114" textAnchor="middle" fontSize="13" fontWeight="600" fill="#7C4719">Happy Hr</text>
            </g>

            {/* Price */}
            <rect x="220" y="42" width="92" height="104" rx="14" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.2" />
            <text x="266" y="76" textAnchor="middle" fontSize="16" fontWeight="600" fill="#64748B">₹200</text>
            {isAfter && <line x1="242" y1="71" x2="290" y2="71" stroke="#B91C1C" strokeWidth="2.4" />}
            <text x="266" y="122" textAnchor="middle" fontSize="26" fontWeight="700" fill={isAfter ? '#15803D' : '#CBD5E1'}>
              {isAfter ? '₹160' : '₹200'}
            </text>
          </svg>
        )}

        {!isPhone && feature === 0 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Small cup ₹140, Medium cup ₹170 selected, and Large cup ₹200"
          >
            {/* Small cup */}
            <g>
              <polygon points="74,98 136,98 128,176 82,176" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
              <rect x="70" y="88" width="70" height="11" rx="4" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.6" />
              <rect x="82" y="79" width="46" height="9" rx="3" fill="#0F5C5C" />
              <polygon points="77,124 133,124 131,150 79,150" fill="#E6F2F1" />
              <text x="105" y="142" textAnchor="middle" fontSize="14" fontWeight="700" fill="#142222">S</text>
              <rect x="69" y="192" width="72" height="24" rx="12" fill="#475569" />
              <text x="105" y="208" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">₹140</text>
            </g>

            {/* Medium cup (gets selected) */}
            <g
              style={{
                transform: isAfter ? 'translateY(-6px)' : 'translateY(0px)',
                transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {isAfter && (
                <ellipse cx="240" cy="186" rx="52" ry="8" fill="#D5E6E5" />
              )}
              <polygon
                points="204,76 276,76 266,176 214,176"
                fill="#FFFFFF"
                stroke={isAfter ? '#0B4A4A' : '#475569'}
                strokeWidth={isAfter ? '3' : '2.2'}
              />
              <rect x="199" y="65" width="82" height="12" rx="4" fill="#9ADBD5" stroke="#0B4A4A" strokeWidth="1.8" />
              <rect x="213" y="55" width="54" height="10" rx="3" fill="#0B4A4A" />
              <polygon
                points="208,108 272,108 269,142 211,142"
                fill={isAfter ? '#0B4A4A' : '#E6F2F1'}
                style={{ transition: 'fill 0.4s ease' }}
              />
              <text
                x="240"
                y="130"
                textAnchor="middle"
                fontSize="16"
                fontWeight="700"
                fill={isAfter ? '#FFFFFF' : '#142222'}
              >
                M
              </text>
              {isAfter && (
                <g>
                  <circle cx="276" cy="56" r="12" fill="#15803D" />
                  <path d="M270 56 L274 60 L282 52" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
              <rect
                x="202"
                y="192"
                width="76"
                height="26"
                rx="13"
                fill={isAfter ? '#0B4A4A' : '#475569'}
                style={{ transition: 'fill 0.4s ease' }}
              />
              <text x="240" y="209" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">₹170</text>
            </g>

            {/* Large cup */}
            <g>
              <polygon points="334,54 416,54 405,176 345,176" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
              <rect x="329" y="42" width="92" height="13" rx="4" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.6" />
              <rect x="344" y="32" width="62" height="10" rx="3" fill="#0F5C5C" />
              <polygon points="339,96 411,96 408,132 342,132" fill="#E6F2F1" />
              <text x="375" y="119" textAnchor="middle" fontSize="16" fontWeight="700" fill="#142222">L</text>
              <rect x="339" y="192" width="72" height="24" rx="12" fill="#475569" />
              <text x="375" y="208" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">₹200</text>
            </g>
          </svg>
        )}

        {!isPhone && feature === 1 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Espresso machine pouring an extra shot and syrup bottle adding a drop straight down into the medium cup, updating ₹170 + ₹30 = ₹200"
          >
            {/* Countertop baseline */}
            <line x1="20" y1="210" x2="296" y2="210" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />

            {/* Espresso Machine on left */}
            <g>
              <rect x="30" y="28" width="94" height="8" rx="4" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="1.5" />
              <rect x="24" y="36" width="106" height="174" rx="14" fill="#0F3D3D" />
              <rect x="34" y="46" width="86" height="26" rx="6" fill="#E6F2F1" />
              <circle cx="52" cy="59" r="7.5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.5" />
              <line x1="52" y1="59" x2="56" y2="55" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="80" cy="59" r="4" fill="#0F5C5C" />
              <circle cx="95" cy="59" r="4" fill="#B5743C" />
              <circle cx="110" cy="59" r="4" fill="#15803D" />
              <rect x="34" y="190" width="86" height="10" rx="4" fill="#1E4E4E" />

              {/* Portafilter arm extending cleanly over left side of cup */}
              <rect x="118" y="84" width="44" height="12" rx="4" fill="#334155" />
              <rect x="144" y="94" width="16" height="8" rx="2.5" fill="#475569" />
              <rect x="150" y="102" width="4" height="6" rx="1.5" fill="#475569" />

              {/* Vertical espresso pour */}
              <line
                x1="152"
                y1="108"
                x2="152"
                y2="132"
                stroke="#B45309"
                strokeWidth={isAfter ? '3.5' : '0'}
                strokeLinecap="round"
                style={{ transition: 'stroke-width 0.35s ease' }}
              />
            </g>

            {/* Medium cup centered between machine and syrup bottle */}
            <g>
              <polygon points="140,130 198,130 191,210 147,210" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2.4" />
              <ellipse cx="169" cy="130" rx="29" ry="5.5" fill="#D5E6E5" stroke="#0B4A4A" strokeWidth="1.8" />
              <polygon points="143,154 195,154 193,178 145,178" fill="#0B4A4A" />
              <text x="169" y="171" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">M</text>
            </g>

            {/* Upright Syrup Bottle on right */}
            <g>
              <path
                d="M218 112 C218 102 226 96 234 96 H252 C260 96 268 102 268 112 V200 C268 206 264 210 258 210 H228 C222 210 218 206 218 200 Z"
                fill="#FDF2E6"
                stroke="#B5743C"
                strokeWidth="2.2"
              />
              <rect x="234" y="78" width="18" height="18" rx="3" fill="#B5743C" />
              {/* Pump nozzle reaching directly over right side of cup (x=186) */}
              <path
                d="M243 78 V62 H188 L184 68"
                fill="none"
                stroke="#0F3D3D"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="225" y="132" width="36" height="44" rx="6" fill="#B5743C" />
              <text x="243" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">SYRUP</text>

              {/* Vertical syrup drop falling straight down from nozzle tip (184, 72) into cup */}
              <path
                d="M184 74 C184 74 179 82 179 86 A5 5 0 0 0 189 86 C189 82 184 74 184 74 Z"
                fill="#B5743C"
                style={{
                  opacity: isAfter ? 1 : 0,
                  transform: isAfter ? 'translateY(34px)' : 'translateY(0px)',
                  transition: 'opacity 0.35s ease, transform 0.5s ease',
                }}
              />
            </g>

            {/* Connector arrow to price */}
            <line
              x1="284"
              y1="125"
              x2="314"
              y2="125"
              stroke={isAfter ? '#0F5C5C' : '#94A3B8'}
              strokeWidth="2.4"
              strokeDasharray="4 4"
            />
            <path
              d="M308 119 L316 125 L308 131"
              fill="none"
              stroke={isAfter ? '#0F5C5C' : '#94A3B8'}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Price Card */}
            <g>
              <rect x="324" y="46" width="132" height="158" rx="16" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2" />
              <text x="340" y="78" fontSize="12.5" fontWeight="600" fill="#475569">Medium</text>
              <text x="440" y="78" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#142222">₹170</text>

              <text
                x="340"
                y="106"
                fontSize="12.5"
                fontWeight="600"
                fill="#B45309"
                style={{ opacity: isAfter ? 1 : 0.25, transition: 'opacity 0.4s ease' }}
              >
                + Extra
              </text>
              <text
                x="440"
                y="106"
                textAnchor="end"
                fontSize="13.5"
                fontWeight="700"
                fill="#B45309"
                style={{ opacity: isAfter ? 1 : 0.25, transition: 'opacity 0.4s ease' }}
              >
                ₹30
              </text>

              <line x1="340" y1="126" x2="440" y2="126" stroke="#E2E8F0" strokeWidth="1.5" />
              <text x="390" y="150" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#64748B">
                Total
              </text>
              <text
                x="390"
                y="184"
                textAnchor="middle"
                fontSize="29"
                fontWeight="700"
                fill={isAfter ? '#0F5C5C' : '#142222'}
                style={{ transition: 'fill 0.4s ease' }}
              >
                {isAfter ? '₹200' : '₹170'}
              </text>
            </g>
          </svg>
        )}

        {!isPhone && feature === 2 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Loyalty points card for Customer A, gift box, and birthday cupcake"
          >
            {/* Loyalty Points Card */}
            <rect x="26" y="42" width="212" height="166" rx="16" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.4" />
            <rect x="26" y="42" width="212" height="40" rx="14" fill="#0B4A4A" />
            <text x="44" y="67" fontSize="13.5" fontWeight="700" fill="#FFFFFF">
              Customer A
            </text>
            <text x="220" y="67" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#9ADBD5">
              Loyalty Points
            </text>

            <text
              x="132"
              y="128"
              textAnchor="middle"
              fontSize="34"
              fontWeight="800"
              fill="#0B4A4A"
            >
              {isAfter ? '250 pts' : '240 pts'}
            </text>
            <text x="132" y="150" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">
              {isAfter ? '+10 pts added today' : 'Points balance'}
            </text>

            <rect x="44" y="168" width="176" height="24" rx="12" fill={isAfter ? '#DCFCE7' : '#F1F5F9'} />
            <text x="132" y="184" textAnchor="middle" fontSize="12" fontWeight="700" fill={isAfter ? '#15803D' : '#64748B'}>
              {isAfter ? 'Birthday -₹50 applied' : 'Earn points every visit'}
            </text>

            {/* Gift box */}
            <g
              style={{
                transform: isAfter ? 'translateY(-4px)' : 'translateY(0px)',
                transition: 'transform 0.45s ease',
              }}
            >
              <rect x="266" y="114" width="84" height="72" rx="8" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="2" />
              <rect x="260" y="96" width="96" height="22" rx="6" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="2" />
              <rect x="301" y="96" width="14" height="90" fill="#B5743C" />
              <path d="M308 96 C294 74 274 82 288 96 Z" fill="#B5743C" />
              <path d="M308 96 C322 74 342 82 328 96 Z" fill="#B5743C" />
            </g>

            {/* Birthday cupcake */}
            <g
              style={{
                transform: isAfter ? 'translateY(-4px)' : 'translateY(0px)',
                transition: 'transform 0.45s ease',
              }}
            >
              {/* Cupcake liner */}
              <polygon points="384,144 448,144 440,188 392,188" fill="#FDF2E6" stroke="#B5743C" strokeWidth="2" />
              <line x1="404" y1="144" x2="407" y2="188" stroke="#B5743C" strokeWidth="1.2" />
              <line x1="428" y1="144" x2="425" y2="188" stroke="#B5743C" strokeWidth="1.2" />
              {/* Frosting */}
              <path
                d="M380 144 C378 122 396 112 416 112 C436 112 454 122 452 144 Z"
                fill="#FFFFFF"
                stroke="#0F5C5C"
                strokeWidth="2"
              />
              {/* Candle & flame */}
              <rect x="412" y="84" width="8" height="28" rx="3" fill="#0F5C5C" />
              <path
                d="M416 62 C416 62 409 74 409 78 A7 7 0 0 0 423 78 C423 74 416 62 416 62 Z"
                fill="#F59E0B"
                style={{ opacity: isAfter ? 1 : 0.35, transition: 'opacity 0.4s ease' }}
              />
            </g>
          </svg>
        )}

        {!isPhone && feature === 3 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Wall clock at 4 PM, 20% off coupon ticket, and price dropping from ₹200 to ₹160"
          >
            {/* Wall clock at 4 PM */}
            <circle cx="92" cy="112" r="54" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="3.5" />
            <circle cx="92" cy="112" r="46" fill="#F7F9F9" stroke="#D5E1E0" strokeWidth="1.2" />
            {/* Hour tick marks */}
            <line x1="92" y1="70" x2="92" y2="78" stroke="#0F5C5C" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="134" y1="112" x2="126" y2="112" stroke="#0F5C5C" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="92" y1="154" x2="92" y2="146" stroke="#0F5C5C" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="50" y1="112" x2="58" y2="112" stroke="#0F5C5C" strokeWidth="2.5" strokeLinecap="round" />
            {/* Minute hand at 12 */}
            <line x1="92" y1="112" x2="92" y2="78" stroke="#0B4A4A" strokeWidth="3" strokeLinecap="round" />
            {/* Hour hand at 4 */}
            <line x1="92" y1="112" x2="116" y2="126" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="92" cy="112" r="4.5" fill="#0B4A4A" />
            <rect x="60" y="180" width="64" height="24" rx="12" fill="#0B4A4A" />
            <text x="92" y="196" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">4 PM</text>

            {/* Coupon ticket */}
            <g
              style={{
                transform: isAfter ? 'scale(1.03)' : 'scale(0.97)',
                transformOrigin: '240px 122px',
                transition: 'transform 0.45s ease',
              }}
            >
              <rect x="172" y="72" width="136" height="92" rx="12" fill="#FDF2E6" stroke="#B5743C" strokeWidth="2.5" strokeDasharray="6 4" />
              <text x="240" y="114" textAnchor="middle" fontSize="24" fontWeight="700" fill="#B45309">
                20% off
              </text>
              <text x="240" y="142" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#7C4719">
                Happy Hour
              </text>
            </g>

            {/* Price change ₹200 -> ₹160 */}
            <rect x="334" y="58" width="120" height="128" rx="16" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.2" />
            <text x="394" y="102" textAnchor="middle" fontSize="20" fontWeight="600" fill="#64748B">
              ₹200
            </text>
            {isAfter && (
              <line x1="364" y1="96" x2="424" y2="96" stroke="#B91C1C" strokeWidth="2.5" />
            )}
            <text
              x="394"
              y="156"
              textAnchor="middle"
              fontSize="32"
              fontWeight="700"
              fill={isAfter ? '#15803D' : '#CBD5E1'}
              style={{ transition: 'fill 0.4s ease' }}
            >
              {isAfter ? '₹160' : '₹200'}
            </text>
          </svg>
        )}
      </div>

      <p className="rscene-caption">{caption}</p>
    </div>
  );
}
