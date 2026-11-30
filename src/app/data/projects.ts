import { Lang } from '../i18n/content';

/** An image that has a version for each theme. */
export interface ThemedImage {
  dark: string;
  light: string;
  width: number;
  height: number;
  alt: Record<Lang, string>;
}

export interface Project {
  slug: string;
  name: string;
  featured: boolean;
  url?: string;
  repo?: string;
  tagline: Record<Lang, string>;
  description: Record<Lang, string>;
  features: Record<Lang, string[]>;
  stack: string[];
  /** Main composition: a desktop screenshot with an optional phone screenshot over its corner. */
  cover: { desktop: ThemedImage; mobile?: ThemedImage };
  gallery: ThemedImage[];
}

const lenspendShot = (name: string, alt: Record<Lang, string>): ThemedImage => ({
  dark: `/projects/lenspend/${name}-desktop-dark.png`,
  light: `/projects/lenspend/${name}-desktop-light.png`,
  width: 2880,
  height: 1800,
  alt,
});

/** Add a project by appending an entry. The first featured one is shown large. */
export const PROJECTS: Project[] = [
  {
    slug: 'lenspend',
    name: 'Lenspend',
    featured: true,
    url: 'https://lenspend.com',
    repo: 'https://github.com/josephgbs/lenspend',
    tagline: { en: 'Focus your spending.', es: 'Enfocá tus gastos.' },
    description: {
      en: 'A personal finance PWA to track income and expenses, explore them through interactive charts and know how many months your savings cover.',
      es: 'Una PWA de finanzas personales para registrar ingresos y gastos, explorarlos con gráficos interactivos y saber cuántos meses cubre tu ahorro.',
    },
    features: {
      en: [
        'Bank emails turned into transactions automatically, plus CSV import',
        'Multi-currency budgets and reports (CRC / USD)',
        'Emergency-fund runway, annual provisions and card cut-off dates',
        'Privacy by design: encrypted emails and masked card numbers',
      ],
      es: [
        'Correos del banco convertidos en movimientos automáticamente, más importación CSV',
        'Presupuestos y reportes multimoneda (CRC / USD)',
        'Colchón de emergencia, provisiones anuales y fechas de corte de tarjetas',
        'Privacidad desde el diseño: correos cifrados y tarjetas enmascaradas',
      ],
    },
    stack: [
      'Angular 21',
      'Signals',
      'PWA',
      'Tailwind CSS',
      '.NET 10',
      'EF Core',
      'PostgreSQL',
      'Docker',
      'Cloudflare Workers',
      'GitHub Actions',
    ],
    cover: {
      desktop: lenspendShot('home', {
        en: 'Lenspend dashboard with income, spending, savings and emergency-fund cards and a 12-month chart',
        es: 'Panel de Lenspend con ingresos, gastos, ahorro, colchón de emergencia y un gráfico de 12 meses',
      }),
      mobile: {
        dark: '/projects/lenspend/home-mobile-dark.png',
        light: '/projects/lenspend/home-mobile-light.png',
        width: 780,
        height: 1688,
        alt: { en: 'Lenspend home on a phone', es: 'Inicio de Lenspend en un teléfono' },
      },
    },
    gallery: [
      lenspendShot('analysis', {
        en: 'Analysis: yearly spending heatmap and spending by category',
        es: 'Análisis: mapa de calor anual y gasto por categoría',
      }),
      lenspendShot('budgets', { en: 'Monthly budgets by category', es: 'Presupuestos mensuales por categoría' }),
      lenspendShot('emergency-fund', {
        en: 'Emergency fund: how many months the savings cover',
        es: 'Colchón de emergencia: cuántos meses cubre el ahorro',
      }),
      lenspendShot('transactions', {
        en: 'Transactions with filters, categories and currencies',
        es: 'Movimientos con filtros, categorías y monedas',
      }),
    ],
  },
];
