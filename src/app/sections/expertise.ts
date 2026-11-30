import { ChangeDetectionStrategy, Component, ElementRef, computed, input, signal, viewChildren } from '@angular/core';
import { Reveal } from '../core/motion';
import { CONTENT, Lang } from '../i18n/content';

@Component({
  selector: 'app-expertise',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="work" class="border-t border-line bg-band">
      <div class="container-page py-24 sm:py-32">
      <div appReveal>
        <p class="eyebrow"><span class="text-accent">02</span> / {{ t().eyebrow }}</p>
        <h2 class="section-title mt-4">{{ t().title }}</h2>
        <p class="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-muted">{{ t().body }}</p>
      </div>

      <div appReveal class="mt-14 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
        <div
          role="tablist"
          [attr.aria-label]="t().eyebrow"
          aria-orientation="vertical"
          class="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible"
          (keydown)="onKey($event)"
        >
          @for (area of t().areas; track area.id; let i = $index) {
            <button
              #tab
              type="button"
              role="tab"
              [id]="'tab-' + area.id"
              [attr.aria-selected]="i === selected()"
              [attr.aria-controls]="'panel-' + area.id"
              [tabIndex]="i === selected() ? 0 : -1"
              class="group flex h-11 shrink-0 cursor-pointer items-center gap-3 rounded-lg px-3.5 text-left text-[15px] text-muted transition-colors hover:bg-surface/60 hover:text-ink aria-selected:cursor-default aria-selected:bg-surface aria-selected:text-ink aria-selected:shadow-sm aria-selected:ring-1 aria-selected:ring-line"
              (click)="selected.set(i)"
            >
              <span
                class="size-1.5 rounded-full bg-line transition-colors group-aria-selected:bg-accent"
                aria-hidden="true"
              ></span>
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
          class="rounded-2xl border border-line bg-surface p-7 shadow-sm sm:p-10"
        >
          <div class="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div class="max-w-[52ch]">
              <h3 class="text-2xl font-semibold tracking-tight">{{ area.name }}</h3>
              <p class="mt-3 leading-relaxed text-muted">{{ area.summary }}</p>
            </div>
            <div class="shrink-0 sm:text-right">
              <p class="text-4xl font-semibold tracking-[-0.03em] text-accent">{{ area.metric }}</p>
              <p class="mt-2 max-w-[22ch] font-mono text-[12px] leading-snug text-muted sm:ml-auto">{{ area.metricLabel }}</p>
            </div>
          </div>

          <ul class="mt-8 space-y-3">
            @for (point of area.points; track point) {
              <li class="flex gap-3 leading-relaxed">
                <svg class="mt-1 shrink-0 text-accent" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span>{{ point }}</span>
              </li>
            }
          </ul>

          <div class="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
            @for (tech of area.tech; track tech) {
              <span class="tag">{{ tech }}</span>
            }
          </div>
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
