import { useEffect, useState } from 'react';
import { useIsPhone } from '../../hooks/useIsPhone';
import './RestaurantScene.css';

const CAPTIONS = [
  'One login for all your branches',
  'See which branch is selling more',
  'Each branch keeps its own menu and stock',
  'Decide who sees what, and check who did what',
];

function RestaurantStorefront({ x, y, name, highlight = false }) {
  const stroke = highlight ? '#0B4A4A' : '#0F5C5C';
  return (
    <g>
      {/* Flat commercial top signboard with cloche emblem */}
      <rect x={x + 14} y={y - 6} width="52" height="12" rx="3" fill={highlight ? '#0B4A4A' : '#0F5C5C'} />
      {/* Mini cloche icon on signboard */}
      <path d={`M${x + 33} ${y + 3} C${x + 33} ${y - 3}, ${x + 47} ${y - 3}, ${x + 47} ${y + 3} Z`} fill="#9ADBD5" />
      <circle cx={x + 40} cy={y - 3} r="1.3" fill="#B5743C" />

      {/* Main wide commercial restaurant facade */}
      <rect
        x={x}
        y={y + 6}
        width="80"
        height="54"
        rx="2"
        fill={highlight ? '#EEF7F6' : '#FFFFFF'}
        stroke={stroke}
        strokeWidth={highlight ? '2.2' : '1.8'}
      />

      {/* Wide striped bistro awning with scalloped bottom */}
      <rect x={x - 3} y={y + 14} width="86" height="11" rx="2" fill="#0B4A4A" />
      {[4, 18, 32, 46, 60, 72].map((dx) => (
        <rect key={dx} x={x + dx} y={y + 14} width="7" height="11" fill="#9ADBD5" />
      ))}
      <line x1={x - 3} y1={y + 25} x2={x + 83} y2={y + 25} stroke={stroke} strokeWidth="1.5" />

      {/* Floor-to-ceiling glass window (left) with hanging pendant lights & bistro table */}
      <rect x={x + 6} y={y + 29} width="40" height="26" rx="2" fill="#FDF2E6" stroke="#B5743C" strokeWidth="1.3" />
      {/* Two warm pendant lamps inside window */}
      <line x1={x + 17} y1={y + 29} x2={x + 17} y2={y + 35} stroke="#B5743C" strokeWidth="1.2" />
      <path d={`M${x + 13} ${y + 36} H${x + 21} L${x + 19} ${y + 34} H${x + 15} Z`} fill="#B45309" />
      <line x1={x + 35} y1={y + 29} x2={x + 35} y2={y + 35} stroke="#B5743C" strokeWidth="1.2" />
      <path d={`M${x + 31} ${y + 36} H${x + 39} L${x + 37} ${y + 34} H${x + 33} Z`} fill="#B45309" />
      {/* Bistro table silhouette inside window */}
      <line x1={x + 18} y1={y + 47} x2={x + 34} y2={y + 47} stroke="#7C4719" strokeWidth="1.8" strokeLinecap="round" />
      <line x1={x + 26} y1={y + 47} x2={x + 26} y2={y + 55} stroke="#7C4719" strokeWidth="1.5" />

      {/* Double glass entrance doors (right) */}
      <rect x={x + 51} y={y + 29} width="22" height="31" rx="1.5" fill="#0B4A4A" />
      <line x1={x + 62} y1={y + 29} x2={x + 62} y2={y + 60} stroke="#9ADBD5" strokeWidth="1.2" />
      <circle cx={x + 59} cy={y + 46} r="1.3" fill="#9ADBD5" />
      <circle cx={x + 65} cy={y + 46} r="1.3" fill="#9ADBD5" />

      {name && (
        <text
          x={x + 40}
          y={y + 76}
          textAnchor="middle"
          fontSize="12"
          fontWeight={highlight ? '700' : '600'}
          fill={highlight ? '#0B4A4A' : '#475569'}
        >
          {name}
        </text>
      )}
    </g>
  );
}

export function MultiBranchScene({ feature = 0 }) {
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
            aria-label="Owner phone with key connected to Navrangpura, Satellite, and Prahladnagar"
          >
            <rect x="10" y="18" width="96" height="164" rx="16" fill="#0F3D3D" />
            <rect x="16" y="25" width="84" height="150" rx="11" fill="#FFFFFF" />
            <text x="58" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B4A4A">Owner</text>
            <g style={{ transform: isAfter ? 'rotate(-10deg) scale(1.06)' : 'rotate(0deg) scale(1)', transformOrigin: '58px 100px', transition: 'transform 0.45s ease' }}>
              <circle cx="58" cy="84" r="14" fill="#FDF2E6" stroke="#B5743C" strokeWidth="2.8" />
              <circle cx="58" cy="84" r="4.5" fill="#B5743C" />
              <line x1="58" y1="98" x2="58" y2="128" stroke="#B5743C" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="58" y1="116" x2="68" y2="116" stroke="#B5743C" strokeWidth="2.8" strokeLinecap="round" />
            </g>
            <rect x="24" y="140" width="68" height="22" rx="11" fill={isAfter ? '#DCFCE7' : '#F1F5F9'} />
            <text x="58" y="155" textAnchor="middle" fontSize="12" fontWeight="700" fill={isAfter ? '#15803D' : '#64748B'}>
              {isAfter ? '3 synced' : 'Login'}
            </text>

            {[38, 100, 162].map((yEnd, idx) => (
              <path key={idx} d={`M108 100 C130 100, 130 ${yEnd}, 152 ${yEnd}`} fill="none" stroke={isAfter ? '#0F5C5C' : '#CBD5E1'} strokeWidth="2.2" strokeDasharray="4 3" style={{ transition: 'stroke 0.45s ease' }} />
            ))}

            {[
              { name: 'Navrangpura', y: 14 },
              { name: 'Satellite', y: 76 },
              { name: 'Prahladnagar', y: 138 },
            ].map((s) => (
              <g key={s.name}>
                <rect x="156" y={s.y} width="156" height="48" rx="11" fill="#FFFFFF" stroke={isAfter ? '#0F5C5C' : '#CBD5E1'} strokeWidth="1.8" />
                <text x="170" y={s.y + 29} fontSize="14" fontWeight="700" fill="#142222">{s.name}</text>
                <circle cx="296" cy={s.y + 24} r="5.5" fill={isAfter ? '#15803D' : '#CBD5E1'} style={{ transition: 'fill 0.4s ease' }} />
              </g>
            ))}
          </svg>
        )}

        {isPhone && feature === 1 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Branch sales bars ₹18,450, ₹14,200, ₹11,800, total ₹44,450"
          >
            <rect x="80" y="6" width="160" height="26" rx="13" fill="#0B4A4A" />
            <text x="160" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Total ₹44,450</text>
            {[
              { name: 'Navrang', amt: '₹18,450', x: 14, h: 68, active: !isAfter },
              { name: 'Satellite', amt: '₹14,200', x: 116, h: 52, active: isAfter },
              { name: 'Prahlad', amt: '₹11,800', x: 218, h: 42, active: false },
            ].map((b) => (
              <g key={b.name}>
                <text x={b.x + 44} y={120 - b.h - 6} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#142222">{b.amt}</text>
                <rect x={b.x + 18} y={120 - b.h} width="52" height={b.h} rx="8" fill={b.active ? '#0B4A4A' : '#9ADBD5'} stroke="#0F5C5C" strokeWidth="1.6" style={{ transition: 'fill 0.45s ease' }} />
                <rect x={b.x + 14} y="130" width="60" height="36" rx="4" fill="#FFFFFF" stroke={b.active ? '#0B4A4A' : '#0F5C5C'} strokeWidth="1.8" />
                <rect x={b.x + 12} y="134" width="64" height="8" rx="2" fill="#0B4A4A" />
                <rect x={b.x + 20} y="146" width="24" height="16" rx="2" fill="#FDF2E6" stroke="#B5743C" />
                <rect x={b.x + 50} y="146" width="16" height="20" rx="1.5" fill="#0B4A4A" />
                <text x={b.x + 44} y="186" textAnchor="middle" fontSize="13" fontWeight={b.active ? '700' : '600'} fill="#142222">{b.name}</text>
              </g>
            ))}
          </svg>
        )}

        {isPhone && feature === 2 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Three branch counters with separate menus and stock jars, Satellite Low"
          >
            {[
              { name: 'Navrang', x: 8, fillH: 40, low: false, menu: 'Thali' },
              { name: 'Satellite', x: 112, fillH: 12, low: true, menu: 'Rolls' },
              { name: 'Prahlad', x: 216, fillH: 26, low: false, menu: 'Cafe' },
            ].map((b) => {
              const curH = isAfter ? b.fillH : 34;
              const isLow = b.low && isAfter;
              return (
                <g key={b.name}>
                  <rect x={b.x} y="12" width="96" height="176" rx="12" fill="#FFFFFF" stroke={isLow ? '#B91C1C' : '#CBD5E1'} strokeWidth="1.8" />
                  <text x={b.x + 48} y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B4A4A">{b.name}</text>
                  <rect x={b.x + 10} y="48" width="38" height="76" rx="6" fill="#F7F9F9" stroke="#0F5C5C" strokeWidth="1.5" />
                  <text x={b.x + 29} y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill="#142222">{b.menu}</text>
                  <rect x={b.x + 54} y="56" width="32" height="68" rx="8" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.6" />
                  <rect
                    x={b.x + 57}
                    y={122 - curH}
                    width="26"
                    height={curH}
                    rx="5"
                    fill={isLow ? '#EF4444' : '#9ADBD5'}
                    style={{ transition: 'y 0.55s ease, height 0.55s ease, fill 0.45s ease' }}
                  />
                  <rect x={b.x + 14} y="144" width="68" height="26" rx="13" fill={isLow ? '#FEE2E2' : '#DCFCE7'} />
                  <text x={b.x + 48} y="162" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={isLow ? '#B91C1C' : '#15803D'}>
                    {isLow ? 'Low' : 'OK'}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {isPhone && feature === 3 && (
          <svg
            viewBox="0 0 320 200"
            className="rscene-svg"
            role="img"
            aria-label="Owner screen with prices, Helper phone with lock, and Activity Log"
          >
            {/* Owner */}
            <rect x="8" y="14" width="146" height="122" rx="12" fill="#0F3D3D" />
            <rect x="14" y="20" width="134" height="110" rx="8" fill="#FFFFFF" />
            <rect x="14" y="20" width="134" height="24" fill="#0B4A4A" />
            <text x="24" y="37" fontSize="12.5" fontWeight="700" fill="#FFFFFF">Owner</text>
            <text x="22" y="66" fontSize="12.5" fontWeight="600" fill="#142222">Tikka</text>
            <text x="140" y="66" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#0B4A4A">₹560</text>
            <text x="22" y="88" fontSize="12.5" fontWeight="600" fill="#142222">Naan</text>
            <text x="140" y="88" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#0B4A4A">₹240</text>
            <text x="22" y="116" fontSize="13.5" fontWeight="700" fill="#142222">Total</text>
            <text x="140" y="116" textAnchor="end" fontSize="15" fontWeight="700" fill="#0B4A4A">₹840</text>

            {/* Helper */}
            <rect x="166" y="14" width="146" height="122" rx="12" fill="#0F3D3D" />
            <rect x="172" y="20" width="134" height="110" rx="8" fill="#FFFFFF" />
            <rect x="172" y="20" width="134" height="24" fill="#9ADBD5" />
            <text x="182" y="37" fontSize="12.5" fontWeight="700" fill="#0B4A4A">Helper</text>
            <text x="180" y="66" fontSize="12.5" fontWeight="600" fill="#142222">2× Tikka</text>
            <text x="180" y="88" fontSize="12.5" fontWeight="600" fill="#142222">4× Naan</text>
            <g style={{ opacity: isAfter ? 1 : 0.4, transform: isAfter ? 'scale(1)' : 'scale(0.9)', transformOrigin: '279px 72px', transition: 'opacity 0.4s ease, transform 0.4s ease' }}>
              <rect x="262" y="52" width="34" height="40" rx="7" fill="#FDF2E6" stroke="#B5743C" strokeWidth="1.6" />
              <path d="M273 69 V64 A6 6 0 0 1 285 64 V69" fill="none" stroke="#B5743C" strokeWidth="2.2" />
              <rect x="270" y="69" width="18" height="14" rx="3" fill="#B5743C" />
            </g>
            <rect x="182" y="102" width="114" height="22" rx="11" fill={isAfter ? '#FDF2E6' : '#F1F5F9'} />
            <text x="239" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill={isAfter ? '#9A5B28' : '#475569'}>
              {isAfter ? 'Prices locked' : 'Order view'}
            </text>

            {/* Log */}
            <rect x="8" y="148" width="304" height="38" rx="10" fill="#EEF7F6" stroke="#0F5C5C" strokeWidth="1.6" />
            <circle cx="26" cy="167" r="5" fill={isAfter ? '#15803D' : '#94A3B8'} style={{ transition: 'fill 0.4s ease' }} />
            <text x="166" y="172" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B4A4A">
              Day close checked, 10:15 PM
            </text>
          </svg>
        )}

        {!isPhone && feature === 0 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Owner phone with a key connected to three restaurant storefronts: Navrangpura, Satellite, and Prahladnagar"
          >
            {/* Owner's Phone on Left */}
            <g>
              <rect x="30" y="28" width="114" height="194" rx="20" fill="#0F3D3D" />
              <rect x="38" y="38" width="98" height="174" rx="13" fill="#FFFFFF" />
              <rect x="68" y="44" width="38" height="4" rx="2" fill="#CBD5E1" />
              <text x="87" y="68" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0B4A4A">
                Owner Login
              </text>

              {/* Key object */}
              <g
                style={{
                  transform: isAfter ? 'rotate(-10deg) scale(1.06)' : 'rotate(0deg) scale(1)',
                  transformOrigin: '87px 124px',
                  transition: 'transform 0.45s ease',
                }}
              >
                <circle cx="87" cy="106" r="18" fill="#FDF2E6" stroke="#B5743C" strokeWidth="3.2" />
                <circle cx="87" cy="106" r="6" fill="#B5743C" />
                <line x1="87" y1="124" x2="87" y2="160" stroke="#B5743C" strokeWidth="3.8" strokeLinecap="round" />
                <line x1="87" y1="144" x2="99" y2="144" stroke="#B5743C" strokeWidth="3.2" strokeLinecap="round" />
                <line x1="87" y1="155" x2="96" y2="155" stroke="#B5743C" strokeWidth="3.2" strokeLinecap="round" />
              </g>

              <rect x="49" y="176" width="76" height="24" rx="12" fill={isAfter ? '#DCFCE7' : '#F1F5F9'} />
              <text x="87" y="192" textAnchor="middle" fontSize="11" fontWeight="700" fill={isAfter ? '#15803D' : '#64748B'}>
                {isAfter ? '3 synced ✓' : 'Connecting…'}
              </text>
            </g>

            {/* Connecting lines from phone to 3 restaurants */}
            {[46, 124, 202].map((yEnd, idx) => (
              <path
                key={idx}
                d={`M148 125 C192 125, 192 ${yEnd}, 236 ${yEnd}`}
                fill="none"
                stroke={isAfter ? '#0F5C5C' : '#CBD5E1'}
                strokeWidth="2.5"
                strokeDasharray="5 4"
                style={{ transition: 'stroke 0.45s ease' }}
              />
            ))}

            {/* Three Restaurant / Cafe Branches on Right */}
            {[
              { name: 'Navrangpura', y: 14 },
              { name: 'Satellite', y: 92 },
              { name: 'Prahladnagar', y: 170 },
            ].map((shop) => (
              <g key={shop.name}>
                <rect
                  x="242"
                  y={shop.y}
                  width="210"
                  height="64"
                  rx="14"
                  fill="#FFFFFF"
                  stroke={isAfter ? '#0F5C5C' : '#CBD5E1'}
                  strokeWidth="2"
                />
                {/* Mini restaurant storefront */}
                <g transform={`translate(${254}, ${shop.y + 12}) scale(0.62)`}>
                  <rect x="14" y="-6" width="52" height="12" rx="3" fill="#0B4A4A" />
                  <path d="M33 3 C33 -3, 47 -3, 47 3 Z" fill="#9ADBD5" />
                  <rect x="0" y="6" width="80" height="54" rx="2" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2.2" />
                  <rect x="-3" y="14" width="86" height="11" rx="2" fill="#0B4A4A" />
                  <rect x="6" y="14" width="8" height="11" fill="#9ADBD5" />
                  <rect x="24" y="14" width="8" height="11" fill="#9ADBD5" />
                  <rect x="42" y="14" width="8" height="11" fill="#9ADBD5" />
                  <rect x="60" y="14" width="8" height="11" fill="#9ADBD5" />
                  <rect x="6" y="29" width="40" height="26" rx="2" fill="#FDF2E6" stroke="#B5743C" strokeWidth="1.6" />
                  <rect x="51" y="29" width="22" height="31" rx="1.5" fill="#0B4A4A" />
                </g>

                <text x="320" y={shop.y + 37} fontSize="14.5" fontWeight="700" fill="#142222">
                  {shop.name}
                </text>
                <circle
                  cx="432"
                  cy={shop.y + 32}
                  r="6"
                  fill={isAfter ? '#15803D' : '#CBD5E1'}
                  style={{ transition: 'fill 0.4s ease' }}
                />
              </g>
            ))}
          </svg>
        )}

        {!isPhone && feature === 1 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Three tall sales bars above restaurant storefronts: Navrangpura ₹18,450, Satellite ₹14,200, Prahladnagar ₹11,800, total ₹44,450"
          >
            {/* Total Pill */}
            <rect x="150" y="10" width="180" height="28" rx="14" fill="#0B4A4A" />
            <text x="240" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
              Total ₹44,450
            </text>

            {/* Ground line */}
            <line x1="26" y1="220" x2="454" y2="220" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />

            {[
              { name: 'Navrangpura', amt: '₹18,450', x: 58, barH: 82, active: !isAfter },
              { name: 'Satellite', amt: '₹14,200', x: 202, barH: 64, active: isAfter },
              { name: 'Prahladnagar', amt: '₹11,800', x: 346, barH: 52, active: false },
            ].map((b) => {
              const barBottom = 148;
              const barY = barBottom - b.barH;
              return (
                <g key={b.name}>
                  <text
                    x={b.x + 38}
                    y={barY - 8}
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="700"
                    fill={b.active ? '#0B4A4A' : '#142222'}
                  >
                    {b.amt}
                  </text>
                  <rect
                    x={b.x + 12}
                    y={barY}
                    width="52"
                    height={b.barH}
                    rx="8"
                    fill={b.active ? '#0B4A4A' : '#9ADBD5'}
                    stroke={b.active ? '#0B4A4A' : '#0F5C5C'}
                    strokeWidth="1.8"
                    style={{ transition: 'fill 0.45s ease' }}
                  />
                  {/* Real Restaurant Storefront */}
                  <RestaurantStorefront
                    x={b.x}
                    y={160}
                    name={b.name}
                    highlight={b.active}
                  />
                </g>
              );
            })}
          </svg>
        )}

        {!isPhone && feature === 2 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Three branch counters with distinct menu books and stock jars at different levels, Satellite showing Low"
          >
            {[
              {
                name: 'Navrangpura',
                x: 20,
                fillH: 52,
                low: false,
                menuTitle: 'Thali ₹180',
                menuBg: '#0B4A4A',
                qty: '2.4 kg',
              },
              {
                name: 'Satellite',
                x: 172,
                fillH: 14,
                low: true,
                menuTitle: 'Rolls ₹140',
                menuBg: '#B5743C',
                qty: '0.4 kg',
              },
              {
                name: 'Prahladnagar',
                x: 324,
                fillH: 34,
                low: false,
                menuTitle: 'Cafe ₹170',
                menuBg: '#0F5C5C',
                qty: '1.5 kg',
              },
            ].map((b) => {
              const jarTop = 86;
              const jarH = 68;
              const curFillH = isAfter ? b.fillH : 46;
              const fillY = jarTop + jarH - curFillH;
              const isLow = isAfter && b.low;
              return (
                <g key={b.name}>
                  {/* Branch card */}
                  <rect
                    x={b.x}
                    y="16"
                    width="136"
                    height="216"
                    rx="14"
                    fill="#FFFFFF"
                    stroke={isLow ? '#B91C1C' : '#CBD5E1'}
                    strokeWidth={isLow ? '2.2' : '1.6'}
                  />
                  {/* Striped awning header */}
                  <path
                    d={`M${b.x} 30 C${b.x} 22 ${b.x + 6} 16 ${b.x + 14} 16 H${b.x + 122} C${b.x + 130} 16 ${b.x + 136} 22 ${b.x + 136} 30 V48 H${b.x} Z`}
                    fill={isLow ? '#FEE2E2' : '#E6F2F1'}
                  />
                  <text
                    x={b.x + 68}
                    y="37"
                    textAnchor="middle"
                    fontSize="12.5"
                    fontWeight="700"
                    fill={isLow ? '#991B1B' : '#0B4A4A'}
                  >
                    {b.name}
                  </text>

                  {/* Open Menu Book on Counter */}
                  <g>
                    <rect x={b.x + 12} y="76" width="56" height="80" rx="7" fill="#F7F9F9" stroke="#0F5C5C" strokeWidth="1.8" />
                    <rect x={b.x + 12} y="76" width="56" height="20" rx="6" fill={b.menuBg} />
                    <text x={b.x + 40} y="90" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF">
                      MENU
                    </text>
                    {/* Distinct menu item per branch */}
                    <text x={b.x + 40} y="112" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#142222">
                      {b.menuTitle}
                    </text>
                    <circle cx={b.x + 22} cy="127" r="2.5" fill="#15803D" />
                    <line x1={b.x + 28} y1="127" x2={b.x + 58} y2="127" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx={b.x + 22} cy="140" r="2.5" fill="#15803D" />
                    <line x1={b.x + 28} y1="140" x2={b.x + 54} y2="140" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
                  </g>

                  {/* Glass Kitchen Stock Jar */}
                  <g>
                    <rect x={b.x + 82} y="76" width="34" height="9" rx="3" fill="#0B4A4A" />
                    <rect x={b.x + 77} y={jarTop} width="44" height={jarH} rx="10" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2" />
                    <rect
                      x={b.x + 80}
                      y={fillY}
                      width="38"
                      height={Math.max(4, curFillH - 2)}
                      rx="6"
                      fill={isLow ? '#EF4444' : '#9ADBD5'}
                      style={{ transition: 'y 0.55s ease, height 0.55s ease, fill 0.45s ease' }}
                    />
                    <text
                      x={b.x + 99}
                      y="108"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill={isLow ? '#B91C1C' : '#0B4A4A'}
                    >
                      {isAfter ? b.qty : '2.0 kg'}
                    </text>
                  </g>

                  {/* Counter shelf */}
                  <rect x={b.x + 10} y="158" width="116" height="7" rx="3.5" fill="#0B4A4A" />

                  {/* Status Pill */}
                  <rect
                    x={b.x + 32}
                    y="182"
                    width="72"
                    height="26"
                    rx="13"
                    fill={isLow ? '#FEE2E2' : '#DCFCE7'}
                    stroke={isLow ? '#B91C1C' : 'none'}
                    strokeWidth="1.5"
                  />
                  <text
                    x={b.x + 68}
                    y="199"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill={isLow ? '#B91C1C' : '#15803D'}
                  >
                    {isLow ? 'Low' : 'In stock'}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {!isPhone && feature === 3 && (
          <svg
            viewBox="0 0 480 250"
            className="rscene-svg"
            role="img"
            aria-label="Owner tablet showing order prices, helper smartphone with prices hidden behind a lock, and Activity Log: Day close checked, 10:15 PM"
          >
            {/* Owner's Wide Tablet / Screen on Left */}
            <g>
              <rect x="20" y="20" width="210" height="148" rx="14" fill="#0F3D3D" />
              <rect x="28" y="28" width="194" height="132" rx="9" fill="#FFFFFF" />
              <rect x="28" y="28" width="194" height="28" fill="#0B4A4A" />
              <text x="42" y="47" fontSize="12" fontWeight="700" fill="#FFFFFF">Owner Screen</text>

              <text x="40" y="80" fontSize="12" fontWeight="600" fill="#142222">2 × Paneer Tikka</text>
              <text x="210" y="80" textAnchor="end" fontSize="12" fontWeight="700" fill="#0B4A4A">₹560</text>
              <text x="40" y="104" fontSize="12" fontWeight="600" fill="#142222">4 × Butter Naan</text>
              <text x="210" y="104" textAnchor="end" fontSize="12" fontWeight="700" fill="#0B4A4A">₹240</text>
              <line x1="40" y1="118" x2="210" y2="118" stroke="#E2E8F0" strokeWidth="1.4" />
              <text x="40" y="144" fontSize="13.5" fontWeight="700" fill="#142222">Total</text>
              <text x="210" y="144" textAnchor="end" fontSize="17" fontWeight="700" fill="#0B4A4A">₹840</text>
            </g>

            {/* Helper's Phone on Right — widened so lock never touches text */}
            <g>
              <rect x="252" y="16" width="208" height="156" rx="18" fill="#0F3D3D" />
              <rect x="260" y="24" width="192" height="140" rx="12" fill="#FFFFFF" />
              <rect x="260" y="24" width="192" height="28" fill="#9ADBD5" />
              <text x="274" y="43" fontSize="12" fontWeight="700" fill="#0B4A4A">Helper Phone</text>

              <text x="272" y="76" fontSize="11.5" fontWeight="600" fill="#142222">2 × Paneer Tikka</text>
              <text x="272" y="98" fontSize="11.5" fontWeight="600" fill="#142222">4 × Butter Naan</text>

              {/* Lock badge cleanly separated in the right price column (x=398..440) */}
              <g
                style={{
                  opacity: isAfter ? 1 : 0.45,
                  transform: isAfter ? 'scale(1)' : 'scale(0.92)',
                  transformOrigin: '419px 85px',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}
              >
                <rect x="398" y="62" width="42" height="46" rx="9" fill="#FDF2E6" stroke="#B5743C" strokeWidth="1.8" />
                <path d="M412 82 V76 A7 7 0 0 1 426 76 V82" fill="none" stroke="#B5743C" strokeWidth="2.4" />
                <rect x="409" y="82" width="20" height="16" rx="3.5" fill="#B5743C" />
                <circle cx="419" cy="90" r="2.2" fill="#FFFFFF" />
              </g>

              <rect x="272" y="124" width="168" height="24" rx="12" fill={isAfter ? '#FDF2E6' : '#F1F5F9'} />
              <text x="356" y="140" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isAfter ? '#9A5B28' : '#475569'}>
                {isAfter ? 'Prices hidden' : 'Order view'}
              </text>
            </g>

            {/* Activity Log Strip at Bottom (crisp full opacity) */}
            <g>
              <rect x="20" y="188" width="440" height="42" rx="12" fill="#EEF7F6" stroke="#0F5C5C" strokeWidth="1.8" />
              <circle
                cx="44"
                cy="209"
                r="6.5"
                fill={isAfter ? '#15803D' : '#94A3B8'}
                style={{ transition: 'fill 0.4s ease' }}
              />
              <text x="62" y="214" fontSize="13.5" fontWeight="700" fill="#0B4A4A">
                Activity Log: Day close checked, 10:15 PM
              </text>
            </g>
          </svg>
        )}
      </div>

      <p className="rscene-caption">{caption}</p>
    </div>
  );
}
