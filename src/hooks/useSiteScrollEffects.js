import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger effects hook.
 * Animates only transform and opacity, respects prefers-reduced-motion,
 * uses smaller/faster fades on phones, and never leaves content hidden.
 */
export function useSiteScrollEffects(scopeRef, { mode = 'full' } = {}) {
  useEffect(() => {
    const root = scopeRef?.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (mode === 'page-fade') {
        const ctx = gsap.context(() => {
          gsap.from(root, {
            opacity: 0,
            y: 14,
            duration: 0.45,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          });
        }, root);
        return () => ctx.revert();
      }

      const isPhone = window.matchMedia('(max-width: 767px)').matches;
      const fadeY = isPhone ? 12 : 24;
      const fadeDur = isPhone ? 0.4 : 0.6;
      const visualDur = isPhone ? 0.4 : 0.55;

      const ctx = gsap.context(() => {
        // 1. Headings & text: fade up 24px (12px on phones) over 0.6s (0.4s), once
        gsap.utils.toArray('[data-scroll-fade]', root).forEach((el) => {
          gsap.from(el, {
            y: fadeY,
            opacity: 0,
            duration: fadeDur,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        // 2. Card groups: appear one after another, 0.1s apart
        gsap.utils.toArray('[data-scroll-stagger]', root).forEach((group) => {
          const items = Array.from(group.children).filter(
            (child) => !child.hasAttribute('data-scroll-line')
          );
          if (!items.length) return;
          gsap.from(items, {
            y: isPhone ? 10 : 18,
            opacity: 0,
            duration: isPhone ? 0.35 : 0.48,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              once: true,
            },
          });
        });

        // 3. Product visuals: fade in and scale from 0.97 to 1
        gsap.utils.toArray('[data-scroll-visual]', root).forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            scale: 0.97,
            duration: visualDur,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        // 4. Key numbers: count up once (for elements using data-count-to)
        gsap.utils.toArray('[data-count-to]', root).forEach((el) => {
          const target = Number(el.getAttribute('data-count-to'));
          if (!Number.isFinite(target)) return;
          const prefix = el.getAttribute('data-count-prefix') || '';
          const suffix = el.getAttribute('data-count-suffix') || '';
          const state = { val: 0 };
          gsap.to(state, {
            val: target,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(state.val).toLocaleString('en-IN')}${suffix}`;
            },
          });
        });

        // 5. Numbered steps connecting line: draws via scaleX as user scrolls and lights up step circles
        gsap.utils.toArray('[data-scroll-line]', root).forEach((line) => {
          const container = line.parentElement || line;
          const stepCircles = Array.from(container.querySelectorAll('[data-scroll-step]'));

          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: container,
                start: 'top 85%',
                end: 'top 45%',
                scrub: 0.3,
                onUpdate: (self) => {
                  if (!stepCircles.length) return;
                  const count = stepCircles.length;
                  stepCircles.forEach((circle, idx) => {
                    const threshold = count > 1 ? (idx / (count - 1)) * 0.92 : 0.05;
                    circle.classList.toggle('is-lit', self.progress >= Math.max(0.04, threshold));
                  });
                },
              },
            }
          );
        });
      }, root);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [scopeRef, mode]);
}
