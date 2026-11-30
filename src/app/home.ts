import { ChangeDetectionStrategy, Component, OnInit, afterNextRender, inject, input } from '@angular/core';
import { SeoService } from './core/seo.service';
import { ThemeService } from './core/theme.service';
import { Lang } from './i18n/content';
import { Backdrop } from './sections/backdrop';
import { Expertise } from './sections/expertise';
import { Hero } from './sections/hero';
import { Journey } from './sections/journey';
import { Projects } from './sections/projects';
import { SiteHeader } from './sections/site-header';
import { Contact, Skills } from './sections/skills-contact';

@Component({
  selector: 'app-home',
  imports: [SiteHeader, Backdrop, Hero, Journey, Expertise, Projects, Skills, Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-site-header [lang]="lang()" />
    <main id="main" class="relative isolate">
      <app-backdrop />
      <app-hero [lang]="lang()" />
      <app-journey [lang]="lang()" />
      <app-expertise [lang]="lang()" />
      <app-projects [lang]="lang()" />
      <app-skills [lang]="lang()" />
      <app-contact [lang]="lang()" />
    </main>
  `,
})
export class Home implements OnInit {
  /** Bound from the route's `data.lang`. */
  readonly lang = input<Lang>('en');
  private readonly seo = inject(SeoService);

  constructor() {
    const theme = inject(ThemeService);
    afterNextRender(() => theme.sync());
  }

  ngOnInit(): void {
    this.seo.apply(this.lang());
  }
}
