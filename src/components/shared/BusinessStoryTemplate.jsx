import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../Button';
import { CTASection } from '../CTASection';
import { HeroStoryLoop } from '../objects/SimpleStoryScenes';
import { useSiteScrollEffects } from '../../hooks/useSiteScrollEffects';
import './BusinessStoryTemplate.css';

/**
 * Business Type Page Template (Restaurants, Cafes, QSR, Tiffin, Multi-Branch)
 * Includes Hero Story, Connected Workflow Strip, and 6 Detailed Cards matching the user's reference layout.
 */
export function BusinessStoryTemplate({
  titleMeta,
  descMeta,
  eyebrow,
  headline,
  subtitle,
  heroSteps,
  sectionHeading,
  sectionSubtitle,
  flowSteps,
  cards,
  footnote,
  ctaTitle,
}) {
  const pageRef = useRef(null);
  useSiteScrollEffects(pageRef);

  useEffect(() => {
    document.title = titleMeta;
    const metaDesc = document.querySelector('meta[name="description"]');
    const prev = metaDesc?.getAttribute('content') || '';
    if (metaDesc) metaDesc.setAttribute('content', descMeta);
    return () => {
      if (metaDesc && prev) metaDesc.setAttribute('content', prev);
    };
  }, [titleMeta, descMeta]);

  return (
    <div ref={pageRef} className="bst-page">
      {/* 1. Simple Hero + Automated 3-Step Story */}
      <section className="bst-hero section--dark">
        <div className="container bst-hero-grid">
          <div className="bst-hero-copy">
            <span className="eyebrow eyebrow--dark">{eyebrow}</span>
            <h1>{headline}</h1>
            <p className="bst-hero-desc">{subtitle}</p>
            <div className="bst-hero-actions">
              <Button to="/demo" variant="mint" size="lg">
                Book a Free Demo
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/features" variant="outline-dark" size="lg">
                See All Features
              </Button>
            </div>
          </div>

          <div className="bst-hero-visual">
            <HeroStoryLoop steps={heroSteps} />
          </div>
        </div>
      </section>

      {/* 2. Connected Services Grid (Matches User Reference Card Structure) */}
      <section className="section section--surface bst-cards-band">
        <div className="container">
          <div className="bst-head" data-scroll-rise>
            <span className="eyebrow">Connected Services</span>
            <h2>{sectionHeading}</h2>
            {sectionSubtitle && <p className="bst-sub">{sectionSubtitle}</p>}
          </div>

          {flowSteps && (
            <div className="bst-flow-strip" data-scroll-rise aria-label="How every service connects">
              {flowSteps.map((step, i) => (
                <React.Fragment key={step}>
                  <span className="bst-flow-node">
                    <i>{i + 1}</i>
                    {step}
                  </span>
                  {i < flowSteps.length - 1 && (
                    <span className="bst-flow-arrow" aria-hidden="true">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}

          <div
            className={`bst-cards-grid ${cards.length === 4 ? 'bst-cards-grid--2col' : ''}`}
            data-scroll-stagger
          >
            {cards.map((c) => (
              <article key={c.title} className="bst-card">
                <div className="bst-card-art">
                  {c.art}
                </div>
                <div className="bst-card-body">
                  <h3>{c.title}</h3>
                  <p className="bst-card-desc">{c.desc}</p>
                  {c.bullets?.length > 0 && (
                    <>
                      <hr className="bst-card-rule" />
                      <ul className="bst-bullets">
                        {c.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>

          {footnote && <p className="bst-footnote">{footnote}</p>}
        </div>
      </section>

      {/* 3. Closing CTA */}
      <CTASection
        eyebrow="Free Demo"
        title={ctaTitle}
        description="Send us a photo of your menu and we will show you how it works."
      />
    </div>
  );
}
