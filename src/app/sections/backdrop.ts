import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Parallax } from '../core/motion';

interface Glyph {
  text: string;
  /** Position as % of the page width / height. */
  x: number;
  y: number;
  size: number;
  speed: number;
  rotate: number;
  hideOnMobile?: boolean;
}

/**
 * Decorative layer behind the whole page: soft navy/green glows, thin orbit rings and faint code glyphs,
 * each drifting at its own parallax speed. Purely visual (aria-hidden, no pointer events).
 */
@Component({
  selector: 'app-backdrop',
  imports: [Parallax],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'pointer-events-none absolute inset-0 -z-10 overflow-hidden', 'aria-hidden': 'true' },
  template: `
    <!-- Glows -->
    <div class="absolute left-[-10%] top-[-6%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(closest-side,var(--glow-navy),transparent)]" [appParallax]="0.2" [max]="160"></div>
    <div class="absolute right-[-15%] top-[4%] h-[700px] w-[700px] rounded-full bg-[radial-gradient(closest-side,var(--glow-green),transparent)]" [appParallax]="-0.15" [max]="140"></div>
    <div class="absolute left-[20%] top-[46%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(closest-side,var(--glow-navy),transparent)]" [appParallax]="0.18" [max]="160"></div>
    <div class="absolute right-[-10%] top-[74%] h-[700px] w-[700px] rounded-full bg-[radial-gradient(closest-side,var(--glow-green),transparent)]" [appParallax]="-0.12" [max]="140"></div>

    <!-- Orbit rings beside the hero -->
    <div class="absolute right-[-260px] top-[90px] hidden md:block" [appParallax]="-0.1" [max]="120">
      <div class="relative size-[720px] rounded-full border border-line">
        <div class="absolute inset-[110px] rounded-full border border-line"></div>
        <div class="absolute inset-[220px] rounded-full border border-dashed border-line"></div>
        <span class="absolute left-[118px] top-[148px] size-2 rounded-full bg-accent"></span>
        <span class="absolute bottom-[60px] left-[300px] size-1.5 rounded-full bg-muted opacity-60"></span>
      </div>
    </div>

    <!-- Code glyphs -->
    @for (g of glyphs; track $index) {
      <span
        class="absolute select-none font-mono font-medium leading-none text-ink opacity-[0.07] dark:opacity-[0.06]"
        [class]="g.hideOnMobile ? 'hidden md:block' : ''"
        [style.left.%]="g.x"
        [style.top.%]="g.y"
        [style.font-size.px]="g.size"
        [appParallax]="g.speed"
        [max]="140"
      >
        <span class="block" [style.transform]="'rotate(' + g.rotate + 'deg)'">{{ g.text }}</span>
      </span>
    }
  `,
})
export class Backdrop {
  protected readonly glyphs: Glyph[] = [
    // Kept near the page edges so they sit in the margins on wide screens instead of behind the text.
    { text: '</>', x: 2, y: 13, size: 64, speed: 0.25, rotate: -8, hideOnMobile: true },
    { text: '{ }', x: 91, y: 22, size: 80, speed: -0.2, rotate: 6 },
    { text: '//', x: 95, y: 30, size: 48, speed: 0.3, rotate: 0, hideOnMobile: true },
    { text: '( )', x: -1, y: 35, size: 56, speed: -0.25, rotate: 10 },
    { text: '[ ]', x: 94, y: 42, size: 60, speed: 0.22, rotate: -6, hideOnMobile: true },
    { text: '&&', x: 2, y: 50, size: 44, speed: 0.3, rotate: 0, hideOnMobile: true },
    { text: '</>', x: 92, y: 57, size: 72, speed: -0.22, rotate: 8 },
    { text: ';', x: 3, y: 64, size: 90, speed: 0.2, rotate: 0, hideOnMobile: true },
    { text: '{ }', x: 94, y: 71, size: 54, speed: 0.28, rotate: -10, hideOnMobile: true },
    { text: '=>', x: 1, y: 79, size: 60, speed: -0.24, rotate: 4 },
    { text: '#', x: 93, y: 87, size: 70, speed: 0.2, rotate: 12, hideOnMobile: true },
    { text: '::', x: 2, y: 94, size: 46, speed: -0.3, rotate: 0, hideOnMobile: true },
  ];
}
