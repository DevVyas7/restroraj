import React, { useEffect } from 'react';
import {
  ArrowRight,
  Monitor,
  Smartphone,
  TabletSmartphone,
  Laptop,
  Globe,
  Clock,
  Info,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import './Download.css';

const platforms = [
  {
    id: 'windows',
    icon: Monitor,
    name: 'Windows',
    description:
      'Designed for desktop billing counters. Per the product brief, Windows supports installed 80 mm, 56/58 mm thermal and A4 printers, and is required for linked WhatsApp PDF bill sending.',
    status: 'Availability to be confirmed',
  },
  {
    id: 'android',
    icon: Smartphone,
    name: 'Android',
    description:
      'Designed for mobile and tablet restaurant work. Per the product brief, Android supports Bluetooth 80 mm and 56/58 mm thermal printers.',
    status: 'Availability to be confirmed',
  },
  {
    id: 'ios',
    icon: TabletSmartphone,
    name: 'iOS',
    description:
      'Listed in the RestroRaj product brief as a target platform for phones and tablets. Release timing and distribution link are awaiting confirmation.',
    status: 'Availability to be confirmed',
  },
  {
    id: 'macos',
    icon: Laptop,
    name: 'macOS',
    description:
      'Listed in the RestroRaj product brief as a target desktop platform. Release timing and installer link are awaiting confirmation.',
    status: 'Availability to be confirmed',
  },
  {
    id: 'web',
    icon: Globe,
    name: 'Web',
    description:
      'Listed in the RestroRaj product brief for browser-based access. Live web access link and availability are awaiting confirmation.',
    status: 'Availability to be confirmed',
  },
];

export function Download() {
  useEffect(() => {
    document.title = 'Download | RestroRaj: Platform availability';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'RestroRaj is built for Windows, Android, iOS, macOS and the web. Published download links are awaiting confirmation. Book a free demo to explore RestroRaj today.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  return (
    <div className="download-page">
      {/* Hero */}
      <section className="download-hero section--dark">
        <div className="container download-hero__inner">
          <span className="eyebrow eyebrow--dark">Platforms &amp; Availability</span>
          <h1>Your restaurant. Your device. One connected system.</h1>
          <p className="download-hero__desc">
            RestroRaj is designed as a restaurant billing and management platform across supported
            devices. Published releases and official download links will be listed here once
            confirmed by DeepQuantica.
          </p>
          <div className="download-hero__actions">
            <Button to="/demo" variant="mint" size="lg">
              Book a Free Demo
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
            <Button href="#platforms" variant="outline-dark" size="lg">
              View platform status
            </Button>
          </div>
        </div>
      </section>

      {/* Platform Availability Grid */}
      <section className="section section--surface download-anchor" id="platforms">
        <div className="container">
          <SectionHeading
            eyebrow="Platform Status"
            title="Five target platforms. Releases pending confirmation."
            description="No installers or app-store links are published yet. Each platform below will display its official link only after its release is confirmed."
          />

          <div className="platforms-grid">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              return (
                <article key={platform.id} className="platform-card">
                  <div className="platform-card__top">
                    <span className="platform-card__icon" aria-hidden="true">
                      <Icon size={21} />
                    </span>
                    <span className="platform-status-badge">
                      <Clock size={12} aria-hidden="true" />
                      {platform.status}
                    </span>
                  </div>
                  <h3>{platform.name}</h3>
                  <p>{platform.description}</p>
                </article>
              );
            })}
          </div>

          <div className="download-info-strip">
            <Info size={16} aria-hidden="true" />
            <p>
              <strong>No public self-serve download or sign-up:</strong> To start using RestroRaj,
              book a free demo. Accounts are created by the team and provided with an activation key.
            </p>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <CTASection
        eyebrow="Free Walkthrough"
        title="Want to explore RestroRaj today?"
        description="Book a free demo to see how RestroRaj works and discuss the right device setup for your restaurant."
        primaryLabel="Book a Free Demo"
        primaryTo="/demo"
        secondaryLabel={null}
      />
    </div>
  );
}
