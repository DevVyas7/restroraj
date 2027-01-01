import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import {
  MessageCircle,
  Mail,
  AlertCircle,
  KeyRound,
} from 'lucide-react';
import { Button } from '../components/shared/Button';
import './Demo.css';

const BUSINESS_TYPE_MAP = {
  restaurant: 'Restaurant',
  restaurants: 'Restaurant',
  cafe: 'Café',
  cafes: 'Café',
  qsr: 'QSR / Food Court',
  tiffin: 'Tiffin & Catering',
  'multi-branch': 'Multi-Branch',
};

const initialForm = {
  fullName: '',
  restaurantName: '',
  phone: '',
  city: '',
  businessType: 'Restaurant',
  branches: '1',
  message: '',
  consent: false,
  website: '', // honeypot anti-spam field
};

function validateForm(values) {
  const errs = {};
  if (!values.fullName.trim()) {
    errs.fullName = 'Please enter your name.';
  }
  if (!values.restaurantName.trim()) {
    errs.restaurantName = 'Please enter your restaurant or business name.';
  }
  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errs.phone = 'Please enter your phone number.';
  } else if (digits.length < 10) {
    errs.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (!values.city.trim()) {
    errs.city = 'Please enter your city.';
  }
  if (!values.consent) {
    errs.consent = 'Please confirm you agree to be contacted regarding this demo request.';
  }
  return errs;
}

export function Demo() {
  const [searchParams] = useSearchParams();
  const pageRef = useRef(null);
  const typeParam = (searchParams.get('type') || '').toLowerCase();
  const prefilledType = BUSINESS_TYPE_MAP[typeParam] || 'Restaurant';
  const [form, setForm] = useState(() => ({
    ...initialForm,
    businessType: prefilledType,
    branches: typeParam === 'multi-branch' ? '2-5' : initialForm.branches,
  }));
  const [errors, setErrors] = useState({});
  const [notConfiguredNotice, setNotConfiguredNotice] = useState(false);

  useEffect(() => {
    if (BUSINESS_TYPE_MAP[typeParam]) {
      setForm((prev) => ({
        ...prev,
        businessType: BUSINESS_TYPE_MAP[typeParam],
        branches: typeParam === 'multi-branch' && prev.branches === '1' ? '2-5' : prev.branches,
      }));
    }
  }, [typeParam]);

  useEffect(() => {
    document.title = 'Book a Free Demo | RestroRaj: Contact & Demo Enquiry';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Book a free RestroRaj demo. Send a photo of your menu and see how it works for your restaurant. Enquiry form, phone and WhatsApp contact placeholders.'
      );
    }

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.demo-hero__inner > *', {
          y: 14,
          opacity: 0,
          duration: 0.44,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.demo-enquiry__grid > *', {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          delay: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      }, pageRef);
      return () => ctx.revert();
    });

    return () => {
      mm.revert();
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (notConfiguredNotice) {
      setNotConfiguredNotice(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.website.trim() !== '') {
      return;
    }
    const nextErrors = validateForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setNotConfiguredNotice(false);
      const firstErrorKey = Object.keys(nextErrors)[0];
      const field = document.getElementById(`demo-${firstErrorKey}`);
      if (field) field.focus();
      return;
    }
    setErrors({});
    // Lead destination ([EMAIL OR SHEET]) is unconfirmed — never show a fake success state.
    setNotConfiguredNotice(true);
  };

  return (
    <div ref={pageRef} className="demo-page">
      {/* Simple Demo Hero */}
      <section className="demo-hero section--dark">
        <div className="container demo-hero__inner">
          <h1>See RestroRaj with your own menu.</h1>
          <p className="demo-hero__desc">
            Request a free walkthrough of RestroRaj tailored to your restaurant. Send your details
            below or reach out directly via phone or WhatsApp once contact details are active.
          </p>
        </div>
      </section>

      {/* Main Focus: Enquiry Form + Direct Contact */}
      <section className="section section--surface demo-main" id="demo-enquiry">
        <div className="container demo-enquiry__grid">
          <div className="demo-form-card">
            <div className="demo-form-card__head">
              <h2>Request a free demo</h2>
              <p>
                Fill in your details below. Lead submission will activate once the client confirms
                the destination (<code>[EMAIL OR SHEET]</code>).
              </p>
            </div>

            <form className="demo-form" onSubmit={handleSubmit} noValidate>
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="demo-website">Website</label>
                <input
                  id="demo-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="demo-form__row">
                <div className="demo-field">
                  <label htmlFor="demo-fullName">
                    Full Name <span className="demo-req">*</span>
                  </label>
                  <input
                    id="demo-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                  />
                  {errors.fullName && (
                    <span id="err-fullName" className="demo-error" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="demo-field">
                  <label htmlFor="demo-restaurantName">
                    Restaurant Name <span className="demo-req">*</span>
                  </label>
                  <input
                    id="demo-restaurantName"
                    name="restaurantName"
                    type="text"
                    autoComplete="organization"
                    value={form.restaurantName}
                    onChange={handleChange}
                    placeholder="Restaurant / café / tiffin name"
                    aria-invalid={Boolean(errors.restaurantName)}
                    aria-describedby={errors.restaurantName ? 'err-restaurantName' : undefined}
                  />
                  {errors.restaurantName && (
                    <span id="err-restaurantName" className="demo-error" role="alert">
                      {errors.restaurantName}
                    </span>
                  )}
                </div>
              </div>

              <div className="demo-form__row">
                <div className="demo-field">
                  <label htmlFor="demo-phone">
                    Phone Number <span className="demo-req">*</span>
                  </label>
                  <input
                    id="demo-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                  />
                  {errors.phone && (
                    <span id="err-phone" className="demo-error" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="demo-field">
                  <label htmlFor="demo-city">
                    City <span className="demo-req">*</span>
                  </label>
                  <input
                    id="demo-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Your city"
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'err-city' : undefined}
                  />
                  {errors.city && (
                    <span id="err-city" className="demo-error" role="alert">
                      {errors.city}
                    </span>
                  )}
                </div>
              </div>

              <div className="demo-form__row">
                <div className="demo-field">
                  <label htmlFor="demo-businessType">Business Type</label>
                  <select
                    id="demo-businessType"
                    name="businessType"
                    value={form.businessType}
                    onChange={handleChange}
                  >
                    <option value="Restaurant">Restaurant</option>
                    <option value="Café">Café</option>
                    <option value="QSR / Food Court">QSR / Food Court</option>
                    <option value="Tiffin & Catering">Tiffin &amp; Catering</option>
                    <option value="Multi-Branch">Multi-Branch</option>
                  </select>
                </div>

                <div className="demo-field">
                  <label htmlFor="demo-branches">Number of Branches</label>
                  <select
                    id="demo-branches"
                    name="branches"
                    value={form.branches}
                    onChange={handleChange}
                  >
                    <option value="1">1 branch</option>
                    <option value="2-5">2 to 5 branches</option>
                    <option value="6-10">6 to 10 branches</option>
                    <option value="10+">More than 10 branches</option>
                  </select>
                </div>
              </div>

              <div className="demo-field">
                <label htmlFor="demo-message">Message (optional)</label>
                <textarea
                  id="demo-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share your business type, menu language, printer setup, or questions..."
                />
              </div>

              <div className="demo-consent">
                <input
                  id="demo-consent"
                  name="consent"
                  type="checkbox"
                  checked={form.consent}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? 'err-consent' : undefined}
                />
                <label htmlFor="demo-consent">
                  I agree to be contacted about a RestroRaj demo and have reviewed the{' '}
                  <Link to="/privacy">Privacy Policy</Link>. <span className="demo-req">*</span>
                </label>
              </div>
              {errors.consent && (
                <span id="err-consent" className="demo-error" role="alert">
                  {errors.consent}
                </span>
              )}

              {notConfiguredNotice && (
                <div className="demo-notice" role="status" aria-live="polite">
                  <AlertCircle size={18} aria-hidden="true" />
                  <div>
                    <strong>Form validation passed: no enquiry was sent.</strong>
                    <p>
                      A live lead destination (<code>[EMAIL OR SHEET]</code>) has not been
                      connected yet. Lead collection stays inactive until the destination and
                      approved privacy policy are configured.
                    </p>
                  </div>
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" fullWidth>
                Send demo request
              </Button>
            </form>
          </div>

          <aside className="demo-side" id="direct-contact">
            <div className="demo-contact-card" id="whatsapp">
              <span className="eyebrow">Direct Contact</span>
              <h2>WhatsApp &amp; Email</h2>
              <p className="demo-contact-card__desc">
                Reach out to the DeepQuantica team directly for a live demo or pricing details.
              </p>

              <ul className="demo-contact-list">
                <li>
                  <span className="demo-contact-icon" aria-hidden="true">
                    <MessageCircle size={17} />
                  </span>
                  <div>
                    <strong>WhatsApp</strong>
                    <a
                      href="https://wa.me/918669999901"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      +91 86699 99901
                    </a>
                  </div>
                </li>
                <li>
                  <span className="demo-contact-icon" aria-hidden="true">
                    <Mail size={17} />
                  </span>
                  <div>
                    <strong>Email Address</strong>
                    <a href="mailto:contact@deepquantica.com">contact@deepquantica.com</a>
                  </div>
                </li>
              </ul>

              <Button
                href="https://wa.me/918669999901"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                fullWidth
              >
                <MessageCircle size={17} aria-hidden="true" />
                Chat on WhatsApp
              </Button>
            </div>

            <div className="demo-info-card">
              <KeyRound size={17} aria-hidden="true" />
              <div>
                <strong>No public sign-up</strong>
                <p>
                  After the demo, we create your account and share an activation key.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
