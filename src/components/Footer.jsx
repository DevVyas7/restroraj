import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand-col">
            <Link to="/" aria-label="RestroRaj home">
              <BrandLogo variant="light" showTagline />
            </Link>
            <p className="site-footer__tagline">
              Run your restaurant like a king. Orders, kitchen, GST bills, stock, staff and khata
              in one app that keeps billing offline.
            </p>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Product</h3>
            <ul className="site-footer__list">
              <li>
                <Link to="/features">Features</Link>
              </li>
              <li>
                <Link to="/pricing">Pricing</Link>
              </li>
              <li>
                <Link to="/download">Download</Link>
              </li>
              <li>
                <Link to="/demo">Book a Free Demo</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Who It&apos;s For</h3>
            <ul className="site-footer__list">
              <li>
                <Link to="/restaurants">Restaurants</Link>
              </li>
              <li>
                <Link to="/cafes">Cafés</Link>
              </li>
              <li>
                <Link to="/qsr">QSR and Food Courts</Link>
              </li>
              <li>
                <Link to="/tiffin">Tiffin Services</Link>
              </li>
              <li>
                <Link to="/multi-branch">Multi-Branch</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Contact</h3>
            <ul className="site-footer__list site-footer__contact">
              <li>
                <MessageCircle size={15} aria-hidden="true" />
                <span>[WhatsApp Number Placeholder]</span>
              </li>
              <li>
                <Mail size={15} aria-hidden="true" />
                <span>[Email Address Placeholder]</span>
              </li>
              <li>
                <MapPin size={15} aria-hidden="true" />
                <span>[Office Address Placeholder]</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">© 2026 DeepQuantica. All rights reserved.</p>
          <ul className="site-footer__legal">
            <li>
              <Link to="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms">Terms of Service</Link>
            </li>
            <li>
              <Link to="/refunds">Refund Policy</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
