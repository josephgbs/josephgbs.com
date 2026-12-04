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
        <p class="eyebrow"><span class="text-accent">02</span> / {{ t().eyebrow }}</p>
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

    <!-- Full-screen lightbox: big side arrows (desktop), big bottom controls (phone), swipe, keyboard and thumbnails. -->
    <dialog
      #gallery
      class="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-black/92 p-0 text-white backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      [attr.aria-label]="t().galleryTitle"
      (keydown)="onGalleryKey($event)"
      (close)="galleryProject.set(null)"
    >
      @if (current(); as shot) {
        <div class="flex h-full flex-col">
          <div class="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p class="min-w-0 text-sm">
              <span class="font-mono text-white/60">{{ index() + 1 }} / {{ shots().length }}</span>
              <span class="ml-3 hidden text-white/90 sm:inline">{{ shot.alt[lang()] }}</span>
            </p>
            <button type="button" class="lightbox-btn size-11" [attr.aria-label]="t().close" (click)="gallery.close()">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>

          <div
            class="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-24"
            (click)="onStageClick($event)"
            (touchstart)="onTouchStart($event)"
            (touchend)="onTouchEnd($event)"
          >
            <img class="max-h-full max-w-full rounded-lg object-contain shadow-2xl dark:hidden" [src]="shot.light" [width]="shot.width" [height]="shot.height" [alt]="shot.alt[lang()]" />
            <img class="hidden max-h-full max-w-full rounded-lg object-contain shadow-2xl dark:block" [src]="shot.dark" [width]="shot.width" [height]="shot.height" [alt]="shot.alt[lang()]" />

            <button type="button" class="lightbox-btn absolute left-5 top-1/2 hidden size-14 -translate-y-1/2 sm:inline-flex" [attr.aria-label]="t().previous" (click)="step(-1)">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" class="lightbox-btn absolute right-5 top-1/2 hidden size-14 -translate-y-1/2 sm:inline-flex" [attr.aria-label]="t().next" (click)="step(1)">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </div>

          <p class="px-5 pt-3 text-center text-sm text-white/90 sm:hidden">{{ shot.alt[lang()] }}</p>

          <!-- Phone: large prev / next with the dots between them. -->
          <div class="flex items-center justify-between gap-4 px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-3 sm:hidden">
            <button type="button" class="lightbox-btn size-14" [attr.aria-label]="t().previous" (click)="step(-1)">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <div class="flex flex-wrap justify-center gap-1.5" aria-hidden="true">
              @for (s of shots(); track $index) {
                <span class="h-1.5 rounded-full transition-all" [class]="$index === index() ? 'w-5 bg-white' : 'w-1.5 bg-white/35'"></span>
              }
            </div>
            <button type="button" class="lightbox-btn size-14" [attr.aria-label]="t().next" (click)="step(1)">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </div>

          <!-- Tablet/desktop: thumbnails. -->
          <div class="hidden justify-center gap-2 overflow-x-auto px-6 pb-5 pt-4 sm:flex">
            @for (s of shots(); track $index) {
              <button
                type="button"
                class="h-14 w-[90px] shrink-0 cursor-pointer overflow-hidden rounded-md p-0 ring-offset-2 ring-offset-black transition-opacity"
                [class]="$index === index() ? 'opacity-100 ring-2 ring-white' : 'opacity-45 hover:opacity-80'"
                [attr.aria-label]="s.alt[lang()]"
                [attr.aria-current]="$index === index() ? 'true' : null"
                (click)="index.set($index)"
              >
                <img class="size-full object-cover object-top dark:hidden" [src]="s.light" alt="" loading="lazy" />
                <img class="hidden size-full object-cover object-top dark:block" [src]="s.dark" alt="" loading="lazy" />
              </button>
            }
          </div>
        </div>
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

  /** Clicking the empty area around the image closes the lightbox. */
  protected onStageClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.gallery().nativeElement.close();
  }

  private touchX: number | null = null;

  protected onTouchStart(event: TouchEvent): void {
    this.touchX = event.touches[0]?.clientX ?? null;
  }

  /** Horizontal swipe of 50px or more changes the screenshot. */
  protected onTouchEnd(event: TouchEvent): void {
    const end = event.changedTouches[0]?.clientX;
    if (this.touchX === null || end === undefined) return;
    const dx = end - this.touchX;
    this.touchX = null;
    if (Math.abs(dx) >= 50) this.step(dx < 0 ? 1 : -1);
  }
}
