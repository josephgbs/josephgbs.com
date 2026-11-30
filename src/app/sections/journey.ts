import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Reveal } from '../core/motion';
import { CONTENT, Lang } from '../i18n/content';

@Component({
  selector: 'app-journey',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="journey" class="border-t border-line">
      <div class="container-page grid gap-12 py-24 sm:py-32 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16">
        <div appReveal class="md:sticky md:top-28 md:self-start">
          <p class="eyebrow"><span class="text-accent">01</span> / {{ t().eyebrow }}</p>
          <h2 class="section-title mt-4">{{ t().title }}</h2>
          <p class="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-muted">{{ t().body }}</p>
        </div>

        <ol class="border-b border-line">
          @for (step of t().steps; track step.title; let i = $index) {
            <li appReveal class="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-t border-line py-7">
              <span class="pt-1 font-mono text-[13px] text-accent">{{ (i + 1).toString().padStart(2, '0') }}</span>
              <div>
                <h3 class="text-lg font-semibold tracking-tight">{{ step.title }}</h3>
                <p class="mt-2 leading-relaxed text-muted">{{ step.body }}</p>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Journey {
  readonly lang = input.required<Lang>();
  protected readonly t = computed(() => CONTENT[this.lang()].journey);
}
