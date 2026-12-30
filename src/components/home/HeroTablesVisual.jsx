import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Check,
  Clock,
  FileSpreadsheet,
  FileText,
  LayoutDashboard,
  LayoutGrid,
  Package,
  Smartphone,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './HeroTablesVisual.css';

const SIDEBAR_TABS = [
  { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { id: 'tables', label: 'Tables', Icon: LayoutGrid },
  { id: 'kitchen', label: 'Kitchen', Icon: UtensilsCrossed },
  { id: 'stock', label: 'Stock', Icon: Package },
  { id: 'reports', label: 'Reports', Icon: BarChart3 },
  { id: 'staff', label: 'Staff', Icon: Users },
  { id: 'khata', label: 'Khata', Icon: BookOpen },
];

const HELPERS = ['Helper 1', 'Helper 2', 'Helper 3'];

const INITIAL_TABLES = [
  { id: 'T1', state: 'free', label: 'Free', helper: 'Open', items: 'No active order' },
  { id: 'T2', state: 'running', label: 'Running', helper: 'Helper 2', items: '1 × Dal Makhani, 2 × Roti' },
  { id: 'T3', state: 'ready', label: 'Food ready', helper: 'Helper 1', items: '2 × Masala Dosa' },
  { id: 'T4', isTarget: true, items: '2 × Paneer Tikka, 4 × Butter Naan' },
  { id: 'T5', state: 'bill', label: 'Bill printed', helper: 'Helper 2', items: '1 × Veg Biryani, 1 × Raita' },
  { id: 'T6', state: 'help', label: 'Help called', helper: 'Helper 3', items: '1 × Cold Coffee' },
  { id: 'T7', state: 'reserved', label: 'Reserved', helper: '8:30 PM', items: '4 guests booked' },
  { id: 'T8', state: 'running', label: 'Running', helper: 'Helper 3', items: '2 × Chole Bhature' },
  { id: 'T9', state: 'free', label: 'Free', helper: 'Open', items: 'No active order' },
  { id: 'T10', state: 'ready', label: 'Food ready', helper: 'Helper 2', items: '1 × Paneer Butter Masala' },
  { id: 'T11', state: 'bill', label: 'Bill printed', helper: 'Helper 1', items: '3 × Masala Chai, 2 × Samosa' },
  { id: 'T12', state: 'free', label: 'Free', helper: 'Open', items: 'No active order' },
];

const SEVEN_DAY_SALES = [
  { day: 'Mon', value: 8400 },
  { day: 'Tue', value: 9600 },
  { day: 'Wed', value: 9100 },
  { day: 'Thu', value: 10800 },
  { day: 'Fri', value: 11250 },
  { day: 'Sat', value: 11900 },
  { day: 'Sun', value: 12400 },
];

const KITCHEN_ORDERS = [
  { id: 'T4', items: '2 × Paneer Tikka, 4 × Butter Naan', wait: '3 min', tone: 'green' },
  { id: 'T2', items: '1 × Dal Makhani, 2 × Roti', wait: '11 min', tone: 'orange' },
  { id: 'T8', items: '2 × Chole Bhature', wait: '18 min', tone: 'red' },
];

const STILL_TO_COOK = [
  { item: 'Butter Naan', qty: '4' },
  { item: 'Paneer Tikka', qty: '2' },
  { item: 'Chole Bhature', qty: '2' },
  { item: 'Dal Makhani', qty: '1' },
];

const STOCK_ITEMS = [
  { name: 'Paneer', qty: '1.8 kg', status: 'In stock', low: false },
  { name: 'Butter', qty: '0.4 kg', status: 'Low stock', low: true },
  { name: 'Atta', qty: '8.5 kg', status: 'In stock', low: false },
  { name: 'Basmati Rice', qty: '12.0 kg', status: 'In stock', low: false },
];

const REPORT_LIST = [
  { name: 'Sales', note: "Today ₹12,400 · Last week ₹11,250" },
  { name: 'Best sellers', note: 'Paneer Tikka, Butter Naan, Dal Makhani' },
  { name: 'Staff', note: '3 helpers present on shift' },
  { name: 'Cancellations', note: '0 cancelled orders today' },
  { name: 'Expenses', note: 'Daily kitchen & counter spend' },
  { name: 'Stock', note: '1 low-stock alert (Butter 0.4 kg)' },
];

const STAFF_LIST = [
  { name: 'Helper 1', role: 'Dining · Table 4', attendance: 'Present', shift: '10:00 AM – 7:00 PM' },
  { name: 'Helper 2', role: 'Dining · Table 2, 5', attendance: 'Present', shift: '11:00 AM – 8:00 PM' },
  { name: 'Helper 3', role: 'Dining · Table 6, 8', attendance: 'Present', shift: '1:00 PM – 10:00 PM' },
];

const KHATA_CUSTOMERS = [
  { name: 'Customer A', due: '₹1,200', days: '12 days' },
  { name: 'Customer B', due: '₹850', days: '5 days' },
  { name: 'Customer C', due: '₹2,400', days: '34 days' },
];

function SalesTrendChart() {
  const width = 560;
  const height = 148;
  const padX = 24;
  const padTop = 16;
  const padBottom = 26;
  const minVal = 7000;
  const maxVal = 13200;

  const points = SEVEN_DAY_SALES.map((d, i) => {
    const x = padX + (i * (width - padX * 2)) / (SEVEN_DAY_SALES.length - 1);
    const y =
      padTop +
      ((maxVal - d.value) / (maxVal - minVal)) * (height - padTop - padBottom);
    return { ...d, x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L${points[points.length - 1].x.toFixed(1)},${(
    height - padBottom
  ).toFixed(1)} L${points[0].x.toFixed(1)},${(height - padBottom).toFixed(1)} Z`;

  return (
    <svg
      className="htv-chart-svg"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="7-day sales chart from Monday ₹8,400 to Sunday ₹12,400"
    >
      {[0, 0.5, 1].map((ratio, idx) => {
        const y = padTop + ratio * (height - padTop - padBottom);
        return (
          <line
            key={idx}
            x1={padX}
            y1={y}
            x2={width - padX}
            y2={y}
            stroke="#E1E7E7"
            strokeWidth="1"
          />
        );
      })}
      <path d={areaPath} fill="#D5E6E5" fillOpacity="0.65" />
      <path d={linePath} fill="none" stroke="#0F5C5C" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <g key={p.day}>
          <circle
            cx={p.x}
            cy={p.y}
            r={i === points.length - 1 ? 4.5 : 3}
            fill={i === points.length - 1 ? '#0B4A4A' : '#0F5C5C'}
          />
          <text
            x={p.x}
            y={height - 6}
            textAnchor="middle"
            fontSize="11"
            fontWeight={i === points.length - 1 ? '700' : '500'}
            fill={i === points.length - 1 ? '#0B4A4A' : '#4F5E5E'}
          >
            {p.day}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function HeroTablesVisual() {
  const wrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState(true);

  const [activeTab, setActiveTab] = useState('tables');
  const [selectedTableId, setSelectedTableId] = useState('T4');
  const [assignedHelper, setAssignedHelper] = useState('Helper 1');

  const [phase, setPhase] = useState(() => (reducedMotion ? 'accepted' : 'incoming'));
  const [userStoppedLoop, setUserStoppedLoop] = useState(false);
  const [kitchenReady, setKitchenReady] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setPhase('accepted');
      return undefined;
    }
    if (!inView || userStoppedLoop) return undefined;

    const delay =
      phase === 'incoming' ? 750 : phase === 'waiting' ? 4000 : 2400;

    const timer = window.setTimeout(() => {
      setPhase((prev) => {
        if (prev === 'incoming') return 'waiting';
        if (prev === 'waiting') return 'accepted';
        setKitchenReady(false);
        return 'incoming';
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phase, inView, userStoppedLoop, reducedMotion]);

  const handleAssignHelper = (helperName) => {
    setAssignedHelper(helperName);
    setSelectedTableId('T4');
    setUserStoppedLoop(true);
    setKitchenReady(false);
    setPhase('waiting');
  };

  const handleAcceptOrder = () => {
    setPhase('accepted');
    setKitchenReady(false);
    setUserStoppedLoop(true);
  };

  const handleMarkKitchenReady = () => {
    setKitchenReady((prev) => !prev);
    setUserStoppedLoop(true);
  };

  const t4State =
    kitchenReady
      ? 'ready'
      : phase === 'accepted'
        ? 'accepted'
        : phase === 'waiting'
          ? 'waiting'
          : 'incoming';
  const t4Label =
    kitchenReady
      ? 'Food ready'
      : phase === 'accepted'
        ? `${assignedHelper} accepted`
        : phase === 'waiting'
          ? `Waiting for ${assignedHelper}`
          : 'New order';

  const selectedTable =
    INITIAL_TABLES.find((t) => t.id === selectedTableId) || INITIAL_TABLES[3];
  const selectedStatusLabel = selectedTable.isTarget ? t4Label : selectedTable.label;
  const selectedHelperName = selectedTable.isTarget
    ? assignedHelper
    : selectedTable.helper;

  return (
    <div
      ref={wrapRef}
      className="htv-figure"
      aria-label="RestroRaj workspace dashboard with sidebar tabs, 12-table floor, and Helper 1 phone order acceptance"
    >
      <div className="htv-stage">
        {/* LEFT: Full Desktop Workspace Window */}
        <div className="htv-window">
          <div className="htv-topbar">
            <div className="htv-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="htv-topbar-title">RESTRORAJ · WORKSPACE</span>
            <span className="htv-topbar-badge">Live Demo</span>
          </div>

          <div className="htv-shell">
            {/* Deep Teal Sidebar (scrollable tab bar on phones) */}
            <aside className="htv-sidebar" aria-label="Workspace sections">
              <div className="htv-sidebar-brand">RestroRaj</div>
              <nav className="htv-nav" role="tablist" aria-label="Workspace tabs">
                {SIDEBAR_TABS.map((tab) => {
                  const Icon = tab.Icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`htv-nav-btn${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Main Content Area */}
            <div className="htv-main" role="tabpanel">
              {/* 1. DASHBOARD */}
              {activeTab === 'dashboard' && (
                <div className="htv-dash">
                  <div className="htv-pane-head">
                    <h3>Dashboard</h3>
                    <p>Today&apos;s restaurant overview</p>
                  </div>

                  <div className="htv-kpi-grid">
                    <div className="htv-kpi-card">
                      <span className="htv-kpi-label">Today&apos;s sales</span>
                      <strong className="htv-kpi-val tabular-nums">₹12,400</strong>
                      <span className="htv-kpi-sub tabular-nums">Same day last week ₹11,250</span>
                    </div>

                    <div className="htv-kpi-card">
                      <span className="htv-kpi-label">Payment split</span>
                      <div className="htv-split-list tabular-nums">
                        <span>Cash ₹3,600</span>
                        <span>UPI ₹5,800</span>
                        <span>Card ₹1,900</span>
                        <span>Khata ₹1,100</span>
                      </div>
                    </div>

                    <div className="htv-kpi-card">
                      <span className="htv-kpi-label">Tables</span>
                      <strong className="htv-kpi-val tabular-nums">12</strong>
                      <span className="htv-kpi-sub">8 active · 3 free · 1 reserved</span>
                    </div>
                  </div>

                  <div className="htv-chart-card">
                    <div className="htv-chart-head">
                      <strong>Sales trend</strong>
                      <span>7 days · ending ₹12,400</span>
                    </div>
                    <SalesTrendChart />
                  </div>
                </div>
              )}

              {/* 2. TABLES */}
              {activeTab === 'tables' && (
                <div className="htv-tables-pane">
                  <div className="htv-pane-head htv-pane-head--row">
                    <div>
                      <h3>Tables</h3>
                      <p>12-table floor overview</p>
                    </div>
                    <span className="htv-hint-pill">Try it: assign a helper</span>
                  </div>

                  <div className="htv-grid">
                    {INITIAL_TABLES.map((t) => {
                      const stateKey = t.isTarget ? t4State : t.state;
                      const statusLabel = t.isTarget ? t4Label : t.label;
                      const helperText = t.isTarget ? assignedHelper : t.helper;
                      const isSelected = selectedTableId === t.id;

                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSelectedTableId(t.id)}
                          className={`htv-tile htv-tile--${stateKey}${
                            t.isTarget ? ' is-spotlight' : ''
                          }${isSelected ? ' is-selected' : ''}`}
                        >
                          <div className="htv-tile__top">
                            <strong>{t.id}</strong>
                            <span className="htv-tile__sub">{helperText}</span>
                          </div>
                          <span className="htv-state-badge">
                            <i className={`htv-dot htv-dot--${stateKey}`} aria-hidden="true" />
                            <span>{statusLabel}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="htv-detail-bar">
                    <div className="htv-detail-info">
                      <strong>{selectedTable.id === 'T4' ? 'Table 4' : selectedTable.id}</strong>
                      <span>{selectedTable.items}</span>
                      <span className="htv-detail-status">
                        {selectedStatusLabel} · {selectedHelperName}
                      </span>
                    </div>

                    <div className="htv-assign-group">
                      <span className="htv-assign-label">Assign helper:</span>
                      <div className="htv-assign-btns">
                        {HELPERS.map((h) => (
                          <button
                            key={h}
                            type="button"
                            className={`htv-assign-btn${
                              assignedHelper === h && selectedTableId === 'T4'
                                ? ' is-active'
                                : ''
                            }`}
                            onClick={() => handleAssignHelper(h)}
                          >
                            {h}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="htv-legend" aria-hidden="true">
                    <span><i className="htv-dot htv-dot--free" />Free</span>
                    <span><i className="htv-dot htv-dot--running" />Running</span>
                    <span><i className="htv-dot htv-dot--waiting" />Waiting</span>
                    <span><i className="htv-dot htv-dot--accepted" />Accepted</span>
                    <span><i className="htv-dot htv-dot--ready" />Food ready</span>
                    <span><i className="htv-dot htv-dot--bill" />Bill printed</span>
                  </div>
                </div>
              )}

              {/* 3. KITCHEN */}
              {activeTab === 'kitchen' && (
                <div className="htv-tab-pane">
                  <div className="htv-pane-head">
                    <h3>Kitchen</h3>
                    <p>Orders coloured by waiting time</p>
                  </div>

                  <div className="htv-kitchen-list">
                    {KITCHEN_ORDERS.map((o) => (
                      <div key={o.id} className={`htv-kitchen-card htv-kitchen-card--${o.tone}`}>
                        <div className="htv-kitchen-top">
                          <strong>{o.id}</strong>
                          <span className={`htv-wait-pill htv-wait-pill--${o.tone}`}>
                            <Clock size={12} aria-hidden="true" />
                            <span>{o.wait}</span>
                          </span>
                        </div>
                        <p className="htv-kitchen-items">{o.items}</p>
                      </div>
                    ))}
                  </div>

                  <div className="htv-panel-card">
                    <div className="htv-panel-title">Still to cook</div>
                    <div className="htv-cook-grid">
                      {STILL_TO_COOK.map((c) => (
                        <div key={c.item} className="htv-cook-row">
                          <span>{c.item}</span>
                          <strong className="tabular-nums">× {c.qty}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. STOCK */}
              {activeTab === 'stock' && (
                <div className="htv-tab-pane">
                  <div className="htv-pane-head">
                    <h3>Stock</h3>
                    <p>Kitchen ingredients updated with every sale</p>
                  </div>

                  <div className="htv-list-card">
                    {STOCK_ITEMS.map((item) => (
                      <div key={item.name} className="htv-list-row">
                        <div>
                          <strong>{item.name}</strong>
                          <span className="htv-list-sub tabular-nums">{item.qty}</span>
                        </div>
                        <span className={`htv-status-tag${item.low ? ' is-alert' : ''}`}>
                          {item.low && <AlertTriangle size={13} aria-hidden="true" />}
                          <span>{item.status}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. REPORTS */}
              {activeTab === 'reports' && (
                <div className="htv-tab-pane">
                  <div className="htv-pane-head">
                    <h3>Reports</h3>
                    <p>Download daily summaries in PDF or Excel</p>
                  </div>

                  <div className="htv-list-card">
                    {REPORT_LIST.map((r) => (
                      <div key={r.name} className="htv-list-row">
                        <div>
                          <strong>{r.name}</strong>
                          <span className="htv-list-sub">{r.note}</span>
                        </div>
                        <div className="htv-export-btns" aria-hidden="true">
                          <span className="htv-export-chip">
                            <FileText size={13} />
                            PDF
                          </span>
                          <span className="htv-export-chip">
                            <FileSpreadsheet size={13} />
                            Excel
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. STAFF */}
              {activeTab === 'staff' && (
                <div className="htv-tab-pane">
                  <div className="htv-pane-head">
                    <h3>Staff</h3>
                    <p>Helpers, attendance and shift</p>
                  </div>

                  <div className="htv-list-card">
                    {STAFF_LIST.map((s) => (
                      <div key={s.name} className="htv-list-row">
                        <div>
                          <strong>{s.name}</strong>
                          <span className="htv-list-sub">{s.role} · {s.shift}</span>
                        </div>
                        <span className="htv-status-tag is-ok">{s.attendance}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 7. KHATA */}
              {activeTab === 'khata' && (
                <div className="htv-tab-pane">
                  <div className="htv-pane-head htv-pane-head--row">
                    <div>
                      <h3>Khata</h3>
                      <p>Customer credit ledger</p>
                    </div>
                    <span className="htv-hint-pill tabular-nums">Total due ₹4,450</span>
                  </div>

                  <div className="htv-list-card">
                    {KHATA_CUSTOMERS.map((c) => (
                      <div key={c.name} className="htv-list-row">
                        <div>
                          <strong>{c.name}</strong>
                          <span className="htv-list-sub">{c.days} pending</span>
                        </div>
                        <strong className="htv-khata-amt tabular-nums">{c.due}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: Helper Phone + Kitchen Display */}
        <div className="htv-right-col">
          <div className="htv-phone" aria-label={`${assignedHelper} phone screen`}>
            <div className="htv-phone__bar">
              <Smartphone size={14} aria-hidden="true" />
              <span>{assignedHelper} · Phone</span>
            </div>

            <div className="htv-phone__body">
              <div
                className={`htv-phone__status htv-phone__status--${
                  phase === 'accepted' ? 'accepted' : 'new'
                }`}
                role="status"
                aria-live="polite"
              >
                <i
                  className={`htv-dot htv-dot--${
                    phase === 'accepted' ? 'accepted' : 'waiting'
                  }`}
                  aria-hidden="true"
                />
                <span>{phase === 'accepted' ? 'Accepted' : 'New order'}</span>
              </div>

              <div className="htv-phone__order">
                <div className="htv-phone__table">Table 4</div>
                <ul className="htv-phone__items">
                  <li>2 × Paneer Tikka</li>
                  <li>4 × Butter Naan</li>
                </ul>
              </div>

              <button
                type="button"
                className={`htv-accept-btn${phase === 'accepted' ? ' is-accepted' : ''}`}
                onClick={handleAcceptOrder}
                disabled={phase === 'accepted'}
              >
                {phase === 'accepted' ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    <span>Accepted</span>
                  </>
                ) : (
                  <span>Accept order</span>
                )}
              </button>
            </div>
          </div>

          <div className="htv-kitchen-panel" aria-label="Kitchen display receiving orders">
            <div className="htv-phone__bar">
              <UtensilsCrossed size={14} aria-hidden="true" />
              <span>Kitchen · Display</span>
            </div>

            <div className="htv-kitchen-panel__body">
              {phase === 'accepted' ? (
                <div
                  className={`htv-kitchen-ticket ${
                    kitchenReady ? 'is-ready' : 'is-received'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  <div className="htv-kitchen-ticket__top">
                    <strong>Table 4 · KOT #18</strong>
                    <span className="htv-kitchen-ticket__badge">
                      {kitchenReady ? 'Food ready' : 'Order received'}
                    </span>
                  </div>
                  <p className="htv-kitchen-ticket__items">
                    2 × Paneer Tikka, 4 × Butter Naan
                  </p>
                  <div className="htv-kitchen-ticket__foot">
                    <span>From {assignedHelper}</span>
                    <button
                      type="button"
                      className="htv-kitchen-ready-btn"
                      onClick={handleMarkKitchenReady}
                    >
                      {kitchenReady ? 'Cooking' : 'Mark ready'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="htv-kitchen-waiting" role="status" aria-live="polite">
                  <Clock size={14} aria-hidden="true" />
                  <span>Waiting for {assignedHelper} to accept Table 4…</span>
                </div>
              )}

              <div className="htv-kitchen-queue">
                <div className="htv-kitchen-queue__row">
                  <span>T2 · 1 × Dal Makhani, 2 × Roti</span>
                  <span className="htv-wait-pill htv-wait-pill--orange">11m</span>
                </div>
                <div className="htv-kitchen-queue__row">
                  <span>T8 · 2 × Chole Bhature</span>
                  <span className="htv-wait-pill htv-wait-pill--red">18m</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
