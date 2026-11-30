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

    <!-- Line-art devices beside the hero: a desktop app and its mobile version, drifting at different depths. -->
    <div class="absolute right-[-90px] top-[150px] hidden text-ink opacity-[0.16] lg:block xl:right-[-30px] dark:opacity-[0.14]" [appParallax]="-0.08" [max]="90">
      <svg width="560" height="440" viewBox="0 0 560 440" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <!-- monitor -->
        <rect x="4" y="4" width="552" height="344" rx="16" />
        <rect x="20" y="20" width="520" height="312" rx="6" />
        <path d="M230 348l-14 62h128l-14-62M196 412h168" />
        <!-- app chrome -->
        <path d="M20 52h520" />
        <circle cx="38" cy="36" r="4" /><circle cx="52" cy="36" r="4" /><circle cx="66" cy="36" r="4" />
        <rect x="200" y="30" width="160" height="12" rx="6" />
        <!-- sidebar -->
        <path d="M128 52v280" />
        <rect x="40" y="72" width="68" height="10" rx="5" />
        <rect x="40" y="96" width="54" height="8" rx="4" />
        <rect x="40" y="116" width="60" height="8" rx="4" />
        <rect x="40" y="136" width="48" height="8" rx="4" />
        <!-- stat cards -->
        <rect x="148" y="72" width="116" height="64" rx="8" />
        <rect x="280" y="72" width="116" height="64" rx="8" />
        <rect x="412" y="72" width="112" height="64" rx="8" />
        <path d="M162 92h40M162 114h70M294 92h40M294 114h62M426 92h40M426 114h56" />
        <!-- chart -->
        <rect x="148" y="152" width="376" height="164" rx="8" />
        <path d="M172 292v-40M204 292v-64M236 292v-52M268 292v-88M300 292v-70M332 292v-100M364 292v-82M396 292v-112M428 292v-94M460 292v-120M492 292v-104" stroke-width="10" />
      </svg>
    </div>
    <div class="absolute right-[330px] top-[400px] hidden text-ink opacity-[0.2] lg:block xl:right-[400px] dark:opacity-[0.18]" [appParallax]="-0.22" [max]="160">
      <svg width="150" height="300" viewBox="0 0 150 300" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="drop-shadow-sm">
        <rect x="3" y="3" width="144" height="294" rx="24" class="fill-bg" />
        <rect x="12" y="12" width="126" height="276" rx="16" />
        <rect x="55" y="20" width="40" height="8" rx="4" />
        <rect x="24" y="44" width="60" height="10" rx="5" />
        <rect x="24" y="66" width="102" height="52" rx="8" />
        <path d="M36 84h34M36 102h56" />
        <rect x="24" y="128" width="102" height="86" rx="8" />
        <path d="M44 200v-30M62 200v-46M80 200v-36M98 200v-56M114 200v-42" stroke-width="7" />
        <rect x="24" y="224" width="102" height="14" rx="7" />
        <rect x="24" y="246" width="78" height="14" rx="7" />
        <circle cx="75" cy="272" r="9" />
      </svg>
    </div>
    <!-- One green accent: the "live" dot on the phone. -->
    <span class="absolute right-[352px] top-[418px] hidden size-2 rounded-full bg-accent lg:block xl:right-[422px]" [appParallax]="-0.22" [max]="160"></span>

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
