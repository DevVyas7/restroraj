import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import './Refunds.css';

const sections = [
  {
    id: 'introduction',
    title: '1. Introduction',
    body: [
      'This Refund Policy draft outlines the section structure for RestroRaj ([LEGAL ENTITY NAME] / DeepQuantica).',
      'Status: DRAFT — Pending Owner/Legal Approval. Actual refund rules are not established in the current product brief and must be inserted before collecting payments.',
    ],
  },
  {
    id: 'applicability',
    title: '2. Applicability',
    body: [
      '[CONFIRM APPLICABILITY] — Owner/legal must specify which plans, renewals, add-ons (such as AI recipe suggestions), or services this policy covers.',
    ],
  },
  {
    id: 'payment-info',
    title: '3. Payment and Purchase Information',
    body: [
      '[CONFIRM PAYMENT CHANNELS & INVOICING] — Owner/legal must document approved purchase channels, billing documents, and payment references once finalised.',
    ],
  },
  {
    id: 'eligibility',
    title: '4. Refund Eligibility — Pending Confirmation',
    body: [
      '[CONFIRM REFUND ELIGIBILITY & WINDOW] — Owner/legal must decide and state whether refunds are offered, under what conditions, and any applicable request window. No refund window or guarantee is stated in this draft.',
    ],
  },
  {
    id: 'non-refundable',
    title: '5. Non-Refundable Items or Services — Pending Confirmation',
    body: [
      '[CONFIRM NON-REFUNDABLE ITEMS] — Owner/legal must list any fees, setup charges, add-ons, or services that are non-refundable, if applicable.',
    ],
  },
  {
    id: 'request-process',
    title: '6. Refund Request Process',
    body: [
      '[CONFIRM REQUEST PROCESS] — Owner/legal must define how customers submit a refund request (for example, via [SUPPORT EMAIL]).',
    ],
  },
  {
    id: 'required-info',
    title: '7. Information Required for a Request',
    body: [
      '[CONFIRM REQUIRED DETAILS] — Owner/legal should specify what proof of purchase, account identifier, or reason details are needed to review a request.',
    ],
  },
  {
    id: 'timeline',
    title: '8. Review and Processing Timeline — Pending Confirmation',
    body: [
      '[CONFIRM REVIEW & PROCESSING TIMELINE] — Owner/legal must state expected review and settlement timelines once decided.',
    ],
  },
  {
    id: 'method',
    title: '9. Refund Method — Pending Confirmation',
    body: [
      '[CONFIRM REFUND METHOD] — Owner/legal must specify how any approved refund would be returned (for example, original payment method or bank transfer).',
    ],
  },
  {
    id: 'cancellations',
    title: '10. Cancellations and Plan Changes — Pending Confirmation',
    body: [
      '[CONFIRM CANCELLATION & PLAN CHANGE RULES] — Owner/legal must specify cancellation notice requirements, downgrade/upgrade rules, trial conditions, and any pro-rata treatment if applicable.',
    ],
  },
  {
    id: 'exceptions',
    title: '11. Exceptional Circumstances',
    body: [
      '[CONFIRM EXCEPTIONS] — Owner/legal should describe how duplicate charges, billing errors, or exceptional disputes are evaluated.',
    ],
  },
  {
    id: 'updates',
    title: '12. Policy Updates',
    body: [
      '[CONFIRM UPDATE PROCESS] — Owner/legal must confirm how future updates to this Refund Policy are communicated and dated.',
    ],
  },
  {
    id: 'contact',
    title: '13. Contact Information',
    body: [
      'Legal Entity: [LEGAL ENTITY NAME] (DeepQuantica / RestroRaj)',
      'Registered Address: [REGISTERED ADDRESS]',
      'Support Email: [SUPPORT EMAIL]',
      'Support Phone: [SUPPORT PHONE]',
      'Website: [DOMAIN]',
    ],
  },
];

export function Refunds() {
  useEffect(() => {
    document.title = 'Refund Policy (Draft) — RestroRaj | DeepQuantica';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Draft Refund Policy placeholder for RestroRaj by DeepQuantica. Final refund terms are pending owner and legal approval.'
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
          <h1>Refund Policy</h1>
          <p className="privacy-header__lead">
            A structured Refund Policy draft for RestroRaj. Actual refund eligibility, timelines,
            and cancellation rules have not yet been confirmed by the owner or legal counsel.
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
          <nav className="privacy-toc" aria-label="Refund Policy sections">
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
                  No refund window, money-back guarantee, or non-refundable policy is established by
                  this draft. Approved policy wording must replace all placeholders before taking
                  payments.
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
