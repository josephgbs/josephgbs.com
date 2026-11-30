import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';
import { CONTENT } from './i18n/content';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Home], providers: [provideRouter([])] }).compileComponents();
  });

  it('renders the English hero by default', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const h1 = (fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent ?? '';
    expect(h1).toContain(CONTENT.en.hero.titleStrong);
  });

  it('renders Spanish content when lang is es', async () => {
    const fixture = TestBed.createComponent(Home);
    fixture.componentRef.setInput('lang', 'es');
    await fixture.whenStable();
    const h1 = (fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent ?? '';
    expect(h1).toContain(CONTENT.es.hero.titleStrong);
    expect(document.documentElement.lang).toBe('es');
  });

  it('never mentions years in the visible copy', () => {
    for (const lang of ['en', 'es'] as const) {
      expect(JSON.stringify(CONTENT[lang])).not.toMatch(/\b(19|20)\d{2}\b/);
    }
  });
});
