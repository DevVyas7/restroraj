import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/shared/Button';

export function PendingReview({ title = 'Page Ready for Next Phase' }) {
  useEffect(() => {
    document.title = `${title} | RestroRaj`;
  }, [title]);

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
        <span className="eyebrow" style={{ marginBottom: '12px' }}>
          Preview Notice
        </span>
        <h1 style={{ marginBottom: '16px', fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}>{title}</h1>
        <p style={{ marginBottom: '28px', fontSize: '1.0625rem' }}>
          This route is wired up and waiting for homepage design approval before its full layout is
          built.
        </p>
        <Button to="/" variant="primary">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Home
        </Button>
      </div>
    </section>
  );
}
