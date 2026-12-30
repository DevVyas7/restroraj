import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './HairlineList.css';

export function HairlineList({ items = [] }) {
  return (
    <ul className="hairline-list">
      {items.map((item) => {
        const content = (
          <>
            <div className="hairline-list__body">
              <strong className="hairline-list__title">{item.title}</strong>
              {item.desc && <span className="hairline-list__desc">{item.desc}</span>}
            </div>
            {item.to && (
              <span className="hairline-list__arrow" aria-hidden="true">
                <ArrowRight size={17} />
              </span>
            )}
          </>
        );

        return (
          <li key={item.title} className="hairline-list__item">
            {item.to ? (
              <Link to={item.to} className="hairline-list__link">
                {content}
              </Link>
            ) : (
              <div className="hairline-list__static">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
