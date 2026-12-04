import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, input, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../core/theme.service';
import { CONTENT, HOME_PATH, Lang } from '../i18n/content';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      [href]="base() + '#main'"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
      >{{ t().skip }}</a
    >
    <header class="inverse sticky top-0 z-40 border-b border-line bg-[var(--header)] text-ink backdrop-blur-md">
      <div class="container-page flex h-16 items-center justify-between gap-4">
        <a [href]="base() + '#top'" class="flex items-center gap-2.5 text-ink no-underline">
          <span
            class="inline-flex size-8 items-center justify-center rounded-lg bg-primary font-mono text-[13px] font-medium text-on-primary"
            aria-hidden="true"
            >jg</span
          >
          <span class="text-[15px] font-semibold tracking-tight">Joseph Garcia</span>
        </a>

        <nav class="hidden items-center gap-7 md:flex" aria-label="Main">
          @for (item of links(); track item.id) {
            <a [href]="base() + '#' + item.id" class="text-sm text-muted transition-colors hover:text-ink">{{
              item.label
            }}</a>
          }
        </nav>

        <div class="flex items-center gap-1">
          <div class="mr-1 flex items-center rounded-lg border border-line p-0.5 font-mono text-[12px]" role="group" aria-label="Language">
            @for (l of langs; track l.code) {
              <a
                [routerLink]="l.path"
                [attr.hreflang]="l.code"
                [attr.lang]="l.code"
                [attr.aria-current]="l.code === lang() ? 'page' : null"
                (click)="rememberLang(l.code)"
                class="inline-flex h-8 min-w-9 items-center justify-center rounded-md px-2 font-medium text-muted transition-colors hover:bg-hover hover:text-ink aria-[current=page]:bg-active aria-[current=page]:text-ink aria-[current=page]:shadow-sm aria-[current=page]:ring-1 aria-[current=page]:ring-line-strong"
                >{{ l.label }}</a
              >
            }
          </div>
          <button
            type="button"
            class="icon-btn"
            [attr.aria-label]="theme.isDark() ? t().toLight : t().toDark"
            (click)="theme.toggle()"
          >
            <svg class="hidden dark:block" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg class="dark:hidden" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
            </svg>
          </button>
          <button
            type="button"
            class="icon-btn md:hidden"
            [attr.aria-label]="t().openMenu"
            aria-haspopup="dialog"
            (click)="menu.showModal()"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>

    <dialog
      #menu
      class="m-0 ml-auto h-dvh max-h-none w-[min(320px,85vw)] border-0 border-l border-line bg-surface p-0 text-ink backdrop:bg-black/40 backdrop:backdrop-blur-sm"
      [attr.aria-label]="t().openMenu"
      (click)="onBackdrop($event)"
    >
      <div class="flex h-16 items-center justify-end px-4">
        <button type="button" class="icon-btn" [attr.aria-label]="t().closeMenu" (click)="menu.close()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <nav class="flex flex-col px-4 pb-6" aria-label="Main">
        @for (item of links(); track item.id) {
          <a
            [href]="base() + '#' + item.id"
            class="flex h-12 items-center border-b border-line px-2 text-lg font-medium text-ink"
            (click)="menu.close()"
            >{{ item.label }}</a
          >
        }
      </nav>
    </dialog>
  `,
})
export class SiteHeader {
  readonly lang = input.required<Lang>();
  protected readonly theme = inject(ThemeService);
  private readonly menuRef = viewChild.required<ElementRef<HTMLDialogElement>>('menu');

  protected readonly t = computed(() => CONTENT[this.lang()].nav);
  protected readonly base = computed(() => (this.lang() === 'en' ? '/' : '/es'));
  /** English first: it is the site's default language. */
  protected readonly langs = [
    { code: 'en', label: 'EN', path: HOME_PATH.en },
    { code: 'es', label: 'ES', path: HOME_PATH.es },
  ] as const;
  protected readonly links = computed(() => {
    const t = this.t();
    return [
      { id: 'work', label: t.work },
      { id: 'projects', label: t.projects },
      { id: 'contact', label: t.contact },
    ];
  });

  /** An explicit choice beats browser-language detection on later visits (see the inline script in index.html). */
  protected rememberLang(code: Lang): void {
    try {
      localStorage.setItem('lang', code);
    } catch {
      // Storage blocked: detection simply runs again next visit.
    }
  }

  /** Clicking the dimmed backdrop (the dialog element itself, outside its content) closes the menu. */
  protected onBackdrop(event: MouseEvent): void {
    const dialog = this.menuRef().nativeElement;
    if (event.target === dialog) dialog.close();
  }
}
