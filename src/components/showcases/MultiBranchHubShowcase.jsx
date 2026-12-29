import React, { useState } from 'react';
import { Building2, Clock, CheckCircle2 } from 'lucide-react';
import './showcases.css';

const outlets = [
  { id: 'b1', name: 'Main Dining', city: 'Outlet A', orders: 148, sales: '₹62,400', status: 'Synced', x: 110, y: 52 },
  { id: 'b2', name: 'Station Road Café', city: 'Outlet B', orders: 96, sales: '₹38,150', status: 'Synced', x: 110, y: 124 },
  { id: 'b3', name: 'Food Court QSR', city: 'Outlet C', orders: 112, sales: '₹29,800', status: 'Queue (2)', x: 510, y: 52 },
  { id: 'b4', name: 'Tiffin Kitchen', city: 'Outlet D', orders: 84, sales: '₹22,600', status: 'Synced', x: 510, y: 124 },
];

export function MultiBranchHubShowcase() {
  const [selectedId, setSelectedId] = useState('b1');

  return (
    <div className="sc-shell" aria-label="Multi-branch hub connected to centralized dashboard">
      <div className="sc-topbar sc-topbar--dark">
        <span className="sc-topbar__label">
          <Building2 size={14} aria-hidden="true" />
          Centralized Owner Dashboard · 4 Connected Outlets
        </span>
        <span className="sc-live-badge">Sample data</span>
      </div>

      <div className="hub-body">
        {/* Compact mobile summary (SVG hub diagram shows at >= 560px) */}
        <div className="hub-mobile-summary">
          <span className="hub-mobile-summary__eyebrow">RESTRORAJ HUB</span>
          <strong className="tabular-nums">₹1,52,950</strong>
          <span className="hub-mobile-summary__meta">440 combined orders · 4 outlets</span>
        </div>

        {/* Clean SVG Hub-and-Spoke Architecture */}
        <div className="hub-diagram-wrap">
          <svg
            viewBox="0 0 620 176"
            className="hub-svg"
            role="img"
            aria-label="Four restaurant branches syncing to one central RestroRaj dashboard"
          >
            {/* Dashed animated sync lines */}
            <path className="hub-line" d="M 185 52 C 235 52, 235 88, 250 88" />
            <path className="hub-line" d="M 185 124 C 235 124, 235 88, 250 88" />
            <path className="hub-line hub-line--warn" d="M 435 52 C 385 52, 385 88, 370 88" />
            <path className="hub-line" d="M 435 124 C 385 124, 385 88, 370 88" />

            {/* Left Outlet Nodes */}
            {outlets.slice(0, 2).map((o) => {
              const active = o.id === selectedId;
              return (
                <g
                  key={o.id}
                  onClick={() => setSelectedId(o.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x="14"
                    y={o.y - 24}
                    width="171"
                    height="48"
                    rx="10"
                    fill={active ? '#E2F1EF' : '#FBFCFC'}
                    stroke={active ? '#0F5C5C' : '#CBD5D5'}
                    strokeWidth={active ? '1.8' : '1'}
                  />
                  <text x="28" y={o.y - 4} fontSize="12" fontWeight="600" fill="#101A1A" fontFamily="Geist, sans-serif">
                    {o.name}
                  </text>
                  <text x="28" y={o.y + 13} fontSize="10.5" fill="#4F5E5E" fontFamily="Geist, sans-serif">
                    {o.orders} orders · {o.sales}
                  </text>
                </g>
              );
            })}

            {/* Center Owner Hub */}
            <rect x="250" y="48" width="120" height="80" rx="12" fill="#0A4343" stroke="#0F5C5C" strokeWidth="1.5" />
            <text x="310" y="79" textAnchor="middle" fontSize="11" fontWeight="600" fill="#9ADBD5" fontFamily="Geist, sans-serif">
              RESTRORAJ HUB
            </text>
            <text x="310" y="99" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF" fontFamily="Geist, sans-serif">
              ₹1,52,950
            </text>
            <text x="310" y="114" textAnchor="middle" fontSize="9.5" fill="#B9D3D2" fontFamily="Geist, sans-serif">
              440 combined orders
            </text>

            {/* Right Outlet Nodes */}
            {outlets.slice(2).map((o) => {
              const active = o.id === selectedId;
              return (
                <g
                  key={o.id}
                  onClick={() => setSelectedId(o.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x="435"
                    y={o.y - 24}
                    width="171"
                    height="48"
                    rx="10"
                    fill={active ? '#E2F1EF' : '#FBFCFC'}
                    stroke={active ? '#0F5C5C' : '#CBD5D5'}
                    strokeWidth={active ? '1.8' : '1'}
                  />
                  <text x="449" y={o.y - 4} fontSize="12" fontWeight="600" fill="#101A1A" fontFamily="Geist, sans-serif">
                    {o.name}
                  </text>
                  <text x="449" y={o.y + 13} fontSize="10.5" fill="#4F5E5E" fontFamily="Geist, sans-serif">
                    {o.orders} orders · {o.sales}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Synchronized table */}
        <div className="hub-table-wrap">
          <table className="hub-table">
            <thead>
              <tr>
                <th>Branch</th>
                <th>Orders</th>
                <th>Sales</th>
                <th>Sync</th>
              </tr>
            </thead>
            <tbody>
              {outlets.map((o) => (
                <tr
                  key={o.id}
                  className={o.id === selectedId ? 'is-selected' : ''}
                  onClick={() => setSelectedId(o.id)}
                >
                  <td className="hub-table__name">{o.name}</td>
                  <td className="tabular-nums">{o.orders}</td>
                  <td className="tabular-nums">{o.sales}</td>
                  <td>
                    <span className={`sc-status-pill ${o.status === 'Synced' ? 'sc-status-pill--ok' : 'sc-status-pill--warn'}`}>
                      {o.status === 'Synced' ? (
                        <CheckCircle2 size={11} aria-hidden="true" />
                      ) : (
                        <Clock size={11} aria-hidden="true" />
                      )}
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="sc-footer-note">
        Illustrative multi-branch preview · Simulated sync status · Sample outlet data
      </div>
    </div>
  );
}
