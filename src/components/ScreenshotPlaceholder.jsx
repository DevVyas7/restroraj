import React from 'react';
import { Monitor } from 'lucide-react';
import './ScreenshotPlaceholder.css';

export function ScreenshotPlaceholder({
  label = 'Application Screenshot Placeholder',
  caption = 'Replace with actual product capture.',
  aspect = '16 / 10',
  theme = 'light',
}) {
  return (
    <div
      className={`screenshot-placeholder screenshot-placeholder--${theme}`}
      style={{ aspectRatio: aspect }}
    >
      <div className="screenshot-placeholder__inner">
        <span className="screenshot-placeholder__icon" aria-hidden="true">
          <Monitor size={24} />
        </span>
        <strong className="screenshot-placeholder__label">{label}</strong>
        <span className="screenshot-placeholder__caption">{caption}</span>
      </div>
    </div>
  );
}
