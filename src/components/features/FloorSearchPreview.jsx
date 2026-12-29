import React, { useMemo, useState } from 'react';
import { Search, GitMerge, Undo2, Plus } from 'lucide-react';
import '../showcases/showcases.css';
import './featurePreviews.css';

const floorTables = [
  { id: 'T1', label: 'Free', state: 'free' },
  { id: 'T2', label: 'Running', state: 'running' },
  { id: 'T3', label: 'Food ready', state: 'ready' },
  { id: 'T4', label: 'Bill printed', state: 'printed' },
  { id: 'T5', label: 'Help called', state: 'help' },
  { id: 'T6', label: 'Reserved', state: 'reserved' },
];

const menuCatalog = [
  { name: 'Paneer Butter Masala', initials: 'pbm', price: '₹280', type: 'Dine-in' },
  { name: 'Dal Tadka', initials: 'dt', price: '₹190', type: 'Takeaway' },
  { name: 'Butter Naan', initials: 'bn', price: '₹60', type: 'Dine-in' },
  { name: 'Masala Chaas', initials: 'mc', price: '₹50', type: 'QSR Token' },
];

export function FloorSearchPreview() {
  const [query, setQuery] = useState('pbm');
  const [merged, setMerged] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return menuCatalog;
    return menuCatalog.filter(
      (item) => item.name.toLowerCase().includes(q) || item.initials.includes(q)
    );
  }, [query]);

  return (
    <div className="sc-shell" aria-label="Interactive table states and initials search preview">
      <div className="sc-topbar sc-topbar--light">
        <span className="sc-topbar__label sc-topbar__label--dark">
          Floor States &amp; Initials Search (Sample)
        </span>
        <button
          type="button"
          className="sc-ctrl-btn sc-ctrl-btn--text"
          onClick={() => setMerged((m) => !m)}
        >
          {merged ? <Undo2 size={11} aria-hidden="true" /> : <GitMerge size={11} aria-hidden="true" />}
          {merged ? 'Undo Merge' : 'Preview Merge T1+T2'}
        </button>
      </div>

      <div className="fp-body">
        <div className="fp-floor">
          {floorTables.map((t) => {
            if (merged && t.id === 'T2') return null;
            const isMerged = merged && t.id === 'T1';
            return (
              <div
                key={t.id}
                className={`fp-table fp-table--${isMerged ? 'running' : t.state} ${isMerged ? 'is-merged' : ''}`}
              >
                <strong>{isMerged ? 'T1 + T2' : t.id}</strong>
                <span>{isMerged ? 'Merged · Running' : t.label}</span>
              </div>
            );
          })}
        </div>

        <div className="fp-search-box">
          <div className="fp-search-input">
            <Search size={14} aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Try "pbm", "dt", or "bn"...'
              aria-label="Search sample menu by initials"
            />
          </div>
          <ul className="fp-results">
            {results.length === 0 ? (
              <li className="fp-empty">No matching sample dishes</li>
            ) : (
              results.map((item) => (
                <li key={item.name}>
                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      Initials: <code>{item.initials}</code> · {item.type}
                    </span>
                  </div>
                  <div className="fp-result-right">
                    <span className="tabular-nums">{item.price}</span>
                    <span className="fp-add-chip">
                      <Plus size={11} aria-hidden="true" /> Add
                    </span>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      <div className="sc-footer-note">
        Illustrative preview · All 6 table states shown · Sample menu data
      </div>
    </div>
  );
}
