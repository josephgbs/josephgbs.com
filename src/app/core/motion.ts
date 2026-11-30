import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Scroll parallax. `center` mode moves the element by `speed` × its distance from the viewport centre;
 * `scroll` mode (for the hero) moves it by `speed` × page scroll and can fade it out over `fade` px.
 * Capped at `max` px. Transform/opacity only, one rAF per frame, browser only, off with reduced motion.
 */
@Directive({ selector: '[appParallax]' })
export class Parallax {
  readonly speed = input(0.08, { alias: 'appParallax' });
  readonly max = input(40);
  readonly mode = input<'center' | 'scroll'>('center');
  readonly fade = input(0);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (prefersReducedMotion()) return;
      let frame = 0;
      const update = () => {
        frame = 0;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
        const limit = this.max();
        const raw =
          this.mode() === 'scroll'
            ? window.scrollY * this.speed()
            : -(rect.top + rect.height / 2 - window.innerHeight / 2) * this.speed();
        const y = Math.max(-limit, Math.min(limit, raw));
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        const fade = this.fade();
        if (fade > 0) el.style.opacity = Math.max(0, 1 - window.scrollY / fade).toFixed(3);
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      el.style.willChange = 'transform';
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });
      update();
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        cancelAnimationFrame(frame);
      });
    });
  }
}

/** Fades and slides the element in the first time it enters the viewport (see `.reveal` in styles.css). */
@Directive({ selector: '[appReveal]', host: { class: 'reveal' } })
export class Reveal {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) {
        el.classList.add('is-visible');
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            el.classList.add('is-visible');
            observer.disconnect();
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
