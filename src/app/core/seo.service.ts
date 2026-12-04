import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CONTENT, HOME_PATH, LANGS, Lang } from '../i18n/content';

export const SITE_URL = 'https://josephgbs.com';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  apply(lang: Lang): void {
    const { title, description, locale } = CONTENT[lang].meta;
    const url = SITE_URL + HOME_PATH[lang];
    const image = `${SITE_URL}/og-${lang}.png`;

    this.doc.documentElement.lang = lang;
    this.title.setTitle(title);

    const tags: Record<string, string> = {
      description,
      'og:type': 'website',
      'og:site_name': 'Joseph Garcia',
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'og:image': image,
      'og:locale': locale,
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image,
    };
    for (const [key, content] of Object.entries(tags)) {
      const attr = key.startsWith('og:') ? 'property' : 'name';
      this.meta.updateTag({ [attr]: key, content });
    }

    this.doc.head.querySelectorAll('link[data-seo], script[data-seo]').forEach((el) => el.remove());
    this.addLink({ rel: 'canonical', href: url });
    for (const l of LANGS) {
      this.addLink({ rel: 'alternate', hreflang: l, href: SITE_URL + HOME_PATH[l] });
    }
    this.addLink({ rel: 'alternate', hreflang: 'x-default', href: SITE_URL + HOME_PATH.en });

    const person = this.doc.createElement('script');
    person.type = 'application/ld+json';
    person.setAttribute('data-seo', '');
    person.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Joseph Garcia',
      alternateName: ['Joseph Garcia Barrantes', 'josephgbs'],
      jobTitle: lang === 'es' ? 'Desarrollador Full-Stack' : 'Full-Stack Developer',
      url,
      address: { '@type': 'PostalAddress', addressCountry: 'CR' },
      sameAs: ['https://github.com/josephgbs', 'https://www.linkedin.com/in/joseph-garcia-barrantes'],
    });
    this.doc.head.appendChild(person);
  }

  private addLink(attrs: Record<string, string>): void {
    const link = this.doc.createElement('link');
    for (const [k, v] of Object.entries(attrs)) link.setAttribute(k, v);
    link.setAttribute('data-seo', '');
    this.doc.head.appendChild(link);
  }
}
