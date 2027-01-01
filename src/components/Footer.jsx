import React from 'react';
import { Link } from 'react-router-dom';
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
                <Link to="/demo">Book a Free Demo</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Who It&apos;s For</h3>
            <ul className="site-footer__list">
              <li>
                <Link to="/businesses?type=restaurants">Restaurants</Link>
              </li>
              <li>
                <Link to="/businesses?type=cafes">Cafés</Link>
              </li>
              <li>
                <Link to="/businesses?type=qsr">QSR and Food Courts</Link>
              </li>
              <li>
                <Link to="/businesses?type=tiffin">Tiffin Services</Link>
              </li>
              <li>
                <Link to="/businesses?type=multi-branch">Multi-Branch</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Get Started</h3>
            <ul className="site-footer__list">
              <li>
                <Link to="/demo">Request a walkthrough</Link>
              </li>
              <li>
                <Link to="/businesses">Explore by business type</Link>
              </li>
              <li>
                <Link to="/features">View all features</Link>
              </li>
              <li>
                <a
                  href="https://wa.me/918669999901"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: +91 86699 99901
                </a>
              </li>
              <li>
                <a href="mailto:contact@deepquantica.com">contact@deepquantica.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">© 2027 DeepQuantica. All rights reserved.</p>
          <ul className="site-footer__legal">
            <li>
              <Link to="/privacy">Privacy Policy</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
