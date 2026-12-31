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
  { name: 'Aloo Tikki Chaat', code: 'at', price: '₹90' },
  { name: 'Butter Naan Combo', code: 'bn', price: '₹180' },
  { name: 'Chole Bhature', code: 'cb', price: '₹140' },
  { name: 'Cold Coffee', code: 'cc', price: '₹120' },
  { name: 'Dal Tadka Bowl', code: 'dt', price: '₹150' },
  { name: 'Gulab Jamun (2 pcs)', code: 'gj', price: '₹70' },
  { name: 'Hakka Noodles', code: 'hn', price: '₹170' },
  { name: 'Idli Sambar', code: 'is', price: '₹90' },
  { name: 'Jeera Rice Bowl', code: 'jr', price: '₹130' },
  { name: 'Kachori Plate', code: 'kp', price: '₹60' },
  { name: 'Masala Dosa', code: 'md', price: '₹130' },
  { name: 'Masala Chai', code: 'mc', price: '₹40' },
  { name: 'Paneer Tikka Roll', code: 'pt', price: '₹160' },
  { name: 'Pav Bhaji', code: 'pb', price: '₹130' },
  { name: 'Rajma Chawal', code: 'rc', price: '₹150' },
  { name: 'Samosa (2 pcs)', code: 'sm', price: '₹50' },
  { name: 'Veg Biryani', code: 'vb', price: '₹190' },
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

function RestaurantsPreview() {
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
  const seatCounts = {
    T1: 2,
    T2: 4,
    T3: 4,
    T4: 6,
    T5: 2,
    T6: 4,
  };

  const handleTableClick = (id) => {
    if (merged) return;
    setSelectedTable(id);
    setTableStatuses((prev) => {
      const current = prev[id] || 'Free';
      const next = statusCycle[(statusCycle.indexOf(current) + 1) % statusCycle.length];
      return { ...prev, [id]: next };
    });
  };

  const getDotClass = (status) => {
    if (status === 'Ready') return 'swif-dot--emerald';
    if (status === 'Dining' || status === 'Merged') return 'swif-dot--teal';
    if (status === 'Needs Help') return 'swif-dot--amber';
    return 'swif-dot--slate';
  };

  const partnerTable = selectedTable === 'T6' ? 'T5' : `T${Number(selectedTable.slice(1)) + 1}`;
  const mergePair =
    selectedTable === 'T6' ? ['T5', 'T6'] : [selectedTable, partnerTable];
  const mergedSeats = seatCounts[mergePair[0]] + seatCounts[mergePair[1]];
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

      <div className="swif-unified-body">
        <div className="swif-zone">
          <div className="swif-zone__head">
            <strong>Floor Map · Active: {selectedTable}</strong>
            <span className="swif-hint">Tap any table to select &amp; cycle status</span>
          </div>
          <div className="swif-floor-grid">
            {['T1', 'T2', 'T3', 'T4', 'T5', 'T6'].map((id) => {
              if (merged && id === mergePair[1]) {
                return null;
              }
              if (merged && id === mergePair[0]) {
                return (
                  <button
                    key={`${mergePair[0]}-${mergePair[1]}`}
                    type="button"
                    className="swif-floor-tile swif-floor-tile--merged is-active-tile"
                    onClick={() => setMerged(false)}
                  >
                    <div className="swif-floor-tile__top">
                      <strong className="tabular-nums">
                        {mergePair[0]} + {mergePair[1]}
                      </strong>
                      <span>{mergedSeats} seats</span>
                    </div>
                    <div className="swif-status-line">
                      <span className="swif-dot swif-dot--teal" aria-hidden="true" />
                      <span>Merged · Tap to split</span>
                    </div>
                  </button>
                );
              }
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
                    <span>{seatCounts[id]} seats</span>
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

        {/* Unified Action Bar for Selected Table */}
        <div className="swif-zone swif-zone--summary">
          <div className="swif-zone__head">
            <strong className="tabular-nums">
              {merged ? `${selectedTable} + ${partnerTable} (Merged)` : selectedTable} · Bill ₹
              {billTotal.toLocaleString('en-IN')}
            </strong>
            <span className="swif-hint tabular-nums">
              {splitLabel} · T6 {bookingSeated ? 'Seated' : '8:30 PM'}
            </span>
          </div>

          <div className="swif-pill-group">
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
                  <Check size={13} aria-hidden="true" /> QR KOT Sent
                </>
              ) : (
                'Confirm QR → KOT'
              )}
            </button>

            <button
              type="button"
              className="swif-btn-soft"
              onClick={() => setMerged((v) => !v)}
            >
              {merged ? (
                <>
                  <Undo2 size={13} aria-hidden="true" /> Undo Merge
                </>
              ) : (
                <>
                  <GitMerge size={13} aria-hidden="true" /> Merge {selectedTable}+{partnerTable}
                </>
              )}
            </button>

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
              {bookingSeated ? 'Reset T6' : 'Seat T6'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CafesPreview() {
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

      <div className="swif-unified-body">
        <div className="swif-zone">
          <div className="swif-zone__head">
            <strong>Cold Coffee · Size &amp; Add-ons</strong>
            <strong className="tabular-nums">
              {sizeMeta[size].label} · ₹{subtotal}
            </strong>
          </div>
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
          <div className="swif-pill-group">
            {[
              { id: 'shot', label: '+ Extra Shot ₹30' },
              { id: 'oat', label: '+ Oat Milk ₹40' },
              { id: 'syrup', label: '+ Vanilla Syrup ₹25' },
            ].map((a) => (
              <button
                key={a.id}
                type="button"
                className={`swif-toggle-pill ${addons.includes(a.id) ? 'is-active' : ''}`}
                onClick={() => toggleAddon(a.id)}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <div className="swif-zone swif-zone--summary">
          <div className="swif-zone__head">
            <strong>Riya Patel ({points} pts) · Offers</strong>
            <strong className="tabular-nums">Final Bill: ₹{finalTotal}</strong>
          </div>
          <div className="swif-pill-group">
            <button type="button" className="swif-btn-soft" onClick={() => setPoints((p) => p + 10)}>
              +10 Visit Pts
            </button>
            <button
              type="button"
              className={`swif-toggle-pill ${birthdayApplied ? 'is-active' : ''}`}
              onClick={() => setBirthdayApplied((v) => !v)}
            >
              {birthdayApplied ? 'Birthday -₹50 ✓' : 'Birthday -₹50'}
            </button>
            <button
              type="button"
              className={`swif-btn-primary ${happyHour ? 'is-done' : ''}`}
              onClick={() => setHappyHour((v) => !v)}
            >
              {happyHour ? '20% Happy Hour Active' : 'Apply Happy Hour (-20%)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function QsrPreview() {
  const [tokens, setTokens] = useState([
    { num: 101, item: '2× Paneer Roll', price: 320, queue: 'Dine-in', status: 'Ready' },
    { num: 102, item: '1× Pav Bhaji', price: 130, queue: 'Takeaway', status: 'Preparing' },
    { num: 103, item: '1× Dal Bowl', price: 150, queue: 'Delivery', status: 'Preparing' },
  ]);
  const [query, setQuery] = useState('pa');
  const [queue, setQueue] = useState('All');
  const [feeMode, setFeeMode] = useState('flat');
  const [km, setKm] = useState(4);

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

      <div className="swif-unified-body">
        <div className="swif-zone-grid">
          <div className="swif-zone">
            <div className="swif-zone__head">
              <strong>2-Letter Dish Search</strong>
              <span className="swif-hint">{matches.length} found</span>
            </div>
            <div className="swif-search-input">
              <Search size={13} aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type 2 letters (pa, dt)..."
                aria-label="Search QSR dishes"
              />
            </div>
            <div className="swif-addon-list">
              {matches.slice(0, 3).map((m) => (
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
                    }}
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="swif-zone">
            <div className="swif-zone__head">
              <strong>Tokens &amp; Queues</strong>
              <button type="button" className="swif-btn-primary" onClick={() => issueToken()}>
                <Plus size={12} aria-hidden="true" /> Token
              </button>
            </div>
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
                <button
                  key={t.num}
                  type="button"
                  className="swif-addon-row"
                  onClick={() => toggleTokenStatus(t.num)}
                >
                  <span className="tabular-nums">
                    <strong>#{t.num}</strong> · {t.item}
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
          </div>
        </div>

        <div className="swif-zone swif-zone--summary">
          <div className="swif-split-row">
            <div>
              <strong className="tabular-nums">
                #{activeOrder.num} ({activeOrder.item}) · Total ₹{activeOrder.price + deliveryFee}
              </strong>
              <span className="tabular-nums">
                Order ₹{activeOrder.price} + Delivery ₹{deliveryFee} (
                {feeMode === 'flat' ? 'Fixed' : `${km} km`})
              </span>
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
                ₹10/km
              </button>
              {feeMode === 'km' && (
                <button
                  type="button"
                  className="swif-btn-soft"
                  onClick={() => setKm((k) => (k >= 10 ? 1 : k + 1))}
                >
                  {km} km (+1)
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TiffinPreview() {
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

      <div className="swif-unified-body">
        <div className="swif-zone-grid">
          <div className="swif-zone">
            <div className="swif-zone__head">
              <strong>Daily Kitchen Prep</strong>
              <span className="swif-hint">{batch === 'lunch' ? '11:30 AM' : '7:30 PM'}</span>
            </div>
            <div className="swif-pill-group">
              <button
                type="button"
                className={`swif-toggle-pill ${batch === 'lunch' ? 'is-active' : ''}`}
                onClick={() => setBatch('lunch')}
              >
                <Sun size={12} aria-hidden="true" /> Lunch (48)
              </button>
              <button
                type="button"
                className={`swif-toggle-pill ${batch === 'dinner' ? 'is-active' : ''}`}
                onClick={() => setBatch('dinner')}
              >
                <Moon size={12} aria-hidden="true" /> Dinner (52)
              </button>
            </div>
            <span className="swif-mod-line tabular-nums">
              {batch === 'lunch' ? '38 Regular · 10 No-Onion' : '40 Light · 12 Special'}
            </span>
          </div>

          <div className="swif-zone">
            <div className="swif-zone__head">
              <strong>{batchLabel} Subscribers</strong>
              <span className="swif-hint tabular-nums">{renewed ? '39 active' : '38 active'}</span>
            </div>
            <span className="swif-mod-line">
              Kiran Shah · {renewed ? 'Renewed (30d)' : 'Expires in 3 days'}
            </span>
            <button
              type="button"
              className={`swif-btn-primary ${renewed ? 'is-done' : ''}`}
              onClick={() => setRenewed((v) => !v)}
            >
              {renewed ? 'Renewed ✓' : `Renew ${batchLabel} Plan`}
            </button>
          </div>
        </div>

        <div className="swif-zone-grid">
          <div className="swif-zone">
            <div className="swif-zone__head">
              <strong>Sharma Event · 120 {batchLabel}</strong>
              <strong className="tabular-nums">₹36,000</strong>
            </div>
            <span className="swif-mod-line tabular-nums">
              Adv: ₹{advancePaid.toLocaleString('en-IN')} · Bal: ₹
              {eventBalance.toLocaleString('en-IN')}
            </span>
            <button
              type="button"
              className="swif-btn-soft"
              onClick={() => setAdvancePaid((a) => (a >= 36000 ? 10000 : a + 5000))}
            >
              {advancePaid >= 36000 ? 'Reset Advance' : '+ ₹5,000 Advance'}
            </button>
          </div>

          <div className="swif-zone">
            <div className="swif-zone__head">
              <strong>Khata · Anil Verma</strong>
              <strong className="tabular-nums">{dueCleared ? '₹0 due' : '₹2,400'}</strong>
            </div>
            <div className="swif-pill-group">
              <button
                type="button"
                className={`swif-toggle-pill ${reminded ? 'is-active' : ''}`}
                onClick={() => setReminded((v) => !v)}
              >
                <MessageCircle size={12} aria-hidden="true" />
                {reminded ? 'Sent ✓' : 'WhatsApp'}
              </button>
              <button
                type="button"
                className={`swif-toggle-pill ${dueCleared ? 'is-active' : ''}`}
                onClick={() => setDueCleared((v) => !v)}
              >
                {dueCleared ? 'Paid ✓' : 'Mark Paid'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MultiBranchPreview() {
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

      <div className="swif-unified-body">
        <div className="swif-zone">
          <div className="swif-zone__head">
            <strong>All Outlets Combined</strong>
            <strong className="tabular-nums">
              ₹{totalSales.toLocaleString('en-IN')} ({totalOrders} orders)
            </strong>
          </div>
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

        <div className="swif-zone-grid">
          <div className="swif-zone">
            <div className="swif-zone__head">
              <strong>{current.name} · Stock &amp; Staff</strong>
              <span className="swif-hint tabular-nums">{current.orders} orders</span>
            </div>
            <span className="swif-mod-line">
              {current.menuCount} · {current.stockNote} · {current.staff}
            </span>
            <button type="button" className="swif-btn-primary" onClick={addSampleOrder}>
              + Record ₹350 Bill
            </button>
          </div>

          <div className="swif-zone">
            <div className="swif-zone__head">
              <strong>Permissions &amp; Log</strong>
              <button type="button" className="swif-btn-soft" onClick={toggleHelperPrices}>
                {hideHelperPrices ? 'Show Prices' : 'Hide Prices'}
              </button>
            </div>
            <span className="swif-mod-line">
              {hideHelperPrices ? 'Helpers: prices hidden' : 'Helpers: prices visible'}
            </span>
            <span className="swif-hint">{lastLog}</span>
          </div>
        </div>
      </div>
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

                <ul className="swif-static-features">
                  {biz.features.map(({ Icon, label, desc }) => (
                    <li key={label} className="swif-static-feature">
                      <span className="swif-static-feature__icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <div className="swif-static-feature__copy">
                        <strong>{label}</strong>
                        <span>{desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="swif-dash-col">
                <PreviewComponent />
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
