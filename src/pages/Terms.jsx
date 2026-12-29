import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import './Terms.css';

const sections = [
  {
    id: 'introduction',
    title: '1. Introduction and Acceptance',
    body: [
      'This Terms & Conditions draft outlines the proposed terms governing access to the RestroRaj website ([DOMAIN]) and software offered by [LEGAL ENTITY NAME] (DeepQuantica).',
      'Status: DRAFT — Pending Owner/Legal Approval. Bracketed items must be confirmed and approved by legal counsel before publishing or onboarding paying customers.',
    ],
  },
  {
    id: 'about',
    title: '2. About RestroRaj',
    body: [
      'RestroRaj is a restaurant billing (POS) and back-office software product developed by DeepQuantica ([LEGAL ENTITY NAME], [REGISTERED ADDRESS]).',
    ],
  },
  {
    id: 'eligibility',
    title: '3. Eligibility and Account Access',
    body: [
      '[CONFIRM ELIGIBILITY & AUTHORISED USE] — Owner/legal must specify who may request a demo, hold an account, or use RestroRaj on behalf of a business.',
    ],
  },
  {
    id: 'demo-activation',
    title: '4. Demo and Account Activation',
    body: [
      'There is no public self-serve sign-up on this website. Accounts are created by the team following a demo and provided with an activation key.',
      '[CONFIRM ACTIVATION & KEY TERMS] — Owner/legal must define conditions applicable to activation keys, demo sessions, and any trial arrangement.',
    ],
  },
  {
    id: 'user-responsibilities',
    title: '5. User Responsibilities',
    body: [
      '[CONFIRM USER OBLIGATIONS] — Owner/legal should confirm rules for accurate account information, protecting login credentials and two-step login settings, assigning staff role permissions, and lawful business use.',
    ],
  },
  {
    id: 'restaurant-data',
    title: '6. Restaurant Data and Business Records',
    body: [
      '[CONFIRM DATA OWNERSHIP & TAX RESPONSIBILITY] — Owner/legal must confirm ownership, export rights, and the restaurant’s responsibility to verify bills, tax settings (including CGST/SGST), and statutory compliance with a qualified accountant.',
    ],
  },
  {
    id: 'features-availability',
    title: '7. Software Features and Availability',
    body: [
      'Published product descriptions are for general information. Features, supported platforms, and release schedules are subject to confirmation.',
      '[CONFIRM FEATURE SCOPE & SLA] — No service-level agreement (SLA) or uptime commitment is stated here pending legal approval.',
    ],
  },
  {
    id: 'offline-internet',
    title: '8. Internet Connectivity and Offline Operations',
    body: [
      'Daily billing work (orders, bills, printing, payments, and khata) is designed to run offline on the device. Certain capabilities (such as guest QR orders, merging tables, reservations, part payments, staff shifts, and day close) require an internet connection.',
      '[CONFIRM SYNC & CONNECTIVITY TERMS] — Owner/legal must approve operational terms for offline sync behaviour and network outages.',
    ],
  },
  {
    id: 'payments-plans',
    title: '9. Payments, Plans and Pricing',
    body: [
      '[CONFIRM PLANS, PRICES & PAYMENT TERMS] — Confirmed plan names, pricing, billing periods, branch limits, taxes, renewals, and add-on pricing (such as AI recipe suggestions, listed as a paid add-on) must be inserted here once finalised.',
    ],
  },
  {
    id: 'third-party',
    title: '10. Third-Party Services and Integrations',
    body: [
      '[CONFIRM THIRD-PARTY TERMS] — Any third-party tools, hosting services, printer ecosystems, or linked messaging platforms (such as WhatsApp PDF sending via a linked Windows PC) remain subject to their respective terms.',
    ],
  },
  {
    id: 'intellectual-property',
    title: '11. Intellectual Property',
    body: [
      '[CONFIRM IP CLAUSE] — Owner/legal must insert approved terms covering ownership of the RestroRaj name, logo, software, website content, and restrictions on copying or redistribution.',
    ],
  },
  {
    id: 'service-changes',
    title: '12. Service Changes and Updates',
    body: [
      '[CONFIRM UPDATE & MODIFICATION POLICY] — Owner/legal must specify how product updates, changes, or discontinued features are communicated.',
    ],
  },
  {
    id: 'termination',
    title: '13. Suspension and Termination',
    body: [
      '[CONFIRM SUSPENSION & CANCELLATION RULES] — Owner/legal must define grounds for suspension, account closure, and data access after termination.',
    ],
  },
  {
    id: 'disclaimers',
    title: '14. Disclaimers and Limitations',
    body: [
      '[CONFIRM WARRANTY DISCLAIMERS] — Owner/legal must insert legally reviewed disclaimer language. No warranty commitment is made by this draft.',
    ],
  },
  {
    id: 'liability',
    title: '15. Limitation of Liability',
    body: [
      '[CONFIRM LIABILITY LIMITS] — Owner/legal must draft and approve applicable liability limitations under Indian law.',
    ],
  },
  {
    id: 'changes',
    title: '16. Changes to These Terms',
    body: [
      '[CONFIRM NOTICE & AMENDMENT PROCESS] — Owner/legal must specify how updates to these Terms will be announced and reflected via the effective date above.',
    ],
  },
  {
    id: 'governing-law',
    title: '17. Governing Law and Jurisdiction',
    body: [
      '[GOVERNING JURISDICTION — CONFIRM WITH LEGAL COUNSEL]',
    ],
  },
  {
    id: 'contact',
    title: '18. Contact Information',
    body: [
      'Legal Entity: [LEGAL ENTITY NAME] (DeepQuantica / RestroRaj)',
      'Registered Address: [REGISTERED ADDRESS]',
      'Support Email: [SUPPORT EMAIL]',
      'Support Phone: [SUPPORT PHONE]',
      'Website: [DOMAIN]',
    ],
  },
];

export function Terms() {
  useEffect(() => {
    document.title = 'Terms & Conditions (Draft) — RestroRaj | DeepQuantica';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Draft Terms & Conditions placeholder for the RestroRaj website and software by DeepQuantica. Pending owner and legal approval.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  return (
    <div className="privacy-page">
      <header className="privacy-header">
        <div className="container privacy-header__inner">
          <span className="eyebrow">Legal · Draft Placeholder</span>
          <h1>Terms &amp; Conditions</h1>
          <p className="privacy-header__lead">
            A structured Terms &amp; Conditions draft for RestroRaj. Every bracketed placeholder
            must be reviewed, completed, and approved by the owner and legal counsel before launch.
          </p>
          <p className="privacy-header__meta">
            <span>Effective Date: <strong>[EFFECTIVE DATE]</strong></span>
            <span aria-hidden="true">·</span>
            <span>Last Updated: <strong>[LAST UPDATED DATE]</strong></span>
          </p>
        </div>
      </header>

      <section className="section section--surface privacy-body-section">
        <div className="container privacy-layout">
          <nav className="privacy-toc" aria-label="Terms & Conditions sections">
            <span className="privacy-toc__title">On this page</span>
            <ul>
              {sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`}>{sec.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="privacy-doc">
            <div className="privacy-draft-banner" role="note">
              <AlertCircle size={18} aria-hidden="true" />
              <div>
                <strong>Draft — Pending Owner/Legal Approval</strong>
                <p>
                  This document is a placeholder template and does not constitute approved legal
                  terms, warranties, or legal advice.
                </p>
              </div>
            </div>

            {sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="privacy-section">
                <h2>{sec.title}</h2>
                {sec.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </section>
            ))}

            <div className="privacy-doc__footer">
              <Link to="/" className="privacy-back-link">
                Return to Home
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
