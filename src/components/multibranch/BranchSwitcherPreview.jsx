import React, { useState } from 'react';
import { Building2, Users, Package, Receipt } from 'lucide-react';
import '../showcases/showcases.css';
import './BranchSwitcherPreview.css';

const branches = [
  { id: 'main', name: 'Main Branch', bills: 148, staff: 12, stock: 'Separate ledger', sales: '₹62,400' },
  { id: 'city', name: 'City Centre', bills: 96, staff: 8, stock: 'Separate ledger', sales: '₹38,150' },
  { id: 'west', name: 'Westside Outlet', bills: 112, staff: 9, stock: 'Separate ledger', sales: '₹41,200' },
  { id: 'north', name: 'North Branch', bills: 84, staff: 7, stock: 'Separate ledger', sales: '₹29,800' },
];

export function BranchSwitcherPreview() {
  const [selected, setSelected] = useState('all');

  const activeBranch = branches.find((b) => b.id === selected);
  const shownList = selected === 'all' ? branches : branches.filter((b) => b.id === selected);

  const summary =
    selected === 'all'
      ? { label: 'All Branches Combined', bills: 440, staff: 36, sales: '₹1,71,550' }
      : {
          label: activeBranch.name,
          bills: activeBranch.bills,
          staff: activeBranch.staff,
          sales: activeBranch.sales,
        };

  return (
    <div className="sc-shell" aria-label="Interactive multi-branch switcher preview">
      <div className="sc-topbar sc-topbar--dark">
        <span className="sc-topbar__label">
          <Building2 size={14} aria-hidden="true" />
          One Login · Branch Switcher (Sample)
        </span>
        <span className="sc-live-badge">Sample data</span>
      </div>

      <div className="mb-prev-body">
        <div className="mb-switcher" role="tablist" aria-label="Select branch view">
          <button
            type="button"
            role="tab"
            aria-selected={selected === 'all'}
            className={selected === 'all' ? 'is-active' : ''}
            onClick={() => setSelected('all')}
          >
            All Branches
          </button>
          {branches.map((b) => (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={selected === b.id}
              className={selected === b.id ? 'is-active' : ''}
              onClick={() => setSelected(b.id)}
            >
              {b.name}
            </button>
          ))}
        </div>

        <div className="mb-summary-head">
          <strong>{summary.label}</strong>
          <span>Illustrative sample figures</span>
        </div>

        <div className="mb-kpis">
          <div className="mb-kpi">
            <span><Receipt size={12} aria-hidden="true" /> Bills</span>
            <strong className="tabular-nums">{summary.bills}</strong>
          </div>
          <div className="mb-kpi">
            <span><Users size={12} aria-hidden="true" /> Staff</span>
            <strong className="tabular-nums">{summary.staff}</strong>
          </div>
          <div className="mb-kpi">
            <span><Package size={12} aria-hidden="true" /> Sales (Sample)</span>
            <strong className="tabular-nums">{summary.sales}</strong>
          </div>
        </div>

        <ul className="mb-branch-list">
          {shownList.map((b) => (
            <li key={b.id}>
              <div>
                <strong>{b.name}</strong>
                <span>{b.stock} · Own staff &amp; bills</span>
              </div>
              <span className="tabular-nums mb-amt">{b.sales}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="sc-footer-note">
        Illustrative sample preview · Not live synced backend data
      </div>
    </div>
  );
}
