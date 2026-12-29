import React from 'react';
import './SectionHeading.css';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  return (
    <div
      className={`section-heading section-heading--${align} section-heading--${theme} ${className}`}
    >
      {eyebrow && (
        <span className={`eyebrow ${theme === 'dark' ? 'eyebrow--dark' : ''}`}>{eyebrow}</span>
      )}
      <h2 className="section-heading__title">{title}</h2>
      {description && <p className="section-heading__desc">{description}</p>}
    </div>
  );
}
