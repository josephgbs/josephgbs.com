import { ChangeDetectionStrategy, Component, ElementRef, computed, input, signal, viewChild } from '@angular/core';
import { Parallax, Reveal } from '../core/motion';
import { PROJECTS, Project } from '../data/projects';
import { CONTENT, Lang } from '../i18n/content';

@Component({
  selector: 'app-projects',
  imports: [Parallax, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="projects" class="border-t border-line">
      <div class="container-page py-24 sm:py-32">
      <div appReveal>
        <p class="eyebrow"><span class="text-accent">03</span> / {{ t().eyebrow }}</p>
        <h2 class="section-title mt-4">{{ t().title }}</h2>
        <p class="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-muted">{{ t().body }}</p>
      </div>

      @for (p of projects; track p.slug; let first = $first) {
        <article
          [class]="first ? 'mt-16' : 'mt-24 border-t border-line pt-24'"
          [attr.aria-labelledby]="'project-' + p.slug"
        >
          <div appReveal class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p class="font-mono text-[12.5px] text-accent">{{ p.label[lang()] }}</p>
              <div class="mt-3 flex flex-wrap items-center gap-3">
                <h3 [id]="'project-' + p.slug" class="text-4xl font-semibold tracking-[-0.03em]">{{ p.name }}</h3>
                @if (p.status) {
                  <span class="inline-flex h-7 items-center gap-2 rounded-full border border-line bg-surface px-3 font-mono text-[12px] text-ink">
                    <span class="relative flex size-1.5">
                      <span class="absolute inline-flex size-full animate-ping rounded-full bg-amber-500 opacity-60 motion-reduce:hidden"></span>
                      <span class="relative inline-flex size-1.5 rounded-full bg-amber-500"></span>
                    </span>
                    {{ p.status[lang()] }}
                  </span>
                }
              </div>
              <p class="mt-2 text-lg text-muted">{{ p.tagline[lang()] }}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              @if (p.url) {
                <a class="btn btn-primary" [href]="p.url" target="_blank" rel="noopener">
                  {{ t().visit }}
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </a>
              }
              @if (p.repo) {
                <a class="btn btn-ghost" [href]="p.repo" target="_blank" rel="noopener">{{ t().code }}</a>
              }
            </div>
          </div>

          <!-- Desktop + phone composition; both drift at different speeds for a little depth. -->
          <div class="relative mt-10 pb-10 sm:pb-16 sm:pr-16">
            <div [appParallax]="0.06" [max]="28">
              <button
                type="button"
                class="frame block w-full cursor-zoom-in p-0 text-left"
                [attr.aria-label]="t().screenshots"
                (click)="openGallery(p, -1)"
              >
                <div class="flex h-8 items-center gap-1.5 border-b border-line px-3" aria-hidden="true">
                  <span class="size-2 rounded-full bg-line"></span>
                  <span class="size-2 rounded-full bg-line"></span>
                  <span class="size-2 rounded-full bg-line"></span>
                  @if (p.url) {
                    <span class="ml-2 font-mono text-[11px] text-muted">{{ host(p.url) }}</span>
                  }
                </div>
                <img
                  class="block h-auto w-full dark:hidden"
                  [src]="p.cover.desktop.light"
                  [width]="p.cover.desktop.width"
                  [height]="p.cover.desktop.height"
                  [alt]="p.cover.desktop.alt[lang()]"
                  fetchpriority="high"
                />
                <img
                  class="hidden h-auto w-full dark:block"
                  [src]="p.cover.desktop.dark"
                  [width]="p.cover.desktop.width"
                  [height]="p.cover.desktop.height"
                  [alt]="p.cover.desktop.alt[lang()]"
                />
              </button>
            </div>
            @if (p.cover.mobile; as m) {
              <div class="absolute bottom-0 right-0 w-[24%] max-w-[230px] sm:w-[22%]" [appParallax]="-0.18" [max]="72">
                <div class="frame rounded-[22px] p-1.5 sm:rounded-[28px] sm:p-2">
                  <img class="block h-auto w-full rounded-[16px] dark:hidden sm:rounded-[20px]" [src]="m.light" [width]="m.width" [height]="m.height" [alt]="m.alt[lang()]" loading="lazy" />
                  <img class="hidden h-auto w-full rounded-[16px] dark:block sm:rounded-[20px]" [src]="m.dark" [width]="m.width" [height]="m.height" [alt]="m.alt[lang()]" loading="lazy" />
                </div>
              </div>
            }
          </div>

          <div appReveal class="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <p class="text-[17px] leading-relaxed">{{ p.description[lang()] }}</p>
              @if (p.gallery.length) {
                <button type="button" class="btn btn-ghost mt-6" (click)="openGallery(p, 0)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <circle cx="9" cy="10" r="2" />
                    <path d="M21 16l-5-5-9 9" />
                  </svg>
                  {{ t().screenshots }} ({{ p.gallery.length }})
                </button>
              }
            </div>
            <div class="space-y-8">
              <div>
                <h4 class="eyebrow">{{ t().features }}</h4>
                <ul class="mt-4 space-y-2.5">
                  @for (f of p.features[lang()]; track f) {
                    <li class="flex gap-3 leading-relaxed text-muted">
                      <span class="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
                      <span>{{ f }}</span>
                    </li>
                  }
                </ul>
              </div>
              <div>
                <h4 class="eyebrow">{{ p.status ? t().plannedStack : t().stack }}</h4>
                <div class="mt-4 flex flex-wrap gap-2">
                  @for (s of p.stack; track s) {
                    <span class="tag">{{ s }}</span>
                  }
                </div>
              </div>
            </div>
          </div>
        </article>
      }

      @if (projects.length < 3) {
        <div appReveal class="mt-16 flex items-center gap-4 rounded-2xl border border-dashed border-line px-6 py-6 sm:px-8">
          <span class="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-line text-muted" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>
          </span>
          <div>
            <p class="font-medium">{{ t().comingTitle }}</p>
            <p class="text-sm text-muted">{{ t().comingBody }}</p>
          </div>
        </div>
      }
      </div>
    </section>

    <dialog
      #gallery
      class="m-auto w-[min(1200px,94vw)] max-w-none rounded-2xl border border-line bg-surface p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      [attr.aria-label]="t().galleryTitle"
      (click)="onBackdrop($event)"
      (keydown)="onGalleryKey($event)"
      (close)="galleryProject.set(null)"
    >
      @if (current(); as shot) {
        <div class="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
          <p class="min-w-0 truncate text-sm">
            <span class="font-mono text-muted">{{ index() + 1 }} {{ t().of }} {{ shots().length }}</span>
            <span class="ml-3">{{ shot.alt[lang()] }}</span>
          </p>
          <div class="flex shrink-0 items-center gap-1">
            <button type="button" class="icon-btn" [attr.aria-label]="t().previous" (click)="step(-1)">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" class="icon-btn" [attr.aria-label]="t().next" (click)="step(1)">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </button>
            <button type="button" class="icon-btn" [attr.aria-label]="t().close" (click)="gallery.close()">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        </div>
        <img class="block h-auto max-h-[80vh] w-full object-contain dark:hidden" [src]="shot.light" [width]="shot.width" [height]="shot.height" [alt]="shot.alt[lang()]" />
        <img class="hidden h-auto max-h-[80vh] w-full object-contain dark:block" [src]="shot.dark" [width]="shot.width" [height]="shot.height" [alt]="shot.alt[lang()]" />
      }
    </dialog>
  `,
})
export class Projects {
  readonly lang = input.required<Lang>();
  protected readonly t = computed(() => CONTENT[this.lang()].projects);
  protected readonly projects = PROJECTS;

  private readonly gallery = viewChild.required<ElementRef<HTMLDialogElement>>('gallery');
  protected readonly galleryProject = signal<Project | null>(null);
  protected readonly index = signal(0);
  /** The cover comes first, then the project's gallery. */
  protected readonly shots = computed(() => {
    const p = this.galleryProject();
    return p ? [p.cover.desktop, ...p.gallery] : [];
  });
  protected readonly current = computed(() => this.shots()[this.index()]);

  protected host(url: string): string {
    return new URL(url).host;
  }

  /** `galleryIndex` -1 opens on the cover; 0+ opens on that gallery image. */
  protected openGallery(project: Project, galleryIndex: number): void {
    this.galleryProject.set(project);
    this.index.set(galleryIndex + 1);
    this.gallery().nativeElement.showModal();
  }

  protected step(delta: number): void {
    const n = this.shots().length;
    this.index.update((i) => (i + delta + n) % n);
  }

  protected onGalleryKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') this.step(1);
    else if (event.key === 'ArrowLeft') this.step(-1);
  }

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.gallery().nativeElement) this.gallery().nativeElement.close();
  }
}
