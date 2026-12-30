import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Unified, premium GSAP + ScrollTrigger choreography across all RestroRaj routes.
 * Respects prefers-reduced-motion: reduce automatically.
 */
export function useSiteScrollEffects(containerRef, deps = []) {
  useEffect(() => {
    const root = containerRef?.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero staggered entrance (eyebrow -> h1 -> subtitle -> buttons)
        const heroCopyTargets = gsap.utils.toArray(
          '.bst-hero-copy > *, .features-hero__inner > *, .v3-hero__top > *',
          root
        );
        if (heroCopyTargets.length) {
          gsap.from(heroCopyTargets, {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        }

        const heroVisualTargets = gsap.utils.toArray(
          '.bst-hero-visual, .v3-hero__stage',
          root
        );
        if (heroVisualTargets.length) {
          gsap.from(heroVisualTargets, {
            y: 20,
            scale: 0.98,
            opacity: 0,
            duration: 0.65,
            delay: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        }

        // 2. Smooth section & CTA scroll reveals
        gsap.utils.toArray('[data-scroll-rise], .cta-section .container', root).forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        // 3. Staggered card / step grid choreography
        gsap.utils.toArray('[data-scroll-stagger]', root).forEach((group) => {
          if (!group.children?.length) return;
          gsap.from(group.children, {
            y: 22,
            scale: 0.98,
            opacity: 0,
            duration: 0.52,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          });
        });

        // 4. SVG line/connector draw on scroll
        gsap.utils.toArray('[data-scroll-draw]', root).forEach((pathEl) => {
          if (typeof pathEl.getTotalLength !== 'function') return;
          const len = pathEl.getTotalLength();
          gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(pathEl, {
            strokeDashoffset: 0,
            duration: 0.95,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: pathEl,
              start: 'top 88%',
              once: true,
            },
          });
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
