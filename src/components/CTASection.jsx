import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from './Button';
import './CTASection.css';

export function CTASection({
  eyebrow = 'Free Personalized Walkthrough',
  title = 'See RestroRaj with your own menu.',
  description = 'We will walk through tables, kitchen tickets, GST billing, stock, and khata using your real items so you can judge if it fits your floor.',
  primaryLabel = 'Book a Free Demo',
  primaryTo = '/demo',
  secondaryLabel = 'Chat on WhatsApp',
  secondaryTo = '/demo#whatsapp',
}) {
  return (
    <section className="cta-section section--dark">
      <div className="container">
        <div className="cta-box">
          <div className="cta-box__content">
            {eyebrow && <span className="eyebrow eyebrow--dark">{eyebrow}</span>}
            <h2 className="cta-box__title">{title}</h2>
            {description && <p className="cta-box__desc">{description}</p>}
          </div>
          <div className="cta-box__actions">
            <Button to={primaryTo} variant="mint" size="lg">
              {primaryLabel}
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
            {secondaryLabel && (
              <Button to={secondaryTo} variant="outline-dark" size="lg">
                <MessageCircle size={17} aria-hidden="true" />
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
