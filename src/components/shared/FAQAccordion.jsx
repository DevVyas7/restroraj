import React, { useRef, useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import './FAQAccordion.css';

export function FAQAccordion({ items = [] }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);
  const triggerRefs = useRef([]);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (event, index) => {
    const count = items.length;
    if (!count) return;

    let nextIndex = null;
    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      triggerRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="faq-list" data-scroll-stagger>
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const triggerId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;
        return (
          <div key={item.id} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
            <button
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              id={triggerId}
              type="button"
              className="faq-item__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              <span className="faq-item__question">{item.question}</span>
              <span className="faq-item__icon" aria-hidden="true">
                {isOpen ? <Minus size={18} /> : <Plus size={18} />}
              </span>
            </button>
            {isOpen && (
              <div
                id={panelId}
                className="faq-item__panel"
                role="region"
                aria-labelledby={triggerId}
              >
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
