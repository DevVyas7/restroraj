import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Utensils,
  Coffee,
  Zap,
  PackageCheck,
  Building2,
  Check,
  QrCode,
  GitMerge,
  Undo2,
  CalendarClock,
  Gift,
  Percent,
  Hash,
  Search,
  Truck,
  Sun,
  Moon,
  FileText,
  MessageCircle,
  LayoutDashboard,
  ShieldCheck,
  Plus,
  CupSoda,
  Sparkles,
  ShoppingBag,
  ArrowLeftRight,
  Boxes,
  ChevronRight,
  ChevronLeft,
  Receipt,
  Printer,
  Users,
  BookOpen,
  BarChart3,
} from 'lucide-react';
import { CTASection } from '../components/CTASection';
import './Businesses.css';

const SHARED_CORE = [
  { label: 'Offline GST Billing', Icon: Receipt },
  { label: 'Kitchen Slips (KOT)', Icon: Printer },
  { label: 'Auto Stock Updates', Icon: Boxes },
  { label: 'Staff & Salary', Icon: Users },
  { label: 'Customer Khata', Icon: BookOpen },
  { label: '19 PDF/Excel Reports', Icon: BarChart3 },
];

const QSR_MENU = [
  { name: 'Paneer Tikka Roll', code: 'pt', price: '₹160' },
  { name: 'Pav Bhaji', code: 'pb', price: '₹130' },
  { name: 'Dal Tadka Bowl', code: 'dt', price: '₹150' },
  { name: 'Butter Naan Combo', code: 'bn', price: '₹180' },
];

const INITIAL_BRANCHES = {
  navrangpura: {
    name: 'Navrangpura',
    sales: 18450,
    orders: 64,
    stockNote: 'All items in stock',
    staff: '6 on shift',
    menuCount: '84 items',
  },
  satellite: {
    name: 'Satellite',
    sales: 14200,
    orders: 51,
    stockNote: 'Butter low (0.4 kg)',
    staff: '5 on shift',
    menuCount: '78 items',
  },
  prahladnagar: {
    name: 'Prahladnagar',
    sales: 11800,
    orders: 39,
    stockNote: 'All items in stock',
    staff: '4 on shift',
    menuCount: '72 items',
  },
};

function RestaurantsPreview({ activeStep }) {
  const [selectedTable, setSelectedTable] = useState('T4');
  const [tableStatuses, setTableStatuses] = useState({
    T1: 'Free',
    T2: 'Dining',
    T3: 'Ready',
    T4: 'Dining',
    T5: 'Needs Help',
    T6: 'Free',
  });
  const [qrConfirmed, setQrConfirmed] = useState(false);
  const [merged, setMerged] = useState(false);
  const [bookingSeated, setBookingSeated] = useState(false);
  const [splitMode, setSplitMode] = useState('upi-cash');

  const statusCycle = ['Free', 'Dining', 'Ready', 'Needs Help'];
  const guestCounts = {
    T1: '2 seats',
    T2: '4 seats',
    T3: '4 seats',
    T4: '6 seats',
    T5: '2 seats',
    T6: '4 seats',
  };

  const handleTableClick = (id) => {
    setSelectedTable(id);
    setTableStatuses((prev) => {
      const current = prev[id] || 'Free';
      const next = statusCycle[(statusCycle.indexOf(current) + 1) % statusCycle.length];
      return { ...prev, [id]: next };
    });
  };

  const getDotClass = (status) => {
    if (status === 'Ready') return 'swif-dot--emerald';
    if (status === 'Dining') return 'swif-dot--teal';
    if (status === 'Needs Help') return 'swif-dot--amber';
    return 'swif-dot--slate';
  };

  const partnerTable = selectedTable === 'T6' ? 'T5' : `T${Number(selectedTable.slice(1)) + 1}`;
  const billTotal = qrConfirmed ? 1200 : 440;
  const splitLabel =
    splitMode === 'upi-cash'
      ? `₹${Math.round(billTotal * 0.6)} UPI + ₹${billTotal - Math.round(billTotal * 0.6)} Cash`
      : `₹${Math.round(billTotal * 0.5)} Card + ₹${billTotal - Math.round(billTotal * 0.5)} Cash`;

  return (
    <div className="swif-pos">
      <div className="swif-pos-bar">
        <div className="swif-pos-bar__left">
          <span className="swif-live-dot" aria-hidden="true" />
          <strong>RestroRaj POS</strong>
        </div>
        <span className="swif-pos-bar__shift">Main Floor · Dinner Service</span>
      </div>

      <div className="swif-pos-stage">
        <div key={activeStep} className="swif-pos-enter">
        {activeStep === 0 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>6-Table Floor Map · Active: {selectedTable}</strong>
              <span className="swif-hint">Click any table to select &amp; update status</span>
            </div>
            <div className="swif-floor-grid">
              {['T1', 'T2', 'T3', 'T4', 'T5', 'T6'].map((id) => {
                const status = tableStatuses[id];
                return (
                  <button
                    key={id}
                    type="button"
                    className={`swif-floor-tile ${selectedTable === id ? 'is-active-tile' : ''}`}
                    onClick={() => handleTableClick(id)}
                  >
                    <div className="swif-floor-tile__top">
                      <strong className="tabular-nums">{id}</strong>
                      <span>{guestCounts[id]}</span>
                    </div>
                    <div className="swif-status-line">
                      <span className={`swif-dot ${getDotClass(status)}`} aria-hidden="true" />
                      <span>{status}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeStep === 1 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>Incoming QR Order · {selectedTable}</strong>
              <span className="swif-status-line">
                <span
                  className={`swif-dot ${qrConfirmed ? 'swif-dot--emerald' : 'swif-dot--amber'}`}
                  aria-hidden="true"
                />
                <span>{qrConfirmed ? 'Sent to Kitchen' : 'Awaiting Waiter'}</span>
              </span>
            </div>
            <div className="swif-focus-card">
              <div className="swif-ticket-items">
                <div className="swif-ticket-row">
                  <span>2× Paneer Tikka</span>
                  <span className="tabular-nums">₹520</span>
                </div>
                <div className="swif-ticket-row">
                  <span>4× Butter Naan</span>
                  <span className="tabular-nums">₹240</span>
                </div>
              </div>
              <div className="swif-focus-actions">
                <button
                  type="button"
                  className={`swif-btn-primary ${qrConfirmed ? 'is-done' : ''}`}
                  onClick={() => {
                    setQrConfirmed((v) => !v);
                    setTableStatuses((ts) => ({ ...ts, [selectedTable]: 'Dining' }));
                  }}
                >
                  {qrConfirmed ? (
                    <>
                      <Check size={14} aria-hidden="true" /> Sent for {selectedTable} (KOT #18)
                    </>
                  ) : (
                    `Confirm ${selectedTable} & Send KOT`
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {activeStep === 2 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>Group Seating · {selectedTable}</strong>
              {merged && (
                <button type="button" className="swif-link-btn" onClick={() => setMerged(false)}>
                  <Undo2 size={13} aria-hidden="true" /> Undo
                </button>
              )}
            </div>
            <div className="swif-focus-card">
              {merged ? (
                <div className="swif-merged-block">
                  <strong className="tabular-nums">
                    {selectedTable} + {partnerTable} · Merged Table (8 seats)
                  </strong>
                  <span>
                    {qrConfirmed
                      ? 'QR order (₹760) & table bills combined into one'
                      : 'Orders and final bill combined into one'}
                  </span>
                </div>
              ) : (
                <div className="swif-pair-grid">
                  <div className="swif-pair-box">
                    <strong className="tabular-nums">{selectedTable}</strong>
                    <span>
                      {guestCounts[selectedTable]} · {tableStatuses[selectedTable]}
                    </span>
                  </div>
                  <div className="swif-pair-box">
                    <strong className="tabular-nums">{partnerTable}</strong>
                    <span>
                      {guestCounts[partnerTable]} · {tableStatuses[partnerTable]}
                    </span>
                  </div>
                </div>
              )}
              {!merged && (
                <div className="swif-focus-actions">
                  <button
                    type="button"
                    className="swif-btn-primary"
                    onClick={() => setMerged(true)}
                  >
                    <GitMerge size={14} aria-hidden="true" /> Merge {selectedTable} + {partnerTable}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeStep === 3 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>
                Reservation &amp; Bill Split · {merged ? `${selectedTable}+${partnerTable}` : selectedTable}
              </strong>
              <span className="swif-hint">Table 6 · 8:30 PM (4 guests)</span>
            </div>
            <div className="swif-focus-card">
              <div className="swif-split-row">
                <div>
                  <strong>Table 6 Booking</strong>
                  <span>{bookingSeated ? 'Guests seated now' : 'Reserved for 8:30 PM'}</span>
                </div>
                <button
                  type="button"
                  className="swif-btn-soft"
                  onClick={() => {
                    setBookingSeated((v) => !v);
                    setTableStatuses((ts) => ({
                      ...ts,
                      T6: !bookingSeated ? 'Dining' : 'Free',
                    }));
                  }}
                >
                  {bookingSeated ? 'Reset Booking' : 'Check In Guests'}
                </button>
              </div>
              <div className="swif-divider" />
              <div className="swif-split-row">
                <div>
                  <strong className="tabular-nums">
                    Split Bill ({merged ? `${selectedTable}+${partnerTable}` : selectedTable}) · ₹
                    {billTotal.toLocaleString('en-IN')}
                  </strong>
                  <span className="tabular-nums">
                    {splitLabel} {qrConfirmed ? '· includes QR KOT' : ''}
                  </span>
                </div>
                <div className="swif-pill-group">
                  <button
                    type="button"
                    className={`swif-toggle-pill ${splitMode === 'upi-cash' ? 'is-active' : ''}`}
                    onClick={() => setSplitMode('upi-cash')}
                  >
                    UPI + Cash
                  </button>
                  <button
                    type="button"
                    className={`swif-toggle-pill ${splitMode === 'card-cash' ? 'is-active' : ''}`}
                    onClick={() => setSplitMode('card-cash')}
                  >
                    Card + Cash
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>

      <div className="swif-pos-foot">Live Demo · Try clicking inside</div>
    </div>
  );
}

function CafesPreview({ activeStep }) {
  const [size, setSize] = useState('M');
  const [addons, setAddons] = useState(['shot']);
  const [points, setPoints] = useState(240);
  const [birthdayApplied, setBirthdayApplied] = useState(false);
  const [happyHour, setHappyHour] = useState(false);

  const sizeMeta = {
    S: { label: 'Small', price: 140 },
    M: { label: 'Medium', price: 170 },
    L: { label: 'Large', price: 200 },
  };
  const addonPrices = { shot: 30, oat: 40, syrup: 25 };
  const addonTotal = addons.reduce((sum, id) => sum + (addonPrices[id] || 0), 0);
  const subtotal = sizeMeta[size].price + addonTotal;
  const afterBirthday = Math.max(0, subtotal - (birthdayApplied ? 50 : 0));
  const finalTotal = happyHour ? Math.round(afterBirthday * 0.8) : afterBirthday;

  const toggleAddon = (id) => {
    setAddons((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  };

  return (
    <div className="swif-pos">
      <div className="swif-pos-bar">
        <div className="swif-pos-bar__left">
          <span className="swif-live-dot" aria-hidden="true" />
          <strong>RestroRaj Café POS</strong>
        </div>
        <span className="swif-pos-bar__shift">Counter 1 · Afternoon Shift</span>
      </div>

      <div className="swif-pos-stage">
        <div key={activeStep} className="swif-pos-enter">
        {activeStep === 0 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>Cold Coffee · Select Size</strong>
              <strong className="tabular-nums">
                {sizeMeta[size].label} · ₹{sizeMeta[size].price}
              </strong>
            </div>
            <div className="swif-focus-card">
              <div className="swif-size-grid">
                {[
                  { id: 'S', label: 'Small', vol: '250 ml', price: '₹140' },
                  { id: 'M', label: 'Medium', vol: '350 ml', price: '₹170' },
                  { id: 'L', label: 'Large', vol: '450 ml', price: '₹200' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`swif-size-card ${size === s.id ? 'is-active' : ''}`}
                    onClick={() => setSize(s.id)}
                  >
                    <strong>{s.label}</strong>
                    <span>{s.vol}</span>
                    <strong className="tabular-nums">{s.price}</strong>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeStep === 1 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>
                Customise {sizeMeta[size].label} Cold Coffee (₹{sizeMeta[size].price})
              </strong>
              <strong className="tabular-nums">Cup Total: ₹{subtotal}</strong>
            </div>
            <div className="swif-focus-card">
              <div className="swif-addon-list">
                {[
                  { id: 'shot', label: 'Extra Espresso Shot', price: '+₹30' },
                  { id: 'oat', label: 'Oat Milk Swap', price: '+₹40' },
                  { id: 'syrup', label: 'Vanilla Syrup', price: '+₹25' },
                ].map((a) => {
                  const on = addons.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      className={`swif-addon-row ${on ? 'is-active' : ''}`}
                      onClick={() => toggleAddon(a.id)}
                    >
                      <span>{a.label}</span>
                      <span className="tabular-nums">{on ? `Added (${a.price})` : a.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeStep === 2 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>Regular Guest · Riya Patel</strong>
              <span className="swif-status-line">
                <span className="swif-dot swif-dot--emerald" aria-hidden="true" />
                <span className="tabular-nums">{points} pts</span>
              </span>
            </div>
            <div className="swif-focus-card">
              <div className="swif-split-row">
                <div>
                  <strong className="tabular-nums">
                    {sizeMeta[size].label} Cold Coffee ({addons.length} add-ons) · ₹{afterBirthday}
                  </strong>
                  <span>
                    {birthdayApplied
                      ? '₹50 birthday offer applied to this cup'
                      : 'Eligible for ₹50 birthday week off'}
                  </span>
                </div>
                <button
                  type="button"
                  className="swif-btn-soft"
                  onClick={() => setPoints((p) => p + 10)}
                >
                  +10 Visit Pts
                </button>
              </div>
              <div className="swif-focus-actions">
                <button
                  type="button"
                  className={`swif-btn-primary ${birthdayApplied ? 'is-done' : ''}`}
                  onClick={() => setBirthdayApplied((v) => !v)}
                >
                  {birthdayApplied ? 'Birthday Offer Applied (-₹50)' : 'Apply Birthday -₹50'}
                </button>
              </div>
            </div>
          </div>
        )}

        {activeStep === 3 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>Happy Hour · 4:00 PM – 7:00 PM</strong>
              <strong className="tabular-nums">Final Bill: ₹{finalTotal}</strong>
            </div>
            <div className="swif-focus-card">
              <div className="swif-split-row">
                <div>
                  <strong className="tabular-nums">
                    {sizeMeta[size].label} Cold Coffee + {addons.length} add-ons
                    {birthdayApplied ? ' − ₹50 Birthday' : ''}
                  </strong>
                  <span>
                    {happyHour ? '20% Happy Hour applied to your cup' : 'Standard menu pricing'}
                  </span>
                </div>
              </div>
              <div className="swif-focus-actions">
                <button
                  type="button"
                  className={`swif-btn-primary ${happyHour ? 'is-done' : ''}`}
                  onClick={() => setHappyHour((v) => !v)}
                >
                  {happyHour ? '20% Discount Applied' : 'Apply Happy Hour (-20%)'}
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>

      <div className="swif-pos-foot">Live Demo · Try clicking inside</div>
    </div>
  );
}

function QsrPreview({ activeStep }) {
  const [tokens, setTokens] = useState([
    { num: 101, item: '2× Paneer Roll', price: 320, queue: 'Dine-in', status: 'Ready' },
    { num: 102, item: '1× Pav Bhaji', price: 130, queue: 'Takeaway', status: 'Preparing' },
    { num: 103, item: '1× Dal Bowl', price: 150, queue: 'Delivery', status: 'Preparing' },
  ]);
  const [query, setQuery] = useState('pa');
  const [queue, setQueue] = useState('All');
  const [feeMode, setFeeMode] = useState('flat');
  const [km, setKm] = useState(4);
  const [addedDish, setAddedDish] = useState(null);

  const matches = QSR_MENU.filter(
    (m) =>
      m.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      m.code.includes(query.trim().toLowerCase())
  );

  const issueToken = (itemName = '1× Masala Chai', itemPrice = 50) => {
    const nextNum = (tokens[tokens.length - 1]?.num || 100) + 1;
    const targetQueue = queue === 'All' ? 'Delivery' : queue;
    setTokens((prev) => [
      ...prev.slice(-2),
      { num: nextNum, item: itemName, price: itemPrice, queue: targetQueue, status: 'Preparing' },
    ]);
  };

  const toggleTokenStatus = (num) => {
    setTokens((prev) =>
      prev.map((t) =>
        t.num === num ? { ...t, status: t.status === 'Ready' ? 'Preparing' : 'Ready' } : t
      )
    );
  };

  const visibleTokens = queue === 'All' ? tokens : tokens.filter((t) => t.queue === queue);
  const deliveryFee = feeMode === 'flat' ? 30 : km * 10;
  const activeOrder = visibleTokens[visibleTokens.length - 1] || tokens[tokens.length - 1];

  return (
    <div className="swif-pos">
      <div className="swif-pos-bar">
        <div className="swif-pos-bar__left">
          <span className="swif-live-dot" aria-hidden="true" />
          <strong>RestroRaj Counter</strong>
        </div>
        <span className="swif-pos-bar__shift">Express Lane · Peak Rush</span>
      </div>

      <div className="swif-pos-stage">
        <div key={activeStep} className="swif-pos-enter">
        {activeStep === 0 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>Live Token Board</strong>
              <span className="swif-hint">Tap any token to mark Ready</span>
            </div>
            <div className="swif-focus-card">
              <div className="swif-addon-list">
                {tokens.map((t) => (
                  <button
                    key={t.num}
                    type="button"
                    className="swif-addon-row"
                    onClick={() => toggleTokenStatus(t.num)}
                  >
                    <span className="tabular-nums">
                      <strong>#{t.num}</strong> · {t.item} ({t.queue})
                    </span>
                    <span className="swif-status-line">
                      <span
                        className={`swif-dot ${
                          t.status === 'Ready' ? 'swif-dot--emerald' : 'swif-dot--amber'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{t.status}</span>
                    </span>
                  </button>
                ))}
              </div>
              <div className="swif-focus-actions">
                <button type="button" className="swif-btn-primary" onClick={() => issueToken()}>
                  <Plus size={14} aria-hidden="true" /> Issue Next Token
                </button>
              </div>
            </div>
          </div>
        )}

        {activeStep === 1 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>2-Letter Dish Search</strong>
              <span className="swif-hint">{matches.length} dishes found</span>
            </div>
            <div className="swif-focus-card">
              <div className="swif-search-input">
                <Search size={14} aria-hidden="true" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type 2 letters (pa, dt, bn)..."
                  aria-label="Search QSR dishes"
                />
              </div>
              <div className="swif-addon-list">
                {matches.slice(0, 2).map((m) => (
                  <div key={m.name} className="swif-ticket-row">
                    <span>
                      {m.name} · <strong className="tabular-nums">{m.price}</strong>
                    </span>
                    <button
                      type="button"
                      className="swif-btn-soft"
                      onClick={() => {
                        const numPrice = Number(m.price.replace(/[^0-9]/g, '')) || 150;
                        issueToken(`1× ${m.name}`, numPrice);
                        setAddedDish(m.name);
                      }}
                    >
                      {addedDish === m.name ? 'Token Issued ✓' : '+ Add to Queue'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeStep === 2 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>Counter Queues</strong>
              <span className="swif-hint">{visibleTokens.length} active orders</span>
            </div>
            <div className="swif-focus-card">
              <div className="swif-pill-group">
                {['All', 'Dine-in', 'Takeaway', 'Delivery'].map((q) => (
                  <button
                    key={q}
                    type="button"
                    className={`swif-toggle-pill ${queue === q ? 'is-active' : ''}`}
                    onClick={() => setQueue(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
              <div className="swif-addon-list">
                {visibleTokens.map((t) => (
                  <div key={t.num} className="swif-ticket-row">
                    <span className="tabular-nums">
                      <strong>#{t.num}</strong> · {t.item}
                    </span>
                    <span>{t.queue}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeStep === 3 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>
                Delivery Total · #{activeOrder.num} ({activeOrder.item})
              </strong>
              <strong className="tabular-nums">
                ₹{activeOrder.price + deliveryFee}
              </strong>
            </div>
            <div className="swif-focus-card">
              <div className="swif-ticket-items">
                <div className="swif-ticket-row">
                  <span>Order ({activeOrder.item})</span>
                  <span className="tabular-nums">₹{activeOrder.price}</span>
                </div>
                <div className="swif-ticket-row">
                  <span>Delivery Fee ({feeMode === 'flat' ? 'Fixed' : `${km} km`})</span>
                  <span className="tabular-nums">₹{deliveryFee}</span>
                </div>
              </div>
              <div className="swif-pill-group">
                <button
                  type="button"
                  className={`swif-toggle-pill ${feeMode === 'flat' ? 'is-active' : ''}`}
                  onClick={() => setFeeMode('flat')}
                >
                  Fixed ₹30
                </button>
                <button
                  type="button"
                  className={`swif-toggle-pill ${feeMode === 'km' ? 'is-active' : ''}`}
                  onClick={() => setFeeMode('km')}
                >
                  Per-km (₹10/km)
                </button>
              </div>
              {feeMode === 'km' && (
                <div className="swif-split-row">
                  <span className="tabular-nums">Distance: {km} km</span>
                  <div className="swif-pill-group">
                    <button
                      type="button"
                      className="swif-btn-soft"
                      onClick={() => setKm((k) => Math.max(1, k - 1))}
                    >
                      −1 km
                    </button>
                    <button
                      type="button"
                      className="swif-btn-soft"
                      onClick={() => setKm((k) => Math.min(15, k + 1))}
                    >
                      +1 km
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        </div>
      </div>

      <div className="swif-pos-foot">Live Demo · Try clicking inside</div>
    </div>
  );
}

function TiffinPreview({ activeStep }) {
  const [batch, setBatch] = useState('lunch');
  const [renewed, setRenewed] = useState(false);
  const [advancePaid, setAdvancePaid] = useState(10000);
  const [reminded, setReminded] = useState(false);
  const [dueCleared, setDueCleared] = useState(false);

  const batchLabel = batch === 'lunch' ? 'Lunch' : 'Dinner';
  const eventBalance = Math.max(0, 36000 - advancePaid);

  return (
    <div className="swif-pos">
      <div className="swif-pos-bar">
        <div className="swif-pos-bar__left">
          <span className="swif-live-dot" aria-hidden="true" />
          <strong>RestroRaj Tiffin POS</strong>
        </div>
        <span className="swif-pos-bar__shift">Kitchen Dispatch · Daily Plans</span>
      </div>

      <div className="swif-pos-stage">
        <div key={activeStep} className="swif-pos-enter">
        {activeStep === 0 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>Daily Kitchen Prep</strong>
              <span className="swif-hint">
                {batch === 'lunch' ? '11:30 AM dispatch' : '7:30 PM dispatch'}
              </span>
            </div>
            <div className="swif-focus-card">
              <div className="swif-pill-group">
                <button
                  type="button"
                  className={`swif-toggle-pill ${batch === 'lunch' ? 'is-active' : ''}`}
                  onClick={() => setBatch('lunch')}
                >
                  <Sun size={13} aria-hidden="true" /> Lunch Batch (48)
                </button>
                <button
                  type="button"
                  className={`swif-toggle-pill ${batch === 'dinner' ? 'is-active' : ''}`}
                  onClick={() => setBatch('dinner')}
                >
                  <Moon size={13} aria-hidden="true" /> Dinner Batch (52)
                </button>
              </div>
              <div className="swif-ticket-items">
                <div className="swif-ticket-row">
                  <span>{batch === 'lunch' ? 'Regular Veg Tiffins' : 'Light Dinner Tiffins'}</span>
                  <strong className="tabular-nums">
                    {batch === 'lunch' ? '38 boxes' : '40 boxes'}
                  </strong>
                </div>
                <div className="swif-ticket-row">
                  <span>Special / No-Onion Notes</span>
                  <strong className="tabular-nums">
                    {batch === 'lunch' ? '10 boxes' : '12 boxes'}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeStep === 1 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>{batchLabel} Monthly Subscribers</strong>
              <span className="swif-hint tabular-nums">
                {renewed ? '39 active' : '38 active'}
              </span>
            </div>
            <div className="swif-focus-card">
              <div className="swif-split-row">
                <div>
                  <strong>Kiran Shah · {batchLabel} Plan</strong>
                  <span>{renewed ? 'Renewed for next 30 days' : 'Expires in 3 days'}</span>
                </div>
                <button
                  type="button"
                  className={`swif-btn-primary ${renewed ? 'is-done' : ''}`}
                  onClick={() => setRenewed((v) => !v)}
                >
                  {renewed ? 'Renewed ✓' : `Renew ${batchLabel} Plan`}
                </button>
              </div>
            </div>
          </div>
        )}

        {activeStep === 2 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>
                Sharma Family Event · 120 {batchLabel} Plates
              </strong>
              <strong className="tabular-nums">Total: ₹36,000</strong>
            </div>
            <div className="swif-focus-card">
              <div className="swif-ticket-items">
                <div className="swif-ticket-row">
                  <span>Advance Received</span>
                  <strong className="tabular-nums">₹{advancePaid.toLocaleString('en-IN')}</strong>
                </div>
                <div className="swif-ticket-row">
                  <span>Balance Remaining</span>
                  <strong className="tabular-nums">₹{eventBalance.toLocaleString('en-IN')}</strong>
                </div>
              </div>
              <div className="swif-focus-actions">
                <button
                  type="button"
                  className="swif-btn-primary"
                  onClick={() => setAdvancePaid((a) => (a >= 36000 ? 10000 : a + 5000))}
                >
                  {advancePaid >= 36000 ? 'Reset Advance' : 'Record ₹5,000 Advance'}
                </button>
              </div>
            </div>
          </div>
        )}

        {activeStep === 3 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>Monthly Khata · Anil Verma ({batchLabel})</strong>
              <strong className="tabular-nums">{dueCleared ? '₹0 due' : '₹2,400 due'}</strong>
            </div>
            <div className="swif-focus-card">
              <div className="swif-split-row">
                <div>
                  <strong>{dueCleared ? 'Payment Settled' : '12 days overdue'}</strong>
                  <span>{reminded ? 'WhatsApp reminder sent' : 'Send reminder or mark paid'}</span>
                </div>
                <button
                  type="button"
                  className="swif-btn-soft"
                  onClick={() => setReminded((v) => !v)}
                >
                  <MessageCircle size={13} aria-hidden="true" />
                  {reminded ? 'Sent ✓' : 'WhatsApp'}
                </button>
              </div>
              <div className="swif-focus-actions">
                <button
                  type="button"
                  className={`swif-btn-primary ${dueCleared ? 'is-done' : ''}`}
                  onClick={() => setDueCleared((v) => !v)}
                >
                  {dueCleared ? 'Settled ✓' : 'Mark ₹2,400 Paid'}
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>

      <div className="swif-pos-foot">Live Demo · Try clicking inside</div>
    </div>
  );
}

function MultiBranchPreview({ activeStep }) {
  const [branches, setBranches] = useState(INITIAL_BRANCHES);
  const [selectedBranch, setSelectedBranch] = useState('navrangpura');
  const [hideHelperPrices, setHideHelperPrices] = useState(true);
  const [lastLog, setLastLog] = useState('Day close checked · 10:15 PM');

  const current = branches[selectedBranch];
  const totalSales = Object.values(branches).reduce((s, b) => s + b.sales, 0);
  const totalOrders = Object.values(branches).reduce((s, b) => s + b.orders, 0);

  const addSampleOrder = () => {
    setBranches((prev) => ({
      ...prev,
      [selectedBranch]: {
        ...prev[selectedBranch],
        sales: prev[selectedBranch].sales + 350,
        orders: prev[selectedBranch].orders + 1,
      },
    }));
    setLastLog(`+₹350 bill recorded at ${current.name}`);
  };

  const toggleHelperPrices = () => {
    setHideHelperPrices((prev) => {
      const next = !prev;
      setLastLog(
        next ? `${current.name}: Helpers hide prices` : `${current.name}: Helpers view prices`
      );
      return next;
    });
  };

  return (
    <div className="swif-pos">
      <div className="swif-pos-bar">
        <div className="swif-pos-bar__left">
          <span className="swif-live-dot" aria-hidden="true" />
          <strong>RestroRaj Branch POS</strong>
        </div>
        <span className="swif-pos-bar__shift">3 Connected Outlets · Live Sync</span>
      </div>

      <div className="swif-pos-stage">
        <div key={activeStep} className="swif-pos-enter">
        {activeStep === 0 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>All Branches Combined</strong>
              <strong className="tabular-nums">
                ₹{totalSales.toLocaleString('en-IN')} ({totalOrders} orders)
              </strong>
            </div>
            <div className="swif-focus-card">
              <div className="swif-addon-list">
                {Object.entries(branches).map(([key, b]) => (
                  <button
                    key={key}
                    type="button"
                    className={`swif-addon-row ${selectedBranch === key ? 'is-active' : ''}`}
                    onClick={() => setSelectedBranch(key)}
                  >
                    <span>{b.name}</span>
                    <strong className="tabular-nums">
                      ₹{b.sales.toLocaleString('en-IN')} · {b.orders} orders
                    </strong>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeStep === 1 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>Switch Outlet</strong>
              <span className="swif-hint">Viewing {current.name}</span>
            </div>
            <div className="swif-focus-card">
              <div className="swif-pill-group">
                {Object.entries(branches).map(([key, b]) => (
                  <button
                    key={key}
                    type="button"
                    className={`swif-toggle-pill tabular-nums ${
                      selectedBranch === key ? 'is-active' : ''
                    }`}
                    onClick={() => setSelectedBranch(key)}
                  >
                    {b.name} · ₹{b.sales.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeStep === 2 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>{current.name} · Setup &amp; Stock</strong>
              <strong className="tabular-nums">{current.orders} orders</strong>
            </div>
            <div className="swif-focus-card">
              <div className="swif-ticket-items">
                <div className="swif-ticket-row">
                  <span>Menu &amp; Stock</span>
                  <span>
                    {current.menuCount} · {current.stockNote}
                  </span>
                </div>
                <div className="swif-ticket-row">
                  <span>Staff on Shift</span>
                  <span>{current.staff}</span>
                </div>
              </div>
              <div className="swif-focus-actions">
                <button type="button" className="swif-btn-primary" onClick={addSampleOrder}>
                  + Record ₹350 Bill at {current.name}
                </button>
              </div>
            </div>
          </div>
        )}

        {activeStep === 3 && (
          <div className="swif-workflow">
            <div className="swif-workflow__top">
              <strong>Staff Permissions &amp; Log · {current.name}</strong>
              <span className="swif-status-line">
                <span className="swif-dot swif-dot--emerald" aria-hidden="true" />
                <span>Synced</span>
              </span>
            </div>
            <div className="swif-focus-card">
              <div className="swif-split-row">
                <div>
                  <strong>Helper Price Visibility ({current.name})</strong>
                  <span>
                    {hideHelperPrices
                      ? 'Helpers take orders without seeing prices'
                      : 'Helpers can view bill prices'}
                  </span>
                </div>
                <button type="button" className="swif-btn-soft" onClick={toggleHelperPrices}>
                  {hideHelperPrices ? 'Show Prices' : 'Hide Prices'}
                </button>
              </div>
              <div className="swif-divider" />
              <div className="swif-ticket-row">
                <span>Latest Activity</span>
                <span>{lastLog}</span>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>

      <div className="swif-pos-foot">Live Demo · Try clicking inside</div>
    </div>
  );
}

const BUSINESS_SECTIONS = [
  {
    id: 'restaurants',
    name: 'Restaurants',
    tag: 'Dine-In Floor',
    headline: 'Keep dinner rush moving without table chaos.',
    intro:
      'Give captains, waiters, and the kitchen one shared view of every table. Guests order faster while staff stay in full control of every KOT and split bill.',
    features: [
      { Icon: Utensils, label: 'Live Table Status', desc: 'See free, dining, ready, and help-called tables.' },
      { Icon: QrCode, label: 'Table QR Ordering', desc: 'Guests order on phone; waiter confirms before KOT.' },
      { Icon: GitMerge, label: 'Join & Split Tables', desc: 'Merge group tables anytime with one-tap Undo.' },
      { Icon: CalendarClock, label: 'Bookings & Split Bills', desc: 'Hold 8:30 PM bookings and split Cash, UPI & Card.' },
    ],
    Preview: RestaurantsPreview,
  },
  {
    id: 'cafes',
    name: 'Cafés',
    tag: 'Counter & Loyalty',
    headline: 'Fast cup sizes, add-ons, and regulars who return.',
    intro:
      'Ring up customised coffees in seconds without cluttering your menu. Reward repeat guests automatically with points, birthday offers, and happy hours.',
    features: [
      { Icon: CupSoda, label: 'Cup Size Pricing', desc: 'Small, Medium, and Large pricing on one item.' },
      { Icon: Sparkles, label: 'Extra Shot & Syrups', desc: '1-tap modifiers for espresso shots and milk swaps.' },
      { Icon: Gift, label: 'Loyalty & Celebrations', desc: 'Visit points plus birthday and anniversary offers.' },
      { Icon: Percent, label: 'Happy Hours & Coupons', desc: 'Scheduled afternoon discounts and promo codes.' },
    ],
    Preview: CafesPreview,
  },
  {
    id: 'qsr',
    name: 'QSR & Food Courts',
    tag: 'Express Counter',
    headline: 'Clear peak-hour queues in seconds, not minutes.',
    intro:
      'Built for high-speed counters where every second counts. Issue sequential tokens, search any dish in two keystrokes, and keep delivery fees automatic.',
    features: [
      { Icon: Hash, label: '1-Tap Token Numbers', desc: 'Print #101, #102 tokens and mark Ready in 1 tap.' },
      { Icon: Search, label: '2-Letter Dish Search', desc: 'Type 2–3 letters to pull up any dish immediately.' },
      { Icon: ShoppingBag, label: 'Separate Order Queues', desc: 'Keep Dine-in, Takeaway, and Delivery separated.' },
      { Icon: Truck, label: 'Delivery Fee Rules', desc: 'Use flat delivery fees or automatic ₹/km rates.' },
    ],
    Preview: QsrPreview,
  },
  {
    id: 'tiffin',
    name: 'Tiffin & Catering',
    tag: 'Batches & Khata',
    headline: 'Run daily tiffins and big events from one list.',
    intro:
      'Keep morning lunch and evening dinner prep completely separate. Track monthly subscribers, catering advances, and pending Khata dues effortlessly.',
    features: [
      { Icon: Sun, label: 'Lunch & Dinner Prep', desc: 'Separate kitchen prep counts for morning and evening.' },
      { Icon: PackageCheck, label: 'Monthly Tiffin Plans', desc: 'Track active subscribers and renew in 1 tap.' },
      { Icon: FileText, label: 'Party & Event Quotes', desc: 'Send catering estimates and record advance payments.' },
      { Icon: MessageCircle, label: 'Monthly Khata Dues', desc: 'Send WhatsApp reminders and mark balances paid.' },
    ],
    Preview: TiffinPreview,
  },
  {
    id: 'multi-branch',
    name: 'Multi-Branch',
    tag: 'All Outlets',
    headline: 'Every outlet separate. All your numbers together.',
    intro:
      'Manage two or ten outlets from a single owner login without mixing up their menus or stock. Compare live branch sales and control what staff see.',
    features: [
      { Icon: LayoutDashboard, label: 'One Owner Login', desc: 'Combined sales and order totals across all outlets.' },
      { Icon: ArrowLeftRight, label: 'Compare & Switch Fast', desc: 'Jump between outlets to inspect live numbers.' },
      { Icon: Boxes, label: 'Separate Menus & Stock', desc: 'Independent prices, inventory, and staff per shop.' },
      { Icon: ShieldCheck, label: 'Permissions & Log', desc: 'Limit helper price views with a live activity log.' },
    ],
    Preview: MultiBranchPreview,
  },
];

export function Businesses() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type');
  const [selectedSteps, setSelectedSteps] = useState({
    restaurants: 0,
    cafes: 0,
    qsr: 0,
    tiffin: 0,
    'multi-branch': 0,
  });

  useEffect(() => {
    document.title = 'Businesses | RestroRaj: Built for every food business';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'See how RestroRaj connects Restaurants, Cafés, QSR counters, Tiffin services, and Multi-Branch outlets on one shared offline billing and kitchen core.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  useEffect(() => {
    if (initialType && BUSINESS_SECTIONS.some((b) => b.id === initialType)) {
      const target = document.getElementById(`biz-${initialType}`);
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    }
  }, [initialType]);

  const selectStep = (bizId, idx) => {
    setSelectedSteps((prev) => ({ ...prev, [bizId]: idx }));
  };

  return (
    <div className="biz-page">
      {/* Compact Hero + Jump Bar */}
      <section className="biz-hero">
        <div className="container biz-hero__inner">
          <h1>One app that fits your shop.</h1>
          <p className="biz-hero__desc">
            Explore the live POS workflows built for Restaurants, Cafés, QSR counters, Tiffin
            services, and Multi-Branch owners.
          </p>
          <nav className="swif-tabs" aria-label="Jump to business type">
            {BUSINESS_SECTIONS.map(({ id, name }) => (
              <a key={id} href={`#biz-${id}`} className="swif-tab-pill">
                {name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Scrollable Alternating Side-by-Side Sections */}
      {BUSINESS_SECTIONS.map((biz, index) => {
        const PreviewComponent = biz.Preview;
        const isReversed = index % 2 === 1;
        const activeStep = selectedSteps[biz.id] ?? 0;

        return (
          <section
            key={biz.id}
            id={`biz-${biz.id}`}
            className={`swif-section ${isReversed ? 'swif-section--alt' : ''}`}
          >
            <div className={`container swif-split ${isReversed ? 'swif-split--reverse' : ''}`}>
              <div className="swif-story">
                <h2 className="swif-biz-title">{biz.name}</h2>
                <p className="swif-biz-subtitle">{biz.headline}</p>
                <p className="swif-story__intro">{biz.intro}</p>

                <span className="swif-tabs-hint">Try a workflow live</span>
                <div
                  className="swif-feature-tabs"
                  role="tablist"
                  aria-label={`${biz.name} workflows`}
                >
                  {biz.features.map(({ Icon, label, desc }, idx) => {
                    const isActive = activeStep === idx;
                    const ArrowIcon = isReversed ? ChevronLeft : ChevronRight;
                    return (
                      <button
                        key={label}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`swif-feature-tab ${
                          isReversed ? 'swif-feature-tab--reversed' : ''
                        } ${isActive ? 'is-active' : ''}`}
                        onClick={() => selectStep(biz.id, idx)}
                      >
                        <span className="swif-feature-tab__icon" aria-hidden="true">
                          <Icon size={16} />
                        </span>
                        <span className="swif-feature-tab__copy">
                          <strong>{label}</strong>
                          <span>{desc}</span>
                        </span>
                        <span className="swif-feature-tab__arrow" aria-hidden="true">
                          <ArrowIcon size={16} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="swif-dash-col">
                <PreviewComponent activeStep={activeStep} />
              </div>
            </div>
          </section>
        );
      })}

      {/* Included Core Strip */}
      <section className="biz-core-band">
        <div className="container biz-core-band__inner">
          <div className="biz-core-band__head">
            <span className="biz-core-band__label">Included for every shop</span>
            <p className="biz-core-band__sub">
              Every plan runs on the same offline-ready RestroRaj core.
            </p>
          </div>
          <div className="biz-core-grid">
            {SHARED_CORE.map(({ label, Icon }) => (
              <div key={label} className="biz-core-item">
                <span className="biz-core-item__icon" aria-hidden="true">
                  <Icon size={15} />
                </span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Free Demo"
        title="See RestroRaj configured for your shop."
        description="Send us a photo of your menu and we will walk through the exact setup for your counter."
      />
    </div>
  );
}
