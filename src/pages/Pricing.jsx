import React, { useEffect } from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import { Button } from '../components/shared/Button';
import './Pricing.css';

export function Pricing() {
  useEffect(() => {
    document.title = 'Pricing | RestroRaj: Contact us for pricing';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Contact RestroRaj on WhatsApp or email to know plans and pricing for your restaurant.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  return (
    <div className="pricing-page">
      <section className="section pricing-simple">
        <div className="container">
          <div className="pricing-simple__card">
            <h1>Contact us for pricing.</h1>
            <p className="pricing-simple__desc">
              Message us on WhatsApp or send an email to know the right plan and pricing for your
              restaurant.
            </p>
            <div className="pricing-simple__actions">
              <Button
                href="https://wa.me/918669999901"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Chat on WhatsApp
              </Button>
              <Button href="mailto:contact@deepquantica.com" variant="secondary" size="lg">
                <Mail size={18} aria-hidden="true" />
                contact@deepquantica.com
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
