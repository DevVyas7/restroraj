import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Unified GSAP + ScrollTrigger choreography across RestroRaj routes.
 * Uses immediateRender: false so content is NEVER hidden if an animation fails
 * or when prefers-reduced-motion: reduce is active.
 */
export function useSiteScrollEffects(containerRef, deps = []) {
  useEffect(() => {
    const root = containerRef?.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero copy soft stagger (no initial opacity: 0 lock)
        const heroCopyTargets = gsap.utils.toArray(
          '.bst-hero-copy > *, .features-hero__inner > *, .v3-hero__top > *',
          root
        );
        if (heroCopyTargets.length) {
          gsap.fromTo(
            heroCopyTargets,
            { y: 14, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.06,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            }
          );
        }

        // 2. Headlines & text blocks reveal softly one after another on scroll
        gsap.utils.toArray('[data-v3-reveal], [data-scroll-rise], .cta-section .container', root).forEach((el) => {
          const children = el.querySelectorAll('h2, p, .v3-split__cta, .v3-split__visual');
          const targets = children.length ? children : [el];
          gsap.fromTo(
            targets,
            { y: 16, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.07,
              ease: 'power2.out',
              immediateRender: false,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });

        // 3. Staggered card / step grid choreography
        gsap.utils.toArray('[data-scroll-stagger]', root).forEach((group) => {
          if (!group.children?.length) return;
          gsap.fromTo(
            group.children,
            { y: 18, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.07,
              ease: 'power2.out',
              immediateRender: false,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: group,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
