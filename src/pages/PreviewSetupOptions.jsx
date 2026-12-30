import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './PreviewDemos.css';

const SETUP_STEPS = [
  {
    num: '01',
    title: 'Share your business type & scale',
    points: [
      'Pick Restaurant, Café, QSR, Tiffin, or Multi-Branch',
      'Share how many outlets you run',
    ],
  },
  {
    num: '02',
    title: 'We create your business account',
    points: [
      'Menu items and tables set up for you',
      'Staff roles ready from day one',
    ],
  },
  {
    num: '03',
    title: 'Receive your app link & login keys',
    points: [
      'Get your app download link',
      'Receive login keys for your devices',
    ],
  },
  {
    num: '04',
    title: 'Start running your restaurant',
    points: [
      'Sign in once with your keys',
      'Take orders, print slips & make GST bills',
    ],
  },
];

export function PreviewSetupOptions() {
  useEffect(() => {
    document.title = 'Setup Process Textual Demo | RestroRaj';
  }, []);

  return (
    <div className="pv-page">
      <div className="pv-banner">
        <div className="container pv-banner__inner">
          <span>
            <strong>Setup Process Demo:</strong> Open text &amp; bullet points, no boxes, animated horizontal links
          </span>
          <div className="pv-banner__links">
            <Link to="/preview-tree-options" className="pv-switch-btn">
              Wheel &amp; Shelf Demos <ArrowRight size={14} />
            </Link>
            <Link to="/" className="pv-back-link">Back to Live Site</Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="pv-head">
            <h1>Start in 4 simple steps.</h1>
            <p>
              From sharing your shop details to printing your first kitchen slip and GST bill.
            </p>
          </div>

          <div className="pv-open-setup" aria-label="4-step RestroRaj setup process">
            {SETUP_STEPS.map((step) => (
              <article key={step.num} className="pv-open-item">
                <span className="pv-open-item__num">{step.num}</span>
                <h3>{step.title}</h3>
                <ul className="pv-open-points">
                  {step.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
