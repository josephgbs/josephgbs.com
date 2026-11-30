import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Reveal } from '../core/motion';
import { CONTENT, Lang } from '../i18n/content';

@Component({
  selector: 'app-skills',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="inverse border-t border-line bg-band text-ink">
      <div class="container-page py-24 sm:py-32">
      <div appReveal>
        <p class="eyebrow"><span class="text-accent">04</span> / {{ t().eyebrow }}</p>
        <h2 class="section-title mt-4">{{ t().title }}</h2>
      </div>
      <dl appReveal class="mt-12 border-b border-line">
        @for (group of t().groups; track group.name) {
          <div class="grid gap-2 border-t border-line py-5 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6">
            <dt class="font-mono text-[13px] text-muted sm:pt-0.5">{{ group.name }}</dt>
            <dd class="flex flex-wrap gap-x-5 gap-y-1.5">
              @for (item of group.items; track item) {
                <span>{{ item }}</span>
              }
            </dd>
          </div>
        }
      </dl>
      </div>
    </section>
  `,
})
export class Skills {
  readonly lang = input.required<Lang>();
  protected readonly t = computed(() => CONTENT[this.lang()].skills);
}

@Component({
  selector: 'app-contact',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="border-t border-line">
      <div class="container-page py-24 sm:py-32">
      <div appReveal class="inverse rounded-3xl border border-line bg-surface/95 px-6 py-14 text-ink shadow-xl backdrop-blur-sm sm:px-14 sm:py-20">
        <p class="eyebrow"><span class="text-accent">05</span> / {{ t().eyebrow }}</p>
        <h2 class="mt-4 max-w-[16ch] text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
          {{ t().title }}
        </h2>
        <p class="mt-5 max-w-[48ch] text-[17px] leading-relaxed text-muted">{{ t().body }}</p>

        <a
          href="mailto:hello@josephgbs.com"
          class="link mt-10 inline-flex items-center gap-3 text-[clamp(1.25rem,3vw,1.75rem)] font-medium tracking-tight"
        >
          hello&#64;josephgbs.com
          <svg class="text-accent" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </a>

        <div class="mt-8 flex flex-wrap gap-2">
          <a class="btn btn-ghost" href="https://www.linkedin.com/in/joseph-garcia-barrantes" target="_blank" rel="noopener me">LinkedIn</a>
          <a class="btn btn-ghost" href="https://github.com/josephgbs" target="_blank" rel="noopener me">GitHub</a>
        </div>
      </div>
      </div>
    </section>

    <footer class="inverse border-t border-line bg-bg text-sm text-muted">
      <div class="container-page flex flex-wrap items-center justify-between gap-3 py-8">
        <span>© Joseph Garcia</span>
        <span class="font-mono text-[12.5px]">{{ footer().built }}</span>
      </div>
    </footer>
  `,
})
export class Contact {
  readonly lang = input.required<Lang>();
  protected readonly t = computed(() => CONTENT[this.lang()].contact);
  protected readonly footer = computed(() => CONTENT[this.lang()].footer);
}
