import React, { useEffect, useRef, useState } from 'react';
import { Clock, ChefHat, ArrowRight, RotateCcw, Pause, Play } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './showcases.css';

const initialOrders = [
  { id: 'KOT #14', table: 'T3', station: 'Tandoor', items: ['2× Butter Naan', '1× Paneer Tikka'], mins: '06:20', col: 0 },
  { id: 'KOT #15', table: 'T7', station: 'Wok', items: ['1× Hakka Noodles', '1× Manchurian'], mins: '03:45', col: 1 },
  { id: 'KOT #16', table: 'Parcel', station: 'Mains', items: ['2× Dal Tadka', '4× Roti'], mins: '08:10', col: 2 },
  { id: 'KOT #17', table: 'T1', station: 'Drinks', items: ['2× Cold Coffee', '1× Fresh Lime'], mins: '01:15', col: 0 },
];

const columns = [
  { id: 0, title: 'Waiting', cls: 'wait' },
  { id: 1, title: 'Preparing', cls: 'prep' },
  { id: 2, title: 'Ready', cls: 'ready' },
];

export function KitchenBoardShowcase() {
  const reducedMotion = usePrefersReducedMotion();
  const [orders, setOrders] = useState(initialOrders);
  const [playing, setPlaying] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setPlaying(entry.isIntersecting),
      { threshold: 0.3 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [reducedMotion]);

  const advanceOne = () => {
    setOrders((prev) => {
      const idx = prev.findIndex((o) => o.col < 2);
      if (idx === -1) return initialOrders;
      return prev.map((o, i) => (i === idx ? { ...o, col: o.col + 1 } : o));
    });
  };

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(advanceOne, 2600);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div ref={ref} className="sc-shell" aria-label="Animated kitchen order board">
      <div className="sc-topbar sc-topbar--dark">
        <span className="sc-topbar__label">
          <ChefHat size={14} aria-hidden="true" />
          Kitchen Display System (KDS) · All Stations
        </span>
        <div className="sc-topbar__controls">
          <button
            type="button"
            className="sc-ctrl-btn sc-ctrl-btn--dark sc-ctrl-btn--text"
            onClick={advanceOne}
          >
            Advance Order <ArrowRight size={11} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="sc-ctrl-btn sc-ctrl-btn--dark"
            onClick={() => setOrders(initialOrders)}
            aria-label="Reset kitchen orders"
          >
            <RotateCcw size={12} />
          </button>
          <button
            type="button"
            className="sc-ctrl-btn sc-ctrl-btn--dark"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause kitchen board' : 'Play kitchen board'}
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
          </button>
        </div>
      </div>

      <div className="kds-board">
        {columns.map((col) => {
          const colOrders = orders.filter((o) => o.col === col.id);
          return (
            <div key={col.id} className="kds-col">
              <div className={`kds-col__head kds-col__head--${col.cls}`}>
                <span>{col.title}</span>
                <strong className="tabular-nums">{colOrders.length}</strong>
              </div>
              <div className="kds-col__cards">
                {colOrders.length === 0 ? (
                  <div className="kds-empty">No tickets</div>
                ) : (
                  colOrders.map((o) => (
                    <article key={`${o.id}-${o.col}`} className={`kds-card kds-card--${col.cls}`}>
                      <div className="kds-card__top">
                        <strong className="tabular-nums">{o.id} · {o.table}</strong>
                        <span className="kds-station">{o.station}</span>
                      </div>
                      <ul>
                        {o.items.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                      <div className="kds-card__foot">
                        <Clock size={11} aria-hidden="true" />
                        <span className="tabular-nums">{o.mins}</span>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="sc-footer-note">
        Staff-confirmed sample tickets cycle Waiting → Preparing → Ready · Illustrative KDS simulation
      </div>
    </div>
  );
}
