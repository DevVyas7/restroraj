import { Check } from 'lucide-react';
import './FoodStreet.css';

function ShopArtwork({ id }) {
  if (id === 'restaurants') {
    return (
      <svg viewBox="0 0 180 124" className="fstreet-svg" aria-hidden="true">
        {/* Commercial top sign */}
        <rect x="44" y="6" width="92" height="16" rx="4" className="fs-sign" />
        <path d="M80 18 C80 10, 100 10, 100 18 Z" className="fs-accent-fill" />
        {/* Main facade */}
        <rect x="20" y="22" width="140" height="82" rx="3" className="fs-wall" />
        {/* Striped awning */}
        <rect x="14" y="30" width="152" height="15" rx="3" className="fs-awning-dark" />
        {[24, 52, 80, 108, 136].map((sx) => (
          <rect key={sx} x={sx} y="30" width="14" height="15" className="fs-awning-light" />
        ))}
        {/* Dining window */}
        <rect x="30" y="52" width="76" height="40" rx="3" className="fs-window" />
        {/* Hanging lamps + table inside window */}
        <line x1="52" y1="52" x2="52" y2="62" className="fs-lamp-cord" />
        <circle cx="52" cy="64" r="4" className="fs-lamp-bulb" />
        <line x1="84" y1="52" x2="84" y2="62" className="fs-lamp-cord" />
        <circle cx="84" cy="64" r="4" className="fs-lamp-bulb" />
        <line x1="48" y1="80" x2="88" y2="80" className="fs-interior" />
        <line x1="68" y1="80" x2="68" y2="92" className="fs-interior" />
        {/* Double doors */}
        <rect x="114" y="52" width="36" height="52" rx="2" className="fs-door" />
        <line x1="132" y1="52" x2="132" y2="104" className="fs-door-split" />
      </svg>
    );
  }

  if (id === 'cafes') {
    return (
      <svg viewBox="0 0 180 124" className="fstreet-svg" aria-hidden="true">
        {/* Cup sign on roof */}
        <polygon points="74,6 106,6 102,26 78,26" className="fs-accent-fill" />
        <rect x="70" y="2" width="40" height="5" rx="2" className="fs-sign" />
        {/* Main cafe facade */}
        <rect x="22" y="26" width="136" height="78" rx="4" className="fs-wall" />
        {/* Canopy */}
        <rect x="16" y="34" width="148" height="12" rx="3" className="fs-awning-dark" />
        {/* Large warm cafe window */}
        <rect x="32" y="54" width="70" height="38" rx="3" className="fs-window" />
        <circle cx="67" cy="70" r="8" className="fs-lamp-bulb" />
        {/* Door */}
        <rect x="112" y="54" width="34" height="50" rx="2" className="fs-door" />
      </svg>
    );
  }

  if (id === 'qsr') {
    return (
      <svg viewBox="0 0 180 124" className="fstreet-svg" aria-hidden="true">
        {/* Token board on top */}
        <rect x="36" y="8" width="108" height="22" rx="5" className="fs-sign" />
        <text x="90" y="23" textAnchor="middle" fontSize="12" fontWeight="700" className="fs-board-text">
          NOW #101
        </text>
        {/* QSR Counter booth */}
        <rect x="20" y="30" width="140" height="74" rx="4" className="fs-wall" />
        {/* Open serving window */}
        <rect x="32" y="42" width="116" height="36" rx="4" className="fs-window" />
        {/* Counter ledge */}
        <rect x="26" y="76" width="128" height="8" rx="3" className="fs-accent-fill" />
        {/* Small token printer */}
        <rect x="44" y="60" width="28" height="16" rx="3" className="fs-door" />
      </svg>
    );
  }

  if (id === 'tiffin') {
    return (
      <svg viewBox="0 0 180 124" className="fstreet-svg" aria-hidden="true">
        {/* Kitchen dispatch facade */}
        <rect x="18" y="22" width="102" height="82" rx="4" className="fs-wall" />
        <rect x="14" y="20" width="110" height="12" rx="3" className="fs-awning-dark" />
        {/* Warm kitchen window with stacked tiffin boxes */}
        <rect x="28" y="42" width="82" height="42" rx="3" className="fs-window" />
        <rect x="48" y="50" width="42" height="9" rx="3" className="fs-accent-fill" />
        <rect x="48" y="60" width="42" height="9" rx="3" className="fs-door" />
        <rect x="48" y="70" width="42" height="9" rx="3" className="fs-accent-fill" />
        {/* Delivery motorcycle beside shop */}
        <circle cx="136" cy="96" r="8" className="fs-wheel" />
        <circle cx="162" cy="96" r="8" className="fs-wheel" />
        <rect x="128" y="72" width="16" height="12" rx="2.5" className="fs-lamp-bulb" />
        <line x1="142" y1="86" x2="162" y2="96" className="fs-interior" />
      </svg>
    );
  }

  // multi-branch: three joined shops
  return (
    <svg viewBox="0 0 180 124" className="fstreet-svg" aria-hidden="true">
      {[12, 66, 120].map((sx, idx) => (
        <g key={sx}>
          <rect x={sx} y="30" width="48" height="74" rx="3" className="fs-wall" />
          <rect x={sx - 2} y="24" width="52" height="11" rx="2" className={idx === 1 ? 'fs-awning-dark' : 'fs-accent-fill'} />
          <rect x={sx + 8} y="44" width="32" height="22" rx="2" className="fs-window" />
          <rect x={sx + 16} y="74" width="16" height="30" rx="1.5" className="fs-door" />
        </g>
      ))}
    </svg>
  );
}

export function FoodStreet({ businesses, selectedId, onSelect }) {
  return (
    <section id="food-street" className="fstreet-section">
      <div className="container">
        <div className="fstreet-head">
          <h2>Which one is yours?</h2>
          <p>Tap your shop on the street to see how RestroRaj fits your workflow.</p>
        </div>

        <div className="fstreet-block">
          <div className="fstreet-grid" role="list" aria-label="Business types">
            {businesses.map((biz, idx) => {
              const isSelected = selectedId === biz.id;
              return (
                <div
                  key={biz.id}
                  role="listitem"
                  className={`fstreet-slot ${idx === 4 ? 'fstreet-slot--fifth' : ''}`}
                >
                  <button
                    type="button"
                    className={`fstreet-shop ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => onSelect?.(biz)}
                    aria-pressed={isSelected}
                  >
                    {isSelected && (
                      <span className="fstreet-selected-pill">
                        <Check size={12} aria-hidden="true" />
                        <span>Selected</span>
                      </span>
                    )}
                    <div className="fstreet-art">
                      <ShopArtwork id={biz.id} />
                    </div>
                    <div className="fstreet-board">
                      <strong>{biz.name}</strong>
                      <span>{biz.oneLine}</span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
          <div className="fstreet-pavement" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
