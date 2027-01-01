import { useEffect, useState } from 'react';
import { useIsPhone } from '../../hooks/useIsPhone';
import './RestaurantScene.css';

const CAPTIONS = [
  'One look shows what every table needs',
  'The guest orders, a waiter checks, the kitchen cooks',
  'Join two tables for a big group, undo any time',
  'One bill, paid part by UPI and part in cash',
];

const TABLE_ITEMS = [
  { id: 'T1', cx: 95, cy: 64, label: 'Free', color: '#475569' },
  { id: 'T2', cx: 240, cy: 64, label: 'Dining', color: '#0F5C5C' },
  { id: 'T3', cx: 385, cy: 64, label: 'Food ready', color: '#15803D' },
  { id: 'T4', cx: 95, cy: 176, label: 'Bill printed', color: '#B45309' },
  { id: 'T5', cx: 240, cy: 176, label: 'Help called', color: '#B91C1C' },
  { id: 'T6', cx: 385, cy: 176, label: 'Reserved', color: '#1D4ED8' },
];

export function RestaurantScene({ feature = 0 }) {
  const isPhone = useIsPhone();
  const [phase, setPhase] = useState('before');
  const [qrStage, setQrStage] = useState('order'); // 'order' -> 'waiter' -> 'kot'
  const [loopTick, setLoopTick] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPhase('after');
      setQrStage('kot');
      return undefined;
    }

    setPhase('before');
    setQrStage('order');
    const t1 = window.setTimeout(() => {
      setPhase('after');
      setQrStage('waiter');
    }, 650);
    const t2 = window.setTimeout(() => {
      setQrStage('kot');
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
  const showWaiterOk = qrStage === 'waiter' || qrStage === 'kot';
  const showKotInfo = qrStage === 'kot';
  const caption = CAPTIONS[feature] || CAPTIONS[0];

  return (
    <div className="rscene-card">
      <div className="rscene-stage">
        {isPhone && feature === 0 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Live status of dining tables"
          >
            {[
              { id: 'T1', cx: 60, cy: 40, label: 'Free', color: '#475569' },
              { id: 'T2', cx: 160, cy: 40, label: 'Dining', color: '#0F5C5C' },
              { id: 'T3', cx: 260, cy: 40, label: 'Ready', color: '#15803D' },
              { id: 'T4', cx: 60, cy: 136, label: 'Bill', color: '#B45309' },
              { id: 'T5', cx: 160, cy: 136, label: 'Help', color: '#B91C1C' },
              { id: 'T6', cx: 260, cy: 136, label: 'Hold', color: '#1D4ED8' },
            ].map((t) => {
              const c = isAfter ? t.color : '#64748B';
              return (
                <g key={t.id}>
                  <rect x={t.cx - 11} y={t.cy - 31} width="22" height="7" rx="3.5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.2" />
                  <rect x={t.cx - 11} y={t.cy + 24} width="22" height="7" rx="3.5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.2" />
                  <rect x={t.cx - 31} y={t.cy - 11} width="7" height="22" rx="3.5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.2" />
                  <rect x={t.cx + 24} y={t.cy - 11} width="7" height="22" rx="3.5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.2" />
                  <circle cx={t.cx} cy={t.cy} r="22" fill="#FFFFFF" stroke={c} strokeWidth="2.8" />
                  <text x={t.cx} y={t.cy + 5} textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#142222">{t.id}</text>
                  <rect x={t.cx - 38} y={t.cy + 35} width="76" height="22" rx="11" fill={c} />
                  <text x={t.cx} y={t.cy + 50} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
                    {isAfter ? t.label : 'Free'}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {isPhone && feature === 1 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Guest places Table 4 QR order, waiter confirms, kitchen slip starts cooking"
          >
            {/* Phone */}
            <rect x="6" y="14" width="112" height="172" rx="14" fill="#0F3D3D" />
            <rect x="11" y="20" width="102" height="160" rx="10" fill="#FFFFFF" />
            <text x="62" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="#142222">Table 4</text>
            <rect x="17" y="48" width="90" height="36" rx="6" fill="#F7F9F9" stroke="#D5E1E0" />
            <text x="23" y="69" fontSize="12.5" fontWeight="600" fill="#142222">2× Tikka</text>
            <rect x="17" y="90" width="90" height="36" rx="6" fill="#F7F9F9" stroke="#D5E1E0" />
            <text x="23" y="111" fontSize="12.5" fontWeight="600" fill="#142222">4× Naan</text>
            <rect x="19" y="136" width="86" height="32" rx="8" fill="#0B4A4A" />
            <text x="62" y="157" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
              {isAfter ? 'Sent' : 'Order'}
            </text>

            {/* Waiter OK */}
            <g style={{ opacity: showWaiterOk ? 1 : 0.3, transition: 'opacity 0.4s ease' }}>
              <circle cx="154" cy="94" r="22" fill="#15803D" />
              <path d="M144 94 L151 101 L165 87" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
              <text x="154" y="134" textAnchor="middle" fontSize="13" fontWeight="700" fill="#142222">Waiter</text>
            </g>

            {/* KOT Slip */}
            <rect x="192" y="20" width="122" height="5" rx="2" fill="#0F3D3D" />
            <path d="M198 28 H308 V176 L300 170 L292 176 L284 170 L276 176 L268 170 L260 176 L252 170 L244 176 L236 170 L228 176 L220 170 L212 176 L204 170 L198 176 Z" fill="#FFFFFF" stroke="#D5E1E0" strokeWidth="1.2" />
            {!showKotInfo ? (
              <text x="253" y="106" textAnchor="middle" fontSize="13" fontWeight="600" fill="#94A3B8">Waiting…</text>
            ) : (
              <g>
                <rect x="198" y="28" width="110" height="28" fill="#B45309" />
                <text x="253" y="47" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">KOT · T4</text>
                <text x="206" y="78" fontSize="12.5" fontWeight="600" fill="#142222">2× Tikka</text>
                <text x="206" y="99" fontSize="12.5" fontWeight="600" fill="#142222">4× Naan</text>
                <rect x="213" y="122" width="80" height="26" rx="13" fill="#FDF2E6" />
                <text x="253" y="140" textAnchor="middle" fontSize="13" fontWeight="700" fill="#B45309">Cooking</text>
              </g>
            )}
          </svg>
        )}

        {isPhone && feature === 2 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Tables T4 and T5 merge into one group table with Undo"
          >
            <g style={{ opacity: isAfter ? 1 : 0.4, transition: 'opacity 0.4s ease' }}>
              <rect x="115" y="8" width="90" height="28" rx="14" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
              <text x="160" y="27" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#142222">↺ Undo</text>
            </g>

            {/* T4 */}
            <g style={{ transform: isAfter ? 'translateX(12px)' : 'translateX(0px)', transition: 'transform 0.5s ease' }}>
              <rect x="66" y="48" width="32" height="10" rx="5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="66" y="140" width="32" height="10" rx="5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="16" y="84" width="10" height="32" rx="5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="34" y="62" width="96" height="74" rx="12" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.5" />
              <text x="82" y="106" textAnchor="middle" fontSize="18" fontWeight="700" fill="#142222">T4</text>
            </g>

            {/* T5 */}
            <g style={{ transform: isAfter ? 'translateX(-12px)' : 'translateX(0px)', transition: 'transform 0.5s ease' }}>
              <rect x="222" y="48" width="32" height="10" rx="5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="222" y="140" width="32" height="10" rx="5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="294" y="84" width="10" height="32" rx="5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="190" y="62" width="96" height="74" rx="12" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.5" />
              <text x="238" y="106" textAnchor="middle" fontSize="18" fontWeight="700" fill="#142222">T5</text>
            </g>

            <line x1="160" y1="64" x2="160" y2="134" stroke="#0F5C5C" strokeWidth="2" strokeDasharray="4 4" style={{ opacity: isAfter ? 1 : 0 }} />
            <rect x="78" y="164" width="164" height="28" rx="14" fill="#0B4A4A" />
            <text x="160" y="183" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">
              {isAfter ? 'T4 + T5 · one bill' : 'Separate tables'}
            </text>
          </svg>
        )}

        {isPhone && feature === 3 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Table 4 bill of ₹840 split between ₹504 UPI and ₹336 Cash"
          >
            {/* UPI Phone */}
            <rect x="8" y="24" width="84" height="152" rx="14" fill="#0F3D3D" />
            <rect x="14" y="30" width="72" height="140" rx="10" fill="#FFFFFF" />
            <text x="50" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#142222">UPI</text>
            <rect x="30" y="60" width="14" height="14" fill="none" stroke="#142222" strokeWidth="2.4" />
            <rect x="56" y="60" width="14" height="14" fill="none" stroke="#142222" strokeWidth="2.4" />
            <rect x="30" y="86" width="14" height="14" fill="none" stroke="#142222" strokeWidth="2.4" />
            <rect x="52" y="82" width="14" height="14" fill="#142222" />
            <text x="50" y="148" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0F5C5C">
              {isAfter ? '₹504' : '—'}
            </text>

            {/* Center Bill */}
            <path d="M104 12 H216 V188 L208 182 L200 188 L192 182 L184 188 L176 182 L168 188 L160 182 L152 188 L144 182 L136 188 L128 182 L120 188 L112 182 L104 188 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="160" y="36" textAnchor="middle" fontSize="14" fontWeight="700" fill="#142222">BILL · T4</text>
            <text x="114" y="60" fontSize="12.5" fill="#475569">Tikka</text>
            <text x="206" y="60" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#142222">₹560</text>
            <text x="114" y="80" fontSize="12.5" fill="#475569">Naan</text>
            <text x="206" y="80" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#142222">₹240</text>
            <text x="114" y="100" fontSize="12.5" fill="#475569">GST</text>
            <text x="206" y="100" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#142222">₹40</text>
            <text x="160" y="140" textAnchor="middle" fontSize="24" fontWeight="700" fill="#0F5C5C">₹840</text>
            <rect x="118" y="152" width="84" height="22" rx="11" fill="#E6F2F1" />
            <text x="160" y="167" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0B4A4A">
              {isAfter ? 'Split' : 'Due'}
            </text>

            {/* Cash Notes */}
            <rect x="234" y="48" width="76" height="44" rx="7" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.5" />
            <rect x="228" y="58" width="76" height="44" rx="7" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.8" />
            <circle cx="266" cy="80" r="12" fill="none" stroke="#15803D" strokeWidth="1.8" />
            <text x="266" y="85" textAnchor="middle" fontSize="14" fontWeight="700" fill="#15803D">₹</text>
            <text x="268" y="128" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#475569">Cash</text>
            <text x="268" y="154" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0F5C5C">
              {isAfter ? '₹336' : '—'}
            </text>
          </svg>
        )}

        {!isPhone && feature === 0 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Live status of six dining tables: Free, Dining, Food ready, Bill printed, Help called, and Reserved"
          >
            {TABLE_ITEMS.map((t) => {
              const ringColor = isAfter ? t.color : '#64748B';
              const pillColor = isAfter ? t.color : '#64748B';
              const pillText = isAfter ? t.label : 'Free';
              return (
                <g key={t.id} className="rscene-table-group">
                  {/* 4 chairs */}
                  <rect x={t.cx - 14} y={t.cy - 40} width="28" height="9" rx="4.5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.2" />
                  <rect x={t.cx - 14} y={t.cy + 31} width="28" height="9" rx="4.5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.2" />
                  <rect x={t.cx - 40} y={t.cy - 14} width="9" height="28" rx="4.5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.2" />
                  <rect x={t.cx + 31} y={t.cy - 14} width="9" height="28" rx="4.5" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.2" />
                  {/* Table circle */}
                  <circle
                    cx={t.cx}
                    cy={t.cy}
                    r="28"
                    fill="#FFFFFF"
                    stroke={ringColor}
                    strokeWidth="3"
                    style={{ transition: 'stroke 0.45s ease' }}
                  />
                  <text
                    x={t.cx}
                    y={t.cy + 6}
                    textAnchor="middle"
                    fontSize="17"
                    fontWeight="700"
                    fill="#142222"
                  >
                    {t.id}
                  </text>
                  {/* Status pill */}
                  <rect
                    x={t.cx - 44}
                    y={t.cy + 45}
                    width="88"
                    height="22"
                    rx="11"
                    fill={pillColor}
                    style={{ transition: 'fill 0.45s ease' }}
                  />
                  <text
                    x={t.cx}
                    y={t.cy + 60}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="600"
                    fill="#FFFFFF"
                  >
                    {pillText}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {!isPhone && feature === 1 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Guest places Table 4 QR order, waiter confirms, kitchen slip starts cooking"
          >
            {/* Phone */}
            <rect x="26" y="16" width="136" height="218" rx="20" fill="#0F3D3D" />
            <rect x="34" y="24" width="120" height="202" rx="14" fill="#FFFFFF" />
            <text x="94" y="47" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#142222">
              Table 4 menu
            </text>

            {/* Menu Item 1 */}
            <rect x="44" y="60" width="100" height="44" rx="8" fill="#F7F9F9" stroke="#D5E1E0" strokeWidth="1" />
            <text x="52" y="77" fontSize="11.5" fontWeight="600" fill="#142222">Paneer Tikka</text>
            <rect x="52" y="84" width="11" height="11" rx="2" fill="none" stroke="#15803D" strokeWidth="1.3" />
            <circle cx="57.5" cy="89.5" r="2.8" fill="#15803D" />
            <rect x="114" y="82" width="24" height="16" rx="5" fill="#0F5C5C" />
            <text x="126" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">2</text>

            {/* Menu Item 2 */}
            <rect x="44" y="112" width="100" height="44" rx="8" fill="#F7F9F9" stroke="#D5E1E0" strokeWidth="1" />
            <text x="52" y="129" fontSize="11.5" fontWeight="600" fill="#142222">Butter Naan</text>
            <rect x="52" y="136" width="11" height="11" rx="2" fill="none" stroke="#15803D" strokeWidth="1.3" />
            <circle cx="57.5" cy="141.5" r="2.8" fill="#15803D" />
            <rect x="114" y="134" width="24" height="16" rx="5" fill="#0F5C5C" />
            <text x="126" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">4</text>

            {/* Place order button */}
            <rect
              x="46"
              y="174"
              width="96"
              height="34"
              rx="10"
              fill={isAfter ? '#0B4A4A' : '#0F5C5C'}
            />
            <text x="94" y="195" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">
              {isAfter ? 'Order sent' : 'Place order'}
            </text>

            {/* Connector 1 */}
            <line
              x1="170"
              y1="125"
              x2="202"
              y2="125"
              stroke={showWaiterOk ? '#0F5C5C' : '#94A3B8'}
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            <path
              d="M196 119 L204 125 L196 131"
              fill="none"
              stroke={showWaiterOk ? '#0F5C5C' : '#94A3B8'}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Waiter OK Circle */}
            <g
              style={{
                opacity: showWaiterOk ? 1 : 0.3,
                transform: showWaiterOk ? 'scale(1)' : 'scale(0.88)',
                transformOrigin: '240px 125px',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
              }}
            >
              <circle cx="240" cy="120" r="28" fill="#15803D" />
              <path
                d="M227 120 L236 129 L254 111"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x="240" y="166" textAnchor="middle" fontSize="13" fontWeight="700" fill="#142222">
                Waiter OK
              </text>
            </g>

            {/* Connector 2 */}
            <line
              x1="276"
              y1="125"
              x2="308"
              y2="125"
              stroke={showKotInfo ? '#0F5C5C' : '#94A3B8'}
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            <path
              d="M302 119 L310 125 L302 131"
              fill="none"
              stroke={showKotInfo ? '#0F5C5C' : '#94A3B8'}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Kitchen KOT Slip — info shows only after Waiter OK */}
            <g>
              {/* Rail + blank paper slip */}
              <rect x="312" y="34" width="144" height="5" rx="2.5" fill="#0F3D3D" />
              <path
                d="M320 44 H448 V206 L440 200 L432 206 L424 200 L416 206 L408 200 L400 206 L392 200 L384 206 L376 200 L368 206 L360 200 L352 206 L344 200 L336 206 L328 200 L320 206 Z"
                fill="#FFFFFF"
                stroke="#D5E1E0"
                strokeWidth="1.2"
              />
              <rect x="376" y="25" width="16" height="20" rx="4" fill="#9ADBD5" stroke="#0F5C5C" strokeWidth="1.5" />

              {!showKotInfo ? (
                <text x="384" y="128" textAnchor="middle" fontSize="12" fontWeight="600" fill="#94A3B8">
                  Waiting for waiter…
                </text>
              ) : (
                <g style={{ animation: 'gdMergePop 0.35s ease' }}>
                  <rect x="320" y="44" width="128" height="32" fill="#B45309" />
                  <text x="384" y="65" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
                    KITCHEN · T4
                  </text>
                  <text x="332" y="99" fontSize="12.5" fontWeight="600" fill="#142222">
                    2 × Paneer Tikka
                  </text>
                  <text x="332" y="121" fontSize="12.5" fontWeight="600" fill="#142222">
                    4 × Butter Naan
                  </text>
                  <line x1="332" y1="138" x2="436" y2="138" stroke="#E2E8F0" strokeDasharray="4 4" strokeWidth="1.2" />
                  <rect x="344" y="156" width="80" height="26" rx="13" fill="#FDF2E6" />
                  <text x="384" y="173" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309">
                    Cooking
                  </text>
                </g>
              )}
            </g>
          </svg>
        )}

        {!isPhone && feature === 2 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Tables T4 and T5 merge into one group table with an Undo option"
          >
            {/* Undo pill */}
            <g
              style={{
                opacity: isAfter ? 1 : 0.4,
                transition: 'opacity 0.45s ease',
              }}
            >
              <rect x="195" y="14" width="90" height="30" rx="15" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
              <path
                d="M222 33 A6 6 0 1 0 218 24 M218 24 L214 27 M218 24 L222 27"
                fill="none"
                stroke="#0F5C5C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x="249" y="34" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#142222">
                Undo
              </text>
            </g>

            {/* Left Table T4 */}
            <g
              style={{
                transform: isAfter ? 'translateX(14px)' : 'translateX(0px)',
                transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <rect x="148" y="64" width="38" height="12" rx="6" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="148" y="176" width="38" height="12" rx="6" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="92" y="107" width="12" height="38" rx="6" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="114" y="82" width="106" height="88" rx="14" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.5" />
              <circle cx="136" cy="102" r="8" fill="#E6F2F1" stroke="#CBD5E1" />
              <circle cx="198" cy="102" r="8" fill="#E6F2F1" stroke="#CBD5E1" />
              <circle cx="136" cy="150" r="8" fill="#E6F2F1" stroke="#CBD5E1" />
              <circle cx="198" cy="150" r="8" fill="#E6F2F1" stroke="#CBD5E1" />
              <text x="167" y="132" textAnchor="middle" fontSize="20" fontWeight="700" fill="#142222">
                T4
              </text>
            </g>

            {/* Right Table T5 */}
            <g
              style={{
                transform: isAfter ? 'translateX(-14px)' : 'translateX(0px)',
                transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <rect x="294" y="64" width="38" height="12" rx="6" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="294" y="176" width="38" height="12" rx="6" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="376" y="107" width="12" height="38" rx="6" fill="#A7DAD5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="260" y="82" width="106" height="88" rx="14" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.5" />
              <circle cx="282" cy="102" r="8" fill="#E6F2F1" stroke="#CBD5E1" />
              <circle cx="344" cy="102" r="8" fill="#E6F2F1" stroke="#CBD5E1" />
              <circle cx="282" cy="150" r="8" fill="#E6F2F1" stroke="#CBD5E1" />
              <circle cx="344" cy="150" r="8" fill="#E6F2F1" stroke="#CBD5E1" />
              <text x="313" y="132" textAnchor="middle" fontSize="20" fontWeight="700" fill="#142222">
                T5
              </text>
            </g>

            {/* Center dashed seam when merged */}
            <line
              x1="240"
              y1="84"
              x2="240"
              y2="168"
              stroke="#0F5C5C"
              strokeWidth="2"
              strokeDasharray="4 4"
              style={{ opacity: isAfter ? 1 : 0, transition: 'opacity 0.4s ease' }}
            />

            {/* Bottom merged pill */}
            <g
              style={{
                opacity: isAfter ? 1 : 0.35,
                transition: 'opacity 0.45s ease',
              }}
            >
              <rect x="165" y="206" width="150" height="28" rx="14" fill="#0B4A4A" />
              <text x="240" y="224" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
                {isAfter ? 'T4 + T5 · one bill' : 'Separate tables'}
              </text>
            </g>
          </svg>
        )}

        {!isPhone && feature === 3 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Table 4 bill of ₹840 split between ₹504 UPI and ₹336 Cash"
          >
            {/* Left UPI Phone */}
            <g
              style={{
                opacity: isAfter ? 1 : 0.45,
                transform: isAfter ? 'translateX(0px)' : 'translateX(8px)',
                transition: 'opacity 0.5s ease, transform 0.5s ease',
              }}
            >
              <rect x="26" y="34" width="108" height="182" rx="18" fill="#0F3D3D" />
              <rect x="33" y="42" width="94" height="166" rx="12" fill="#FFFFFF" />
              <text x="80" y="65" textAnchor="middle" fontSize="13" fontWeight="700" fill="#142222">
                UPI
              </text>
              {/* Decorative non-scannable QR grid */}
              <rect x="52" y="76" width="18" height="18" fill="none" stroke="#142222" strokeWidth="3" />
              <rect x="58" y="82" width="6" height="6" fill="#142222" />
              <rect x="90" y="76" width="18" height="18" fill="none" stroke="#142222" strokeWidth="3" />
              <rect x="96" y="82" width="6" height="6" fill="#142222" />
              <rect x="52" y="114" width="18" height="18" fill="none" stroke="#142222" strokeWidth="3" />
              <rect x="58" y="120" width="6" height="6" fill="#142222" />
              <rect x="76" y="82" width="7" height="7" fill="#142222" />
              <rect x="78" y="98" width="10" height="10" fill="#142222" />
              <rect x="94" y="110" width="10" height="10" fill="#142222" />
              <rect x="76" y="124" width="8" height="8" fill="#142222" />
              <text x="80" y="182" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0F5C5C">
                {isAfter ? '₹504' : '—'}
              </text>
            </g>

            {/* Arrow left */}
            <g style={{ opacity: isAfter ? 1 : 0.35, transition: 'opacity 0.45s ease' }}>
              <line x1="170" y1="125" x2="142" y2="125" stroke="#0F5C5C" strokeWidth="2.5" strokeDasharray="4 4" />
              <path d="M148 119 L140 125 L148 131" fill="none" stroke="#0F5C5C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Center Bill */}
            <path
              d="M174 16 H306 V230 L298 223 L290 230 L282 223 L274 230 L266 223 L258 230 L250 223 L242 230 L234 223 L226 230 L218 223 L210 230 L202 223 L194 230 L186 223 L174 230 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.4"
            />
            <text x="240" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="#142222">
              BILL · T4
            </text>
            <text x="188" y="69" fontSize="12" fill="#475569">Paneer Tikka</text>
            <text x="292" y="69" textAnchor="end" fontSize="12" fontWeight="600" fill="#142222">₹560</text>
            <text x="188" y="90" fontSize="12" fill="#475569">Butter Naan</text>
            <text x="292" y="90" textAnchor="end" fontSize="12" fontWeight="600" fill="#142222">₹240</text>
            <text x="188" y="111" fontSize="12" fill="#475569">GST</text>
            <text x="292" y="111" textAnchor="end" fontSize="12" fontWeight="600" fill="#142222">₹40</text>
            <line x1="188" y1="125" x2="292" y2="125" stroke="#E2E8F0" strokeWidth="1.2" />
            <text x="240" y="162" textAnchor="middle" fontSize="29" fontWeight="700" fill="#0F5C5C">
              ₹840
            </text>
            <rect x="195" y="178" width="90" height="24" rx="12" fill="#E6F2F1" />
            <text x="240" y="194" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0B4A4A">
              {isAfter ? 'Split in two' : 'Ready to pay'}
            </text>

            {/* Arrow right */}
            <g style={{ opacity: isAfter ? 1 : 0.35, transition: 'opacity 0.45s ease' }}>
              <line x1="310" y1="125" x2="338" y2="125" stroke="#0F5C5C" strokeWidth="2.5" strokeDasharray="4 4" />
              <path d="M332 119 L340 125 L332 131" fill="none" stroke="#0F5C5C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Right Cash Notes */}
            <g
              style={{
                opacity: isAfter ? 1 : 0.45,
                transform: isAfter ? 'translateX(0px)' : 'translateX(-8px)',
                transition: 'opacity 0.5s ease, transform 0.5s ease',
              }}
            >
              <rect x="364" y="64" width="94" height="54" rx="8" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.5" />
              <rect x="354" y="74" width="94" height="54" rx="8" fill="#E6F4EA" stroke="#15803D" strokeWidth="1.5" />
              <rect x="344" y="84" width="94" height="54" rx="8" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.8" />
              <circle cx="391" cy="111" r="14" fill="none" stroke="#15803D" strokeWidth="1.8" />
              <text x="391" y="116" textAnchor="middle" fontSize="15" fontWeight="700" fill="#15803D">
                ₹
              </text>
              <text x="398" y="164" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#475569">
                Cash
              </text>
              <text x="398" y="190" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0F5C5C">
                {isAfter ? '₹336' : '—'}
              </text>
            </g>
          </svg>
        )}
      </div>

      <p className="rscene-caption">{caption}</p>
    </div>
  );
}
