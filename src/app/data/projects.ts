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
  /** Small line above the name, e.g. "Featured · Personal product". */
  label: Record<Lang, string>;
  /** Set for unfinished projects: shown as a badge next to the name, and the stack is labelled as planned. */
  status?: Record<Lang, string>;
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

/** Same image in both themes (e.g. design mockups that only exist in one theme). */
const ordoShot = (name: string, alt: Record<Lang, string>): ThemedImage => ({
  dark: `/projects/ordo/ordo-${name}.png`,
  light: `/projects/ordo/ordo-${name}.png`,
  width: 2880,
  height: 1800,
  alt,
});

/** Add a project by appending an entry. Projects are shown in this order. */
export const PROJECTS: Project[] = [
  {
    slug: 'lenspend',
    name: 'Lenspend',
    featured: true,
    label: { en: 'Featured · Personal product', es: 'Destacado · Producto propio' },
    url: 'https://lenspend.com',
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
  {
    slug: 'ordo',
    name: 'Ordo',
    featured: false,
    label: { en: 'SaaS · Design & architecture phase', es: 'SaaS · Fase de diseño y arquitectura' },
    status: { en: 'In progress', es: 'En progreso' },
    tagline: {
      en: 'Inventory, invoicing and point of sale for small businesses in Costa Rica.',
      es: 'Inventario, facturación y punto de venta para pequeños negocios en Costa Rica.',
    },
    description: {
      en: 'A multi-tenant SaaS for hardware stores and small retailers: point of sale, quotes, cash register, inventory with a full movement ledger, purchasing, delivery tracking and electronic invoicing with Costa Rica’s tax authority. Each company turns on only the modules it needs. Mockups and the technical plan are done; implementation is starting.',
      es: 'Un SaaS multiempresa para ferreterías y pequeños comercios: punto de venta, proformas, caja, inventario con kardex completo, compras, seguimiento de entregas y facturación electrónica con Hacienda. Cada empresa activa solo los módulos que necesita. Los mockups y el plan técnico están listos; la implementación está empezando.',
    },
    features: {
      en: [
        'Keyboard- and barcode-first point of sale with live stock across branches',
        'Inventory as an immutable movement ledger; purchasing with weighted average cost',
        'Async electronic invoicing (Hacienda v4.4) through an Outbox and background worker',
        'Modular monolith with DDD bounded contexts; tenant isolation with EF Core filters and PostgreSQL Row-Level Security',
      ],
      es: [
        'Punto de venta pensado para teclado y lector de barras, con existencias de todas las sucursales',
        'Inventario como un registro inmutable de movimientos; compras con costo promedio ponderado',
        'Facturación electrónica asíncrona (Hacienda v4.4) con Outbox y un worker en segundo plano',
        'Monolito modular con bounded contexts (DDD); aislamiento por empresa con filtros de EF Core y Row-Level Security de PostgreSQL',
      ],
    },
    stack: ['.NET 10', 'ASP.NET Core', 'Angular 21', 'Nx', 'PostgreSQL', 'EF Core', 'Dapper', 'Keycloak', '.NET Aspire', 'Docker', 'GitHub Actions'],
    cover: {
      desktop: ordoShot('02-punto-de-venta', {
        en: 'Ordo point of sale: product search with live stock and the sale summary',
        es: 'Punto de venta de Ordo: búsqueda de productos con existencias y resumen de la venta',
      }),
    },
    gallery: [
      ordoShot('03-proforma', { en: 'Branded quote, sent by WhatsApp', es: 'Proforma con marca, enviada por WhatsApp' }),
      ordoShot('04-caja', { en: 'Cash register: split payments and shift close', es: 'Caja: pagos mixtos y cierre de turno' }),
      ordoShot('05-producto-inventario', {
        en: 'Product sheet with tax data, margin and movement ledger',
        es: 'Ficha de producto con datos fiscales, margen y kardex',
      }),
      ordoShot('07-toma-fisica-tablet', {
        en: 'Stock count on a tablet using the camera',
        es: 'Toma física en tablet usando la cámara',
      }),
      ordoShot('08-app-chofer', { en: 'Driver app: deliveries and proof of delivery', es: 'App del chofer: entregas y comprobante' }),
      ordoShot('09-reportes', { en: 'Daily dashboard', es: 'Tablero del día' }),
      ordoShot('10-modulos-factura-electronica', {
        en: 'Per-company modules and the e-invoice flow',
        es: 'Módulos por empresa y flujo de factura electrónica',
      }),
    ],
  },
];
