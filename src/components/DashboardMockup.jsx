import React from 'react';
import {
  LayoutGrid,
  ChefHat,
  Receipt,
  Package,
  BarChart3,
  WifiOff,
  RefreshCw,
  Printer,
  Check,
  QrCode,
  Plus,
  ShoppingBag,
  Building2,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import './DashboardMockup.css';

/* 1. Hero POS Dashboard Preview */
function HeroDashboard() {
  const tables = [
    { id: 'T1', status: 'free', label: 'Free' },
    { id: 'T2', status: 'busy', label: '₹1,240' },
    { id: 'T3', status: 'kot', label: 'KOT 14' },
    { id: 'T4', status: 'free', label: 'Free' },
    { id: 'T5', status: 'busy', label: '₹860' },
    { id: 'T6', status: 'bill', label: 'Billed' },
    { id: 'T7', status: 'kot', label: 'KOT 15' },
    { id: 'T8', status: 'free', label: 'Free' },
  ];

  const orderItems = [
    { name: 'Paneer Tikka Masala', qty: 2, price: '₹560' },
    { name: 'Butter Naan', qty: 4, price: '₹240' },
    { name: 'Dal Tadka (Half)', qty: 1, price: '₹180' },
    { name: 'Masala Chaas', qty: 2, price: '₹120' },
  ];

  return (
    <div className="mockup-frame mockup-frame--hero" aria-label="Sample RestroRaj POS dashboard preview">
      <div className="mockup-topbar">
        <div className="mockup-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="mockup-topbar__title">RestroRaj Counter · Main Dining Hall</div>
        <span className="mockup-pill mockup-pill--mint">
          <WifiOff size={12} aria-hidden="true" />
          Offline Ready
        </span>
      </div>

      <div className="hero-ui">
        <aside className="hero-ui__sidebar" aria-hidden="true">
          <div className="hero-ui__nav-item hero-ui__nav-item--active">
            <LayoutGrid size={15} />
            <span>Tables</span>
          </div>
          <div className="hero-ui__nav-item">
            <ChefHat size={15} />
            <span>Kitchen</span>
          </div>
          <div className="hero-ui__nav-item">
            <Receipt size={15} />
            <span>Billing</span>
          </div>
          <div className="hero-ui__nav-item">
            <Package size={15} />
            <span>Stock</span>
          </div>
          <div className="hero-ui__nav-item">
            <BarChart3 size={15} />
            <span>Reports</span>
          </div>
        </aside>

        <div className="hero-ui__main">
          <div className="hero-ui__stats">
            <div className="mini-stat">
              <span className="mini-stat__label">Active Tables</span>
              <strong className="mini-stat__value tabular-nums">5 / 8</strong>
            </div>
            <div className="mini-stat">
              <span className="mini-stat__label">Open KOTs</span>
              <strong className="mini-stat__value tabular-nums">2</strong>
            </div>
            <div className="mini-stat">
              <span className="mini-stat__label">Sample Sales</span>
              <strong className="mini-stat__value tabular-nums">₹24,680</strong>
            </div>
          </div>

          <div className="hero-ui__workspace">
            <div className="hero-ui__tables">
              <div className="mockup-subhead">
                <span>Floor View</span>
                <span className="mockup-note">Sample data</span>
              </div>
              <div className="table-grid">
                {tables.map((t) => (
                  <div key={t.id} className={`table-tile table-tile--${t.status}`}>
                    <span className="table-tile__id">{t.id}</span>
                    <span className="table-tile__meta tabular-nums">{t.label}</span>
                  </div>
                ))}
              </div>
              <div className="table-legend">
                <span><i className="dot dot--free" />Free</span>
                <span><i className="dot dot--busy" />Running</span>
                <span><i className="dot dot--kot" />Kitchen</span>
                <span><i className="dot dot--bill" />Billed</span>
              </div>
            </div>

            <div className="hero-ui__ticket">
              <div className="mockup-subhead">
                <span>Table T2 · Bill</span>
                <span className="mockup-badge">GST</span>
              </div>
              <ul className="ticket-items">
                {orderItems.map((item) => (
                  <li key={item.name}>
                    <span className="ticket-items__name">
                      <em>{item.qty}×</em> {item.name}
                    </span>
                    <span className="tabular-nums">{item.price}</span>
                  </li>
                ))}
              </ul>
              <div className="ticket-summary">
                <div>
                  <span>Subtotal</span>
                  <span className="tabular-nums">₹1,100</span>
                </div>
                <div>
                  <span>CGST + SGST (sample)</span>
                  <span className="tabular-nums">₹55</span>
                </div>
                <div className="ticket-summary__total">
                  <span>Total Payable</span>
                  <span className="tabular-nums">₹1,155</span>
                </div>
              </div>
              <div className="ticket-actions">
                <span className="ticket-btn ticket-btn--ghost">Send KOT</span>
                <span className="ticket-btn ticket-btn--primary">Print Bill</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mockup-footer-note">
        Illustrative dashboard preview · Dummy data · Replace with actual application screenshot
      </div>
    </div>
  );
}

/* 2. Offline Billing Status Visual */
function OfflineDashboard() {
  const queue = [
    { bill: 'INV-1042', table: 'T4 · Dine-in', amount: '₹940', status: 'Saved locally' },
    { bill: 'INV-1043', table: 'Takeaway #19', amount: '₹380', status: 'Saved locally' },
    { bill: 'INV-1044', table: 'T2 · Dine-in', amount: '₹1,420', status: 'KOT printed' },
  ];

  return (
    <div className="mockup-frame" aria-label="Sample offline billing queue visual">
      <div className="mockup-topbar mockup-topbar--light">
        <span className="mockup-status-chip mockup-status-chip--warn">
          <WifiOff size={13} aria-hidden="true" />
          Internet Disconnected
        </span>
        <span className="mockup-status-chip mockup-status-chip--ok">
          <Printer size={13} aria-hidden="true" />
          Billing &amp; KOT Active
        </span>
      </div>

      <div className="offline-ui">
        <div className="offline-ui__banner">
          <div className="offline-ui__banner-icon" aria-hidden="true">
            <ShieldCheck size={20} />
          </div>
          <div>
            <strong>Zero interrupted orders</strong>
            <p>Bills save directly to device storage and sync when connection returns.</p>
          </div>
        </div>

        <div className="offline-ui__queue">
          <div className="mockup-subhead">
            <span>Local Sync Queue (3 pending)</span>
            <span className="mockup-note">Sample data</span>
          </div>
          <div className="queue-list">
            {queue.map((row) => (
              <div key={row.bill} className="queue-row">
                <div className="queue-row__main">
                  <strong className="tabular-nums">{row.bill}</strong>
                  <span>{row.table}</span>
                </div>
                <div className="queue-row__right">
                  <span className="tabular-nums queue-row__amt">{row.amount}</span>
                  <span className="queue-row__state">
                    <Check size={12} aria-hidden="true" />
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="offline-ui__footer">
          <RefreshCw size={14} aria-hidden="true" />
          <span>Auto-sync resumes automatically once Wi-Fi or mobile data is back.</span>
        </div>
      </div>
    </div>
  );
}

/* 3. QR Ordering Smartphone Mockup */
function PhoneMockup() {
  const menuItems = [
    { name: 'Veg Hakka Noodles', desc: 'Tossed with garlic & peppers', price: '₹220', qty: 1 },
    { name: 'Crispy Corn Salt & Pepper', desc: 'Starter · Chef favorite', price: '₹190', qty: 0 },
    { name: 'Cold Coffee (Classic)', desc: 'Chilled espresso blend', price: '₹140', qty: 2 },
  ];

  return (
    <div className="phone-stage">
      <div className="phone-frame" aria-label="Sample QR menu on a smartphone">
        <div className="phone-notch" aria-hidden="true" />
        <div className="phone-header">
          <div>
            <span className="phone-header__eyebrow">Sample QR Menu</span>
            <strong className="phone-header__title">Table 07 · Main Hall</strong>
          </div>
          <span className="phone-qr-badge" aria-hidden="true">
            <QrCode size={16} />
          </span>
        </div>

        <div className="phone-cats" aria-hidden="true">
          <span className="phone-cat phone-cat--active">Popular</span>
          <span className="phone-cat">Starters</span>
          <span className="phone-cat">Mains</span>
          <span className="phone-cat">Drinks</span>
        </div>

        <div className="phone-menu">
          {menuItems.map((item) => (
            <div key={item.name} className="phone-item">
              <div className="phone-item__info">
                <span className="veg-mark" aria-hidden="true" />
                <strong>{item.name}</strong>
                <p>{item.desc}</p>
                <span className="phone-item__price tabular-nums">{item.price}</span>
              </div>
              <div className="phone-item__action">
                {item.qty > 0 ? (
                  <span className="phone-qty tabular-nums">− {item.qty} +</span>
                ) : (
                  <span className="phone-add">
                    <Plus size={12} aria-hidden="true" /> Add
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="phone-cart-bar">
          <span className="phone-cart-bar__left">
            <ShoppingBag size={14} aria-hidden="true" />
            <span className="tabular-nums">3 items · ₹500</span>
          </span>
          <strong>Place Order →</strong>
        </div>
      </div>
      <span className="phone-caption">Illustrative mobile menu preview · Dummy data</span>
    </div>
  );
}

/* 4. Sales Overview Dashboard Visual */
function SalesDashboard() {
  const days = [
    { day: 'Mon', pct: 46, val: '₹18k' },
    { day: 'Tue', pct: 58, val: '₹23k' },
    { day: 'Wed', pct: 52, val: '₹20k' },
    { day: 'Thu', pct: 69, val: '₹27k' },
    { day: 'Fri', pct: 86, val: '₹34k' },
    { day: 'Sat', pct: 100, val: '₹40k' },
    { day: 'Sun', pct: 91, val: '₹36k' },
  ];

  const payments = [
    { label: 'UPI', pct: 54, amount: '₹21,600' },
    { label: 'Cash', pct: 28, amount: '₹11,200' },
    { label: 'Card', pct: 13, amount: '₹5,200' },
    { label: 'Khata', pct: 5, amount: '₹2,000' },
  ];

  return (
    <div className="mockup-frame" aria-label="Sample sales overview dashboard">
      <div className="mockup-topbar mockup-topbar--light">
        <div className="mockup-topbar__title mockup-topbar__title--dark">
          Sales Overview · Last 7 Days
        </div>
        <span className="mockup-note-pill">Sample dummy data</span>
      </div>

      <div className="sales-ui">
        <div className="sales-ui__kpis">
          <div className="sales-kpi">
            <span>Total Sales</span>
            <strong className="tabular-nums">₹1,98,400</strong>
          </div>
          <div className="sales-kpi">
            <span>Bills Closed</span>
            <strong className="tabular-nums">412</strong>
          </div>
          <div className="sales-kpi">
            <span>Avg. Bill Value</span>
            <strong className="tabular-nums">₹481</strong>
          </div>
          <div className="sales-kpi">
            <span>Pending Khata</span>
            <strong className="tabular-nums">₹8,250</strong>
          </div>
        </div>

        <div className="sales-ui__grid">
          <div className="sales-chart-card">
            <div className="mockup-subhead">
              <span>Daily Revenue Trend</span>
              <span className="mockup-note">Illustrative</span>
            </div>
            <div className="bar-chart" role="img" aria-label="Sample weekly revenue bar chart">
              {days.map((d) => (
                <div key={d.day} className="bar-chart__col">
                  <span className="bar-chart__val tabular-nums">{d.val}</span>
                  <div className="bar-chart__track">
                    <div className="bar-chart__fill" style={{ height: `${d.pct}%` }} />
                  </div>
                  <span className="bar-chart__label">{d.day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sales-split-card">
            <div className="mockup-subhead">
              <span>Payment Mix</span>
              <span className="mockup-note">Sample day</span>
            </div>
            <div className="split-list">
              {payments.map((p) => (
                <div key={p.label} className="split-row">
                  <div className="split-row__meta">
                    <span>{p.label}</span>
                    <strong className="tabular-nums">{p.amount}</strong>
                  </div>
                  <div className="split-row__bar">
                    <div className="split-row__fill" style={{ width: `${p.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 5. Multi-Branch Management Visual */
function BranchesDashboard() {
  const branches = [
    { name: 'Branch A · Main Outlet', orders: 148, sales: '₹62,400', staff: 12, sync: 'Synced' },
    { name: 'Branch B · Station Road', orders: 96, sales: '₹38,150', staff: 8, sync: 'Synced' },
    { name: 'Branch C · Food Court', orders: 112, sales: '₹29,800', staff: 5, sync: 'Offline queue (2)' },
  ];

  return (
    <div className="mockup-frame" aria-label="Sample multi-branch overview dashboard">
      <div className="mockup-topbar mockup-topbar--light">
        <div className="mockup-topbar__title mockup-topbar__title--dark">
          <Building2 size={15} aria-hidden="true" />
          All Branches Overview
        </div>
        <span className="mockup-note-pill">Sample dummy data</span>
      </div>

      <div className="branch-ui">
        <div className="branch-ui__summary">
          <div>
            <span>Active Outlets</span>
            <strong className="tabular-nums">3</strong>
          </div>
          <div>
            <span>Combined Orders</span>
            <strong className="tabular-nums">356</strong>
          </div>
          <div>
            <span>Combined Sales</span>
            <strong className="tabular-nums">₹1,30,350</strong>
          </div>
        </div>

        <div className="branch-table-wrap">
          <table className="branch-table">
            <thead>
              <tr>
                <th>Outlet</th>
                <th>Orders</th>
                <th>Sales</th>
                <th>Staff</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((b) => (
                <tr key={b.name}>
                  <td className="branch-table__name">{b.name}</td>
                  <td className="tabular-nums">{b.orders}</td>
                  <td className="tabular-nums">{b.sales}</td>
                  <td className="tabular-nums">{b.staff}</td>
                  <td>
                    <span
                      className={`branch-status ${
                        b.sync === 'Synced' ? 'branch-status--ok' : 'branch-status--warn'
                      }`}
                    >
                      {b.sync !== 'Synced' && <Clock size={11} aria-hidden="true" />}
                      {b.sync}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function DashboardMockup({ variant = 'hero' }) {
  switch (variant) {
    case 'offline':
      return <OfflineDashboard />;
    case 'phone':
      return <PhoneMockup />;
    case 'sales':
      return <SalesDashboard />;
    case 'branches':
      return <BranchesDashboard />;
    case 'hero':
    default:
      return <HeroDashboard />;
  }
}
