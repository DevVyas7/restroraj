import { useEffect, useState } from 'react';
import { useIsPhone } from '../../hooks/useIsPhone';
import './RestaurantScene.css';

const CAPTIONS = [
  'Know how many tiffins to cook',
  'See who needs to renew',
  'Quote, take an advance, track the balance',
  'Send a reminder and mark it paid',
];

export function TiffinScene({ feature = 0 }) {
  const isPhone = useIsPhone();
  const [phase, setPhase] = useState('before');
  const [stage2, setStage2] = useState(false);
  const [loopTick, setLoopTick] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPhase('after');
      setStage2(true);
      return undefined;
    }

    setPhase('before');
    setStage2(false);
    const t1 = window.setTimeout(() => {
      setPhase('after');
    }, 650);
    const t2 = window.setTimeout(() => {
      setStage2(true);
    }, 1350);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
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
            aria-label="Lunch 48 (38 regular, 10 no-onion) and Dinner 52 tiffins"
          >
            <rect x="8" y="12" width="148" height="176" rx="14" fill="#F7F9F9" stroke="#D5E1E0" strokeWidth="1.5" />
            <circle cx="34" cy="38" r="10" fill="#F59E0B" />
            <rect x="52" y="24" width="92" height="26" rx="13" fill="#0B4A4A" />
            <text x="98" y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Lunch 48</text>
            <g style={{ transform: isAfter ? 'translateY(-3px)' : 'translateY(0px)', transition: 'transform 0.45s ease' }}>
              <rect x="50" y="70" width="64" height="18" rx="5" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="1.8" />
              <rect x="50" y="88" width="64" height="18" rx="5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.8" />
              <rect x="50" y="106" width="64" height="18" rx="5" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="1.8" />
            </g>
            <rect x="16" y="138" width="132" height="38" rx="9" fill="#FDF2E6" stroke="#B5743C" strokeWidth="1.4" />
            <text x="82" y="154" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#7C4719">38 regular</text>
            <text x="82" y="170" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#7C4719">10 no-onion</text>

            <rect x="164" y="12" width="148" height="176" rx="14" fill="#F7F9F9" stroke="#D5E1E0" strokeWidth="1.5" />
            <path d="M192 26 A11 11 0 1 0 202 46 A9 9 0 1 1 192 26 Z" fill="#0F5C5C" />
            <rect x="210" y="24" width="92" height="26" rx="13" fill="#B5743C" />
            <text x="256" y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Dinner 52</text>
            <g style={{ transform: isAfter ? 'translateY(-3px)' : 'translateY(0px)', transition: 'transform 0.45s ease 0.1s' }}>
              <rect x="206" y="70" width="64" height="18" rx="5" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="1.8" />
              <rect x="206" y="88" width="64" height="18" rx="5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.8" />
              <rect x="206" y="106" width="64" height="18" rx="5" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="1.8" />
            </g>
            <rect x="172" y="138" width="132" height="38" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="238" y="162" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#475569">Evening ready</text>
          </svg>
        )}

        {isPhone && feature === 1 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Customer A calendar showing 3 days left turning into 30 days renewed"
          >
            <rect x="16" y="18" width="142" height="164" rx="14" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2.2" />
            <path d="M16 32 C16 24 22 18 30 18 H144 C152 18 158 24 158 32 V56 H16 Z" fill="#0B4A4A" />
            <text x="87" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">Customer A</text>
            <text x="87" y="114" textAnchor="middle" fontSize="44" fontWeight="800" fill={isAfter ? '#0F5C5C' : '#B45309'}>
              {isAfter ? '30' : '3'}
            </text>
            <text x="87" y="138" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={isAfter ? '#0F5C5C' : '#B45309'}>
              {isAfter ? 'days active' : 'days left'}
            </text>
            <rect x="28" y="150" width="118" height="22" rx="11" fill={isAfter ? '#DCFCE7' : '#FDF2E6'} />
            <text x="87" y="165" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={isAfter ? '#15803D' : '#B45309'}>
              {isAfter ? 'Renewed' : 'Expiring'}
            </text>

            {/* Tiffin box on right */}
            <g style={{ transform: isAfter ? 'translateY(-4px)' : 'translateY(0px)', transition: 'transform 0.45s ease' }}>
              <path d="M214 44 V30 H266 V44" fill="none" stroke="#0B4A4A" strokeWidth="2.6" strokeLinecap="round" />
              <rect x="200" y="46" width="80" height="28" rx="6" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2" />
              <rect x="200" y="74" width="80" height="28" rx="6" fill="#E6F2F1" stroke="#0B4A4A" strokeWidth="2" />
              <rect x="200" y="102" width="80" height="28" rx="6" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2" />
              <circle cx="274" cy="128" r="16" fill="#15803D" stroke="#FFFFFF" strokeWidth="2.5" style={{ opacity: isAfter ? 1 : 0.3, transition: 'opacity 0.4s ease' }} />
              <path d="M267 128 L272 133 L282 123" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="194" y="152" width="92" height="26" rx="13" fill={isAfter ? '#0B4A4A' : '#E2E8F0'} />
              <text x="240" y="170" textAnchor="middle" fontSize="13" fontWeight="700" fill={isAfter ? '#FFFFFF' : '#475569'}>
                {isAfter ? 'Renewed ✓' : 'Monthly'}
              </text>
            </g>
          </svg>
        )}

        {isPhone && feature === 2 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Catering pot and Party Quote ₹36,000, Advance ₹10,000, Balance ₹26,000"
          >
            {/* Pot */}
            <path d="M20 72 C24 58 96 58 100 72 Z" fill="#9ADBD5" stroke="#0B4A4A" strokeWidth="2" />
            <rect x="16" y="72" width="88" height="8" rx="4" fill="#0B4A4A" />
            <path d="M20 80 H100 L95 144 C93 152 80 156 60 156 C40 156 27 152 25 144 Z" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2.2" />
            <rect x="26" y="102" width="68" height="20" rx="4" fill="#FDF2E6" stroke="#B5743C" strokeWidth="1.3" />
            <text x="60" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7C4719">120 meals</text>

            {/* Quote */}
            <rect x="118" y="16" width="192" height="168" rx="14" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2" />
            <rect x="118" y="16" width="192" height="32" rx="12" fill="#0B4A4A" />
            <text x="214" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Party Quote</text>
            <text x="130" y="72" fontSize="13" fontWeight="600" fill="#475569">Total</text>
            <text x="298" y="72" textAnchor="end" fontSize="14" fontWeight="700" fill="#142222">₹36,000</text>
            <text x="130" y="96" fontSize="13" fontWeight="600" fill="#15803D">Advance</text>
            <text x="298" y="96" textAnchor="end" fontSize="14" fontWeight="700" fill="#15803D">₹10,000</text>
            <line x1="130" y1="108" x2="298" y2="108" stroke="#E2E8F0" strokeWidth="1.4" />
            <text x="130" y="132" fontSize="13.5" fontWeight="700" fill="#0B4A4A">Balance</text>
            <text x="298" y="132" textAnchor="end" fontSize="16" fontWeight="700" fill="#0B4A4A">₹26,000</text>
            <g
              style={{
                opacity: isAfter ? 1 : 0,
                transform: isAfter ? 'scale(1) rotate(-3deg)' : 'scale(1.15) rotate(-3deg)',
                transformOrigin: '214px 159px',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
              }}
            >
              <rect x="140" y="146" width="148" height="26" rx="7" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.8" />
              <text x="214" y="164" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#15803D">Advance received</text>
            </g>
          </svg>
        )}

        {isPhone && feature === 3 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Khata ledger showing ₹2,400 due, reminder sent, and Paid stamp"
          >
            <rect x="10" y="34" width="186" height="144" rx="10" fill="#B5743C" />
            <rect x="18" y="42" width="80" height="128" rx="5" fill="#FFFFFF" />
            <rect x="104" y="42" width="84" height="128" rx="5" fill="#FFFFFF" />
            <text x="28" y="66" fontSize="13" fontWeight="700" fill="#0B4A4A">Khata</text>
            <line x1="28" y1="84" x2="86" y2="84" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
            <line x1="28" y1="102" x2="78" y2="102" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
            <text x="146" y="66" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#475569">Customer A</text>
            <text x="146" y="102" textAnchor="middle" fontSize="20" fontWeight="700" fill={stage2 ? '#64748B' : '#B91C1C'}>₹2,400</text>
            <g
              style={{
                opacity: stage2 ? 1 : 0,
                transform: stage2 ? 'scale(1) rotate(-6deg)' : 'scale(1.2) rotate(-6deg)',
                transformOrigin: '146px 137px',
                transition: 'opacity 0.35s ease, transform 0.35s ease',
              }}
            >
              <rect x="112" y="124" width="68" height="26" rx="6" fill="#DCFCE7" stroke="#15803D" strokeWidth="2" />
              <text x="146" y="142" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#15803D">Paid</text>
            </g>

            <g
              style={{
                opacity: isAfter ? 1 : 0.25,
                transform: isAfter ? 'translate(0px, -4px)' : 'translate(-10px, 4px)',
                transition: 'opacity 0.45s ease, transform 0.45s ease',
              }}
            >
              <rect x="206" y="36" width="106" height="58" rx="12" fill="#EEF7F6" stroke="#0F5C5C" strokeWidth="2" />
              <text x="259" y="62" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B4A4A">Reminder</text>
              <text x="259" y="80" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#475569">sent</text>
            </g>
          </svg>
        )}

        {!isPhone && feature === 0 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Stacked tiffin boxes under sun for Lunch 48 (38 regular, 10 no-onion) and under moon for Dinner 52"
          >
            {/* Left Group: Sun + Lunch 48 */}
            <rect x="24" y="18" width="208" height="214" rx="16" fill="#F7F9F9" stroke="#D5E1E0" strokeWidth="1.5" />
            {/* Sun */}
            <g>
              <circle cx="72" cy="54" r="14" fill="#F59E0B" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="72"
                  y1="32"
                  x2="72"
                  y2="36"
                  stroke="#F59E0B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  transform={`rotate(${deg} 72 54)`}
                />
              ))}
            </g>
            <rect x="106" y="40" width="106" height="28" rx="14" fill="#0B4A4A" />
            <text x="159" y="58" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">
              Lunch 48
            </text>

            {/* Stacked Steel Tiffin Box (Lunch) */}
            <g
              style={{
                transform: isAfter ? 'translateY(-3px)' : 'translateY(0px)',
                transition: 'transform 0.45s ease',
              }}
            >
              <path d="M104 94 V84 H152 V94" fill="none" stroke="#0F5C5C" strokeWidth="2.4" strokeLinecap="round" />
              <rect x="92" y="94" width="72" height="22" rx="6" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="2" />
              <rect x="92" y="116" width="72" height="22" rx="6" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2" />
              <rect x="92" y="138" width="72" height="22" rx="6" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="2" />
              <line x1="88" y1="94" x2="88" y2="156" stroke="#0B4A4A" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="168" y1="94" x2="168" y2="156" stroke="#0B4A4A" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            {/* Small kitchen note for lunch */}
            <rect x="40" y="176" width="176" height="40" rx="10" fill="#FDF2E6" stroke="#B5743C" strokeWidth="1.5" />
            <text x="128" y="200" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7C4719">
              38 regular, 10 no-onion
            </text>

            {/* Right Group: Moon + Dinner 52 */}
            <rect x="248" y="18" width="208" height="214" rx="16" fill="#F7F9F9" stroke="#D5E1E0" strokeWidth="1.5" />
            {/* Crescent Moon */}
            <path
              d="M300 40 A14 14 0 1 0 314 64 A11 11 0 1 1 300 40 Z"
              fill="#0F5C5C"
            />
            <rect x="330" y="40" width="106" height="28" rx="14" fill="#B5743C" />
            <text x="383" y="58" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">
              Dinner 52
            </text>

            {/* Stacked Steel Tiffin Box (Dinner) */}
            <g
              style={{
                transform: isAfter ? 'translateY(-3px)' : 'translateY(0px)',
                transition: 'transform 0.45s ease 0.1s',
              }}
            >
              <path d="M328 94 V84 H376 V94" fill="none" stroke="#0F5C5C" strokeWidth="2.4" strokeLinecap="round" />
              <rect x="316" y="94" width="72" height="22" rx="6" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="2" />
              <rect x="316" y="116" width="72" height="22" rx="6" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2" />
              <rect x="316" y="138" width="72" height="22" rx="6" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="2" />
              <line x1="312" y1="94" x2="312" y2="156" stroke="#0B4A4A" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="392" y1="94" x2="392" y2="156" stroke="#0B4A4A" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            <rect x="272" y="176" width="160" height="40" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="352" y="200" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">
              Evening dispatch ready
            </text>
          </svg>
        )}

        {!isPhone && feature === 1 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Flip calendar for Customer A showing 3 days left turning into a renewed 30-day tiffin plan"
          >
            {/* Large Tear-off / Flip Calendar on Left */}
            <g>
              {/* Soft back page */}
              <rect x="68" y="34" width="170" height="184" rx="16" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="1.8" />
              {/* Main front calendar page */}
              <rect x="60" y="26" width="170" height="184" rx="16" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2.5" />
              {/* Header */}
              <path d="M60 42 C60 32 66 26 76 26 H214 C224 26 230 32 230 42 V72 H60 Z" fill="#0B4A4A" />
              {/* Twin binder rings */}
              <rect x="96" y="16" width="12" height="20" rx="5" fill="#9ADBD5" stroke="#0B4A4A" strokeWidth="1.8" />
              <rect x="182" y="16" width="12" height="20" rx="5" fill="#9ADBD5" stroke="#0B4A4A" strokeWidth="1.8" />

              <text x="145" y="55" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">
                Customer A
              </text>

              {/* Big bold day number */}
              <text
                x="145"
                y="138"
                textAnchor="middle"
                fontSize="56"
                fontWeight="800"
                fill={isAfter ? '#0F5C5C' : '#B45309'}
                style={{ transition: 'fill 0.4s ease' }}
              >
                {isAfter ? '30' : '3'}
              </text>
              <text
                x="145"
                y="164"
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill={isAfter ? '#0F5C5C' : '#B45309'}
              >
                {isAfter ? 'days active' : 'days left'}
              </text>

              {/* Bottom status strip */}
              <rect
                x="78"
                y="176"
                width="134"
                height="22"
                rx="11"
                fill={isAfter ? '#DCFCE7' : '#FDF2E6'}
              />
              <text
                x="145"
                y="191"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill={isAfter ? '#15803D' : '#B45309'}
              >
                {isAfter ? 'Plan renewed' : 'Expires soon'}
              </text>
            </g>

            {/* Dotted arrow */}
            <line
              x1="248"
              y1="118"
              x2="286"
              y2="118"
              stroke={isAfter ? '#0F5C5C' : '#94A3B8'}
              strokeWidth="2.6"
              strokeDasharray="5 4"
            />
            <path
              d="M280 112 L288 118 L280 124"
              fill="none"
              stroke={isAfter ? '#0F5C5C' : '#94A3B8'}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Right: Large 3-tier Tiffin Carrier + Renewed Badge */}
            <g
              style={{
                transform: isAfter ? 'translateY(-4px)' : 'translateY(0px)',
                transition: 'transform 0.45s ease',
              }}
            >
              {/* Handle */}
              <path d="M342 64 V46 H402 V64" fill="none" stroke="#0B4A4A" strokeWidth="3" strokeLinecap="round" />
              <rect x="358" y="40" width="28" height="8" rx="4" fill="#B5743C" />
              {/* Lid */}
              <path d="M324 66 C324 56 420 56 420 66 Z" fill="#9ADBD5" stroke="#0B4A4A" strokeWidth="2.2" />
              {/* 3 Tiers */}
              <rect x="326" y="66" width="92" height="34" rx="8" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2.2" />
              <rect x="326" y="100" width="92" height="34" rx="8" fill="#E6F2F1" stroke="#0B4A4A" strokeWidth="2.2" />
              <rect x="326" y="134" width="92" height="34" rx="8" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2.2" />
              {/* Side latches */}
              <line x1="320" y1="68" x2="320" y2="164" stroke="#0B4A4A" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="424" y1="68" x2="424" y2="164" stroke="#0B4A4A" strokeWidth="2.8" strokeLinecap="round" />

              {/* Checkmark badge */}
              <g
                style={{
                  opacity: isAfter ? 1 : 0.3,
                  transform: isAfter ? 'scale(1)' : 'scale(0.85)',
                  transformOrigin: '416px 168px',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}
              >
                <circle cx="416" cy="168" r="20" fill="#15803D" stroke="#FFFFFF" strokeWidth="3" />
                <path d="M407 168 L413 174 L426 161" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              <rect x="322" y="186" width="100" height="26" rx="13" fill={isAfter ? '#0B4A4A' : '#E2E8F0'} />
              <text
                x="372"
                y="203"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill={isAfter ? '#FFFFFF' : '#475569'}
              >
                {isAfter ? 'Renewed ✓' : 'Monthly Plan'}
              </text>
            </g>
          </svg>
        )}

        {!isPhone && feature === 2 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Catering handi pot and serving plates on counter next to quote sheet for 120 lunches ₹36,000, advance ₹10,000, balance ₹26,000"
          >
            {/* Serving Table / Countertop */}
            <rect x="22" y="198" width="188" height="10" rx="5" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="1.8" />

            {/* Steam wisps */}
            <g
              style={{
                opacity: isAfter ? 0.9 : 0.35,
                transform: isAfter ? 'translateY(-3px)' : 'translateY(2px)',
                transition: 'opacity 0.5s ease, transform 0.5s ease',
              }}
            >
              <path d="M74 64 Q68 54 74 44" fill="none" stroke="#9ADBD5" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M100 58 Q94 46 100 36" fill="none" stroke="#9ADBD5" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M126 64 Q120 54 126 44" fill="none" stroke="#9ADBD5" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Large Steel Catering Handi grounded on counter */}
            <g>
              {/* Lid & knob */}
              <rect x="91" y="72" width="18" height="10" rx="4" fill="#0B4A4A" />
              <path d="M48 96 C54 78 146 78 152 96 Z" fill="#9ADBD5" stroke="#0B4A4A" strokeWidth="2.2" />
              <rect x="42" y="96" width="116" height="9" rx="4.5" fill="#0B4A4A" />
              {/* Pot body sitting directly on y=198 */}
              <path
                d="M46 105 H154 L148 182 C146 193 132 198 100 198 C68 198 54 193 52 182 Z"
                fill="#FFFFFF"
                stroke="#0B4A4A"
                strokeWidth="2.5"
              />
              {/* Warm sand band accent */}
              <rect x="52" y="130" width="96" height="16" rx="4" fill="#FDF2E6" stroke="#B5743C" strokeWidth="1.4" />
              <text x="100" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7C4719">
                120 LUNCHES
              </text>
              {/* Handles */}
              <path d="M46 114 H32 C27 114 27 128 32 128 H47" fill="none" stroke="#0B4A4A" strokeWidth="2.6" />
              <path d="M154 114 H168 C173 114 173 128 168 128 H153" fill="none" stroke="#0B4A4A" strokeWidth="2.6" />
            </g>

            {/* Stacked Catering Plates beside the pot on counter */}
            <g>
              <ellipse cx="184" cy="194" rx="22" ry="4.5" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="1.8" />
              <ellipse cx="184" cy="186" rx="22" ry="4.5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.8" />
              <ellipse cx="184" cy="178" rx="22" ry="4.5" fill="#E6F2F1" stroke="#0F5C5C" strokeWidth="1.8" />
            </g>

            {/* Quote & Advance Sheet */}
            <g>
              <rect x="228" y="24" width="228" height="202" rx="16" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2.2" />
              <rect x="302" y="15" width="80" height="16" rx="6" fill="#9ADBD5" stroke="#0B4A4A" strokeWidth="1.8" />
              <rect x="228" y="28" width="228" height="36" fill="#0B4A4A" />
              <text x="342" y="51" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">
                Party Quote
              </text>

              <text x="246" y="90" fontSize="13" fontWeight="600" fill="#475569">Total (120)</text>
              <text x="438" y="90" textAnchor="end" fontSize="15" fontWeight="700" fill="#142222">₹36,000</text>

              <text x="246" y="118" fontSize="13" fontWeight="600" fill="#15803D">Advance</text>
              <text x="438" y="118" textAnchor="end" fontSize="15" fontWeight="700" fill="#15803D">₹10,000</text>

              <line x1="246" y1="134" x2="438" y2="134" stroke="#E2E8F0" strokeWidth="1.6" />
              <text x="246" y="162" fontSize="14" fontWeight="700" fill="#0B4A4A">Balance</text>
              <text x="438" y="162" textAnchor="end" fontSize="19" fontWeight="700" fill="#0B4A4A">₹26,000</text>

              {/* Advance received stamp */}
              <g
                style={{
                  opacity: isAfter ? 1 : 0,
                  transform: isAfter ? 'scale(1) rotate(-3deg)' : 'scale(1.15) rotate(-3deg)',
                  transformOrigin: '342px 195px',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}
              >
                <rect x="262" y="179" width="160" height="30" rx="8" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.2" />
                <text x="342" y="199" textAnchor="middle" fontSize="13" fontWeight="700" fill="#15803D">
                  Advance received
                </text>
              </g>
            </g>
          </svg>
        )}

        {!isPhone && feature === 3 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Open khata ledger book showing ₹2,400 due, a reminder bubble leaving it, and a Paid stamp"
          >
            {/* Open Khata Ledger Book */}
            <g>
              {/* Cover */}
              <rect x="30" y="54" width="268" height="162" rx="12" fill="#B5743C" />
              {/* Left page */}
              <rect x="40" y="64" width="120" height="142" rx="6" fill="#FFFFFF" />
              {/* Right page */}
              <rect x="166" y="64" width="122" height="142" rx="6" fill="#FFFFFF" />
              {/* Spine shadow */}
              <line x1="163" y1="64" x2="163" y2="206" stroke="#9A5B28" strokeWidth="3" />

              {/* Left page lines */}
              <text x="54" y="90" fontSize="12.5" fontWeight="700" fill="#0B4A4A">Khata</text>
              <line x1="54" y1="108" x2="142" y2="108" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
              <line x1="54" y1="126" x2="132" y2="126" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
              <line x1="54" y1="144" x2="142" y2="144" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />

              {/* Right page ₹2,400 due */}
              <text x="227" y="92" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#475569">
                Customer A
              </text>
              <text
                x="227"
                y="132"
                textAnchor="middle"
                fontSize="24"
                fontWeight="700"
                fill={stage2 ? '#64748B' : '#B91C1C'}
              >
                ₹2,400
              </text>
              <text x="227" y="152" textAnchor="middle" fontSize="12" fontWeight="600" fill="#64748B">
                {stage2 ? 'Cleared' : 'due'}
              </text>

              {/* Paid stamp */}
              <g
                style={{
                  opacity: stage2 ? 1 : 0,
                  transform: stage2 ? 'scale(1) rotate(-8deg)' : 'scale(1.2) rotate(-8deg)',
                  transformOrigin: '227px 176px',
                  transition: 'opacity 0.35s ease, transform 0.35s ease',
                }}
              >
                <rect x="184" y="162" width="86" height="28" rx="7" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.2" />
                <text x="227" y="181" textAnchor="middle" fontSize="14" fontWeight="700" fill="#15803D">
                  Paid
                </text>
              </g>
            </g>

            {/* Reminder bubble leaving the ledger */}
            <g
              style={{
                opacity: isAfter ? 1 : 0.25,
                transform: isAfter ? 'translate(0px, -6px)' : 'translate(-18px, 6px)',
                transition: 'opacity 0.45s ease, transform 0.45s ease',
              }}
            >
              <rect x="314" y="42" width="140" height="62" rx="14" fill="#EEF7F6" stroke="#0F5C5C" strokeWidth="2.2" />
              <path d="M326 104 L314 118 L342 104 Z" fill="#EEF7F6" stroke="#0F5C5C" strokeWidth="2" strokeLinejoin="round" />
              <text x="384" y="69" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B4A4A">
                Reminder sent
              </text>
              <text x="384" y="88" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">
                ₹2,400 due
              </text>
            </g>
          </svg>
        )}
      </div>

      <p className="rscene-caption">{caption}</p>
    </div>
  );
}
