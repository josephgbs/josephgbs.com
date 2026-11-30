import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

/** Light/dark theme. The initial class is applied by the inline script in index.html before first paint. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  readonly isDark = signal(this.doc.documentElement.classList.contains('dark'));

  /** Re-reads the class set by the inline script (the prerendered HTML can't know the visitor's choice). */
  sync(): void {
    this.isDark.set(this.doc.documentElement.classList.contains('dark'));
  }

  toggle(): void {
    const dark = !this.isDark();
    this.isDark.set(dark);
    this.doc.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked (private mode); the choice then lasts for this visit only.
    }
  }
}
