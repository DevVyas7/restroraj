import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import './Privacy.css';

const sections = [
  {
    id: 'introduction',
    title: '1. Introduction',
    body: [
      'This Privacy Policy draft outlines the structure for how DeepQuantica ("we", "us") will describe information handling for the RestroRaj marketing website ([DOMAIN]).',
      'Status: DRAFT placeholder pending owner and legal review. Approved legal text must replace all bracketed items before collecting live enquiries or publishing this website.',
    ],
  },
  {
    id: 'information-collected',
    title: '2. Information We Collect',
    body: [
      'The RestroRaj marketing website includes a planned demo enquiry form with the following fields: full name, restaurant name, phone number, city, number of branches, optional message, and a consent checkbox.',
      '[CONFIRM DATA COLLECTED] — Owner/legal must confirm whether any additional fields, technical logs (such as IP address or browser metadata), or communications data are collected once live.',
    ],
  },
  {
    id: 'how-used',
    title: '3. How Information Is Used',
    body: [
      '[CONFIRM PURPOSE OF PROCESSING] — Owner/legal must approve the exact purposes for which submitted details may be used (for example, responding to demo requests and providing product walkthroughs).',
    ],
  },
  {
    id: 'enquiry-forms',
    title: '4. Enquiry Forms and Contact Information',
    body: [
      'The demo enquiry form on /demo is currently unconfigured: no live lead destination ([EMAIL OR SHEET]) is connected and no enquiries are currently submitted or stored by the website.',
      'Publishing this draft policy does not by itself activate or legally authorize live lead collection. Before enabling submissions, DeepQuantica must confirm the lead destination, spam-protection method, contact channels, and final legal approval.',
    ],
  },
  {
    id: 'cookies-analytics',
    title: '5. Cookies and Website Analytics',
    body: [
      '[CONFIRM COOKIES AND ANALYTICS] — Owner/legal must verify whether cookies, local storage, or any website analytics tools are used on the deployed site, and specify [CONFIRM ANALYTICS PROVIDER] and any opt-out controls if applicable.',
    ],
  },
  {
    id: 'information-sharing',
    title: '6. Information Sharing',
    body: [
      '[CONFIRM SHARING PRACTICES] — Owner/legal must confirm if, when, and with whom any personal information may be shared (for example, hosting providers, email/sheet tools, or legal authorities where required).',
    ],
  },
  {
    id: 'data-storage-security',
    title: '7. Data Storage and Security',
    body: [
      'Note on the RestroRaj application vs. this website: the RestroRaj product brief notes that operational data stored locally on the device inside the RestroRaj app is encrypted.',
      '[CONFIRM WEBSITE STORAGE & SECURITY] — Owner/legal must separately confirm where website enquiry records are stored, who has access, and what security safeguards apply to the website and lead destination.',
    ],
  },
  {
    id: 'data-retention',
    title: '8. Data Retention',
    body: [
      '[CONFIRM RETENTION PERIOD] — Owner/legal must specify how long enquiry records and related communications are retained and how deletion is handled.',
    ],
  },
  {
    id: 'user-rights',
    title: '9. User Rights and Requests',
    body: [
      '[CONFIRM USER RIGHTS & APPLICABLE LAW] — Owner/legal must insert approved wording describing how visitors may request access, correction, or deletion of their information, consistent with applicable Indian law.',
    ],
  },
  {
    id: 'third-party-services',
    title: '10. Third-Party Services',
    body: [
      'The website currently references Google Fonts (for the Geist typeface) and plans to link to WhatsApp (https://wa.me/91[NUMBER]) once an official number is provided.',
      '[CONFIRM THIRD-PARTY SERVICES] — Owner/legal must verify and list all hosting, font, form-processing, messaging, and spam-protection services used in production.',
    ],
  },
  {
    id: 'changes',
    title: '11. Changes to This Policy',
    body: [
      '[CONFIRM UPDATE PROCESS] — Owner/legal should confirm how updates to this Privacy Policy will be communicated and reflected via the effective date above.',
    ],
  },
  {
    id: 'contact',
    title: '12. Contact Information',
    body: [
      'Company: DeepQuantica (RestroRaj)',
      'Privacy Contact Email: [PRIVACY CONTACT EMAIL]',
      'Phone / WhatsApp: [PHONE / WHATSAPP NUMBER]',
      'Office Address: [OFFICE ADDRESS]',
      'Website Domain: [DOMAIN]',
    ],
  },
];

export function Privacy() {
  useEffect(() => {
    document.title = 'Privacy Policy (Draft) — RestroRaj | DeepQuantica';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Draft Privacy Policy placeholder for the RestroRaj marketing website by DeepQuantica. Final approved legal wording is pending owner review.'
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
          <h1>Privacy Policy</h1>
          <p className="privacy-header__lead">
            This page is a structured draft for the RestroRaj marketing website by DeepQuantica.
            All bracketed placeholders must be completed and approved by the business owner and
            legal counsel before launch.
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
          <nav className="privacy-toc" aria-label="Privacy policy sections">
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
                <strong>Draft status — pending owner and legal approval</strong>
                <p>
                  No live enquiries are currently collected by the <Link to="/demo">/demo</Link>{' '}
                  form. This draft does not constitute approved legal advice or establish compliance
                  with any law.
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
