import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Parallax, Reveal } from '../core/motion';
import { CONTENT, Lang } from '../i18n/content';

@Component({
  selector: 'app-hero',
  imports: [Parallax, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="top" class="relative overflow-hidden">
      <!-- Faint grid texture, drifting slower than the page. -->
      <div
        aria-hidden="true"
        [appParallax]="0.45"
        [max]="320"
        mode="scroll"
        class="pointer-events-none absolute inset-x-0 -top-24 h-[760px] bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_35%,transparent_75%)]"
      ></div>

      <div class="container-page relative pb-28 pt-24 sm:pb-36 sm:pt-32">
        <!-- The headline drifts down slower than the page and fades as it leaves. -->
        <div [appParallax]="0.15" [max]="110" mode="scroll" [fade]="700">
        <div appReveal>
          <p class="flex items-center gap-2.5 font-mono text-[13px] text-muted">
            <span class="relative flex size-2">
              <span class="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-40 motion-reduce:hidden"></span>
              <span class="relative inline-flex size-2 rounded-full bg-accent"></span>
            </span>
            {{ t().status }}
          </p>

          <h1 class="mt-8 max-w-[15ch] text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-[1.02] tracking-[-0.035em] sm:max-w-[18ch]">
            {{ t().titleStrong }} <span class="text-muted">{{ t().titleSoft }}</span>
          </h1>

          <p class="mt-7 max-w-[56ch] text-lg leading-relaxed text-muted">{{ t().body }}</p>

          <div class="mt-10 flex flex-wrap gap-3">
            <a class="btn btn-primary" [href]="base() + '#projects'">
              {{ t().primary }}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
            <a class="btn btn-ghost" [href]="base() + '#contact'">{{ t().secondary }}</a>
          </div>
        </div>
        </div>

        <div appReveal class="mt-20 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-6 font-mono text-[13px] text-muted">
          <span class="text-ink">{{ t().stackLabel }}</span>
          @for (item of stack; track item) {
            <span>{{ item }}</span>
          }
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  readonly lang = input.required<Lang>();
  protected readonly t = computed(() => CONTENT[this.lang()].hero);
  protected readonly base = computed(() => (this.lang() === 'en' ? '/' : '/es'));
  protected readonly stack = ['Angular', 'TypeScript', '.NET', 'Go', 'Ionic', 'PostgreSQL', 'Docker'];
}
