import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, computed, input, signal, viewChild, viewChildren } from '@angular/core';
import { Reveal } from '../core/motion';
import { CONTENT, Lang } from '../i18n/content';

@Component({
  selector: 'app-expertise',
  imports: [Reveal, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- One area's content, shared by the desktop tab panel and the mobile cards. -->
    <ng-template #areaBody let-area>
      <div class="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div class="max-w-[52ch]">
          <h3 class="text-xl font-semibold tracking-tight sm:text-2xl">{{ area.name }}</h3>
          <p class="mt-3 leading-relaxed text-muted">{{ area.summary }}</p>
        </div>
        <div class="shrink-0 sm:text-right">
          <p class="text-4xl font-semibold tracking-[-0.03em] text-accent">{{ area.metric }}</p>
          <p class="mt-2 max-w-[22ch] font-mono text-[12px] leading-snug text-muted sm:ml-auto">{{ area.metricLabel }}</p>
        </div>
      </div>

      <ul class="mt-7 space-y-3 sm:mt-8">
        @for (point of area.points; track point) {
          <li class="flex gap-3 leading-relaxed">
            <svg class="mt-1 shrink-0 text-accent" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            <span>{{ point }}</span>
          </li>
        }
      </ul>

      <div class="mt-7 flex flex-wrap gap-2 border-t border-line pt-6 sm:mt-8">
        @for (tech of area.tech; track tech) {
          <span class="tag">{{ tech }}</span>
        }
      </div>
    </ng-template>

    <section id="work" class="border-t border-line bg-band">
      <div class="container-page py-24 sm:py-32">
      <div appReveal>
        <p class="eyebrow"><span class="text-accent">01</span> / {{ t().eyebrow }}</p>
        <h2 class="section-title mt-4">{{ t().title }}</h2>
        <p class="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-muted">{{ t().body }}</p>
      </div>

      <!-- Phone & tablet: every area is a card in a horizontal, snapping carousel (the next card peeks in). -->
      <div appReveal class="mt-12 lg:hidden">
        <div
          #carousel
          class="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
          role="region"
          [attr.aria-label]="t().eyebrow"
          (scroll)="onCarouselScroll()"
        >
          @for (area of t().areas; track area.id) {
            <article class="w-[86%] max-w-[520px] shrink-0 snap-start rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
              <ng-container *ngTemplateOutlet="areaBody; context: { $implicit: area }" />
            </article>
          }
        </div>
        <div class="mt-5 flex items-center justify-center gap-1">
          @for (area of t().areas; track area.id; let i = $index) {
            <button
              type="button"
              class="flex h-8 cursor-pointer items-center px-1"
              [attr.aria-label]="area.name"
              [attr.aria-current]="i === cardIndex() ? 'true' : null"
              (click)="goToCard(i)"
            >
              <span class="block h-1.5 rounded-full transition-all" [class]="i === cardIndex() ? 'w-6 bg-accent' : 'w-1.5 bg-muted/50'"></span>
            </button>
          }
        </div>
      </div>

      <!-- Desktop: vertical tabs + panel. -->
      <div appReveal class="mt-14 hidden gap-10 lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
        <div role="tablist" [attr.aria-label]="t().eyebrow" aria-orientation="vertical" class="flex flex-col gap-1" (keydown)="onKey($event)">
          @for (area of t().areas; track area.id; let i = $index) {
            <button
              #tab
              type="button"
              role="tab"
              [id]="'tab-' + area.id"
              [attr.aria-selected]="i === selected()"
              [attr.aria-controls]="'panel-' + area.id"
              [tabIndex]="i === selected() ? 0 : -1"
              class="group flex h-11 shrink-0 cursor-pointer items-center gap-3 rounded-lg px-3.5 text-left text-[15px] text-muted transition-colors hover:bg-hover hover:text-ink aria-selected:cursor-default aria-selected:bg-active aria-selected:font-medium aria-selected:text-ink aria-selected:shadow-sm aria-selected:ring-1 aria-selected:ring-line-strong"
              (click)="selected.set(i)"
            >
              <span class="size-1.5 rounded-full bg-muted/40 transition-colors group-hover:bg-muted group-aria-selected:size-2 group-aria-selected:bg-accent" aria-hidden="true"></span>
              {{ area.name }}
            </button>
          }
        </div>

        @let area = active();
        <div
          role="tabpanel"
          [id]="'panel-' + area.id"
          [attr.aria-labelledby]="'tab-' + area.id"
          tabindex="0"
          class="rounded-2xl border border-line bg-surface p-10 shadow-sm"
        >
          <ng-container *ngTemplateOutlet="areaBody; context: { $implicit: area }" />
        </div>
      </div>
      </div>
    </section>
  `,
})
export class Expertise {
  readonly lang = input.required<Lang>();
  protected readonly t = computed(() => CONTENT[this.lang()].work);
  protected readonly selected = signal(0);
  protected readonly active = computed(() => this.t().areas[this.selected()]);
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  private readonly carousel = viewChild<ElementRef<HTMLElement>>('carousel');
  protected readonly cardIndex = signal(0);

  /** The card whose left edge is closest to the carousel's start is the current one. */
  protected onCarouselScroll(): void {
    const el = this.carousel()?.nativeElement;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const start = el.scrollLeft + cards[0].offsetLeft;
    let best = 0;
    cards.forEach((c, i) => {
      if (Math.abs(c.offsetLeft - start) < Math.abs(cards[best].offsetLeft - start)) best = i;
    });
    // At the far end the last card may never reach the start; treat "scrolled to the end" as the last card.
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = cards.length - 1;
    this.cardIndex.set(best);
  }

  protected goToCard(i: number): void {
    const el = this.carousel()?.nativeElement;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: 'smooth' });
  }

  /** Roving focus for the tablist: arrows move between areas, Home/End jump to the ends. */
  protected onKey(event: KeyboardEvent): void {
    const count = this.t().areas.length;
    const current = this.selected();
    const next =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? (current + 1) % count
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? (current - 1 + count) % count
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? count - 1
              : -1;
    if (next < 0) return;
    event.preventDefault();
    this.selected.set(next);
    this.tabs()[next]?.nativeElement.focus();
  }
}
