export type Lang = 'en' | 'es';

export const LANGS: readonly Lang[] = ['en', 'es'];

/** Path of the home page for each language. English lives at the root. */
export const HOME_PATH: Record<Lang, string> = { en: '/', es: '/es' };

export interface ExpertiseArea {
  id: string;
  name: string;
  summary: string;
  metric: string;
  metricLabel: string;
  points: string[];
  tech: string[];
}

export interface Content {
  meta: { title: string; description: string; locale: string };
  nav: {
    journey: string;
    work: string;
    projects: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    toDark: string;
    toLight: string;
    switchLang: string;
    skip: string;
  };
  hero: {
    status: string;
    intro: string;
    titleStrong: string;
    titleSoft: string;
    body: string;
    primary: string;
    secondary: string;
    stackLabel: string;
  };
  journey: { eyebrow: string; title: string; body: string; steps: { title: string; body: string }[] };
  work: { eyebrow: string; title: string; body: string; areas: ExpertiseArea[] };
  projects: {
    eyebrow: string;
    title: string;
    body: string;
    featured: string;
    visit: string;
    code: string;
    screenshots: string;
    features: string;
    stack: string;
    galleryTitle: string;
    close: string;
    previous: string;
    next: string;
    of: string;
    comingTitle: string;
    comingBody: string;
  };
  skills: { eyebrow: string; title: string; groups: { name: string; items: string[] }[] };
  contact: { eyebrow: string; title: string; body: string };
  footer: { built: string };
}

const STACK = {
  frontend: ['Angular', 'TypeScript', 'Nx', 'Angular CDK', 'React', 'Tailwind CSS', 'Bootstrap'],
  mobile: ['Ionic', 'Capacitor', 'Angular', 'TypeScript'],
  backend: ['.NET', 'C#', 'Go', 'Laravel', 'Node.js', 'Express', 'OpenAPI', 'PostgreSQL'],
  fintech: ['Angular', '.NET', 'Jumio', 'Onfido', 'SQL'],
  automation: ['Python', 'C#', 'PowerShell', 'Power Automate', 'Playwright', 'Cypress', 'Selenium'],
  design: ['Figma', 'Tailwind CSS', 'Angular CDK'],
};

const en: Content = {
  meta: {
    title: 'Joseph Garcia · Full-Stack Developer',
    description:
      'Full-stack developer from Costa Rica building fast, well-architected web and mobile apps with Angular, .NET and Go.',
    locale: 'en_US',
  },
  nav: {
    journey: 'Journey',
    work: 'What I do',
    projects: 'Projects',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
    switchLang: 'Ver en español',
    skip: 'Skip to content',
  },
  hero: {
    status: 'Available for remote work',
    intro: 'Joseph Garcia · Full-stack developer · Costa Rica',
    titleStrong: 'I build fast, well-architected',
    titleSoft: 'web and mobile apps.',
    body: 'From Angular front ends to .NET and Go APIs. I care about clean architecture, real performance and interfaces people enjoy using.',
    primary: 'See my work',
    secondary: 'Get in touch',
    stackLabel: 'Daily stack',
  },
  journey: {
    eyebrow: 'Journey',
    title: 'It started with a game.',
    body: 'What began as a way to change how a game worked turned into a career building software people rely on.',
    steps: [
      {
        title: 'Minecraft plugins',
        body: 'My first real code: Java plugins for Minecraft servers. Players were my first users, and my first bug reports.',
      },
      {
        title: 'Discord bots',
        body: 'Bots for online communities, with commands, moderation tools and integrations with external APIs.',
      },
      {
        title: 'Formal studies',
        body: 'A technical diploma in software development, followed by a degree in Computer Engineering.',
      },
      {
        title: 'Automating the boring stuff',
        body: 'Scripts and workflows in Python, C#, Node.js and PowerShell that removed hours of repetitive work.',
      },
      {
        title: 'Shipping real products',
        body: 'Full-stack web and mobile apps in production, used by real customers on the web, Google Play and the App Store.',
      },
      {
        title: 'Building my own',
        body: 'Designing and shipping my own products end to end, like Lenspend.',
      },
    ],
  },
  work: {
    eyebrow: 'What I do',
    title: 'From the database to the pixel.',
    body: 'The areas I work in most, and what I have delivered in each.',
    areas: [
      {
        id: 'frontend',
        name: 'Frontend architecture',
        summary:
          'Angular applications built from scratch, with an architecture designed to grow: modular, predictable and easy for a team to work on.',
        metric: '−24%',
        metricLabel: 'page load time after performance work',
        points: [
          'Nx monorepos, signals-based state and the facade pattern',
          'Migrations up to Angular 21 and porting features between codebases',
          'Responsive interfaces with Tailwind CSS, Bootstrap and BEM',
        ],
        tech: STACK.frontend,
      },
      {
        id: 'mobile',
        name: 'Mobile apps',
        summary:
          'Cross-platform Android and iOS apps that share code and architecture with the web, set up from day one.',
        metric: '2 stores',
        metricLabel: 'apps live on Google Play and the App Store',
        points: [
          'Initial setup and architecture with Ionic and Capacitor',
          'One codebase for web, Android and iOS',
          'Native features through Capacitor plugins',
        ],
        tech: STACK.mobile,
      },
      {
        id: 'backend',
        name: 'Backend & APIs',
        summary: 'REST APIs and microservices designed to be secure and easy to consume.',
        metric: '4 stacks',
        metricLabel: '.NET, Go, Laravel and Node.js in production',
        points: [
          'APIs and microservices in .NET (C#), Go, PHP/Laravel and Node.js',
          'Token-based auth, OAuth2 and secure file uploads',
          'SQL stored procedures for efficient data handling',
        ],
        tech: STACK.backend,
      },
      {
        id: 'fintech',
        name: 'Fintech & payments',
        summary: 'Features where correctness and trust matter most: money, identity and customer rewards.',
        metric: '−95%',
        metricLabel: 'manual identity reviews',
        points: [
          'Payment gateway and processor integrations',
          'Automated KYC checks (Jumio, Onfido) inside reactive forms',
          'Rewards, bonus and marketing systems',
        ],
        tech: STACK.fintech,
      },
      {
        id: 'automation',
        name: 'Automation & quality',
        summary: 'Removing repetitive work and catching problems before users do.',
        metric: '−80%',
        metricLabel: 'repetitive manual work',
        points: [
          'Workflows with Python, C#, PowerShell and Power Automate',
          'End-to-end testing with Playwright, Cypress and Selenium',
          'Peer code reviews that raise the quality bar for the whole team',
        ],
        tech: STACK.automation,
      },
      {
        id: 'design',
        name: 'Product & design',
        summary: 'I enjoy the step before the code too: understanding the problem and designing the experience.',
        metric: 'Figma → prod',
        metricLabel: 'complete redesigns, start to finish',
        points: [
          'Full application redesigns, from UI/UX to implementation',
          'Interactive Figma prototypes to validate ideas early',
          'Consistent, accessible interfaces',
        ],
        tech: STACK.design,
      },
    ],
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Selected work.',
    body: 'Products I have designed and built end to end.',
    featured: 'Featured · Personal product',
    visit: 'Visit site',
    code: 'Source code',
    screenshots: 'View screenshots',
    features: 'Highlights',
    stack: 'Built with',
    galleryTitle: 'Screenshots',
    close: 'Close',
    previous: 'Previous screenshot',
    next: 'Next screenshot',
    of: 'of',
    comingTitle: 'More projects coming soon',
    comingBody: 'Something new is in the works.',
  },
  skills: {
    eyebrow: 'Toolbox',
    title: 'Technologies I work with.',
    groups: [
      { name: 'Languages', items: ['TypeScript', 'JavaScript', 'C#', 'Go', 'PHP', 'Python', 'Java', 'SQL'] },
      { name: 'Frontend', items: ['Angular', 'Angular CDK', 'Nx', 'React', 'Tailwind CSS', 'Bootstrap'] },
      { name: 'Mobile', items: ['Ionic', 'Capacitor'] },
      { name: 'Backend', items: ['.NET', 'Laravel', 'Node.js', 'Express', 'OpenAPI'] },
      { name: 'Databases', items: ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB'] },
      { name: 'Cloud & DevOps', items: ['AWS', 'Docker', 'Git', 'GitHub Actions', 'Cloudflare'] },
      { name: 'Testing', items: ['Playwright', 'Cypress', 'Selenium'] },
      { name: 'Tools', items: ['Figma', 'Power Automate'] },
      { name: 'Spoken', items: ['English (C1)', 'Spanish (native)'] },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s build something together.',
    body: 'Open to remote roles and freelance projects. Email is the fastest way to reach me.',
  },
  footer: { built: 'Built with Angular' },
};

const es: Content = {
  meta: {
    title: 'Joseph Garcia · Desarrollador Full-Stack',
    description:
      'Desarrollador full-stack de Costa Rica que construye apps web y móviles rápidas y bien diseñadas con Angular, .NET y Go.',
    locale: 'es_CR',
  },
  nav: {
    journey: 'Trayectoria',
    work: 'Qué hago',
    projects: 'Proyectos',
    contact: 'Contacto',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    toDark: 'Cambiar a tema oscuro',
    toLight: 'Cambiar a tema claro',
    switchLang: 'View in English',
    skip: 'Saltar al contenido',
  },
  hero: {
    status: 'Disponible para trabajo remoto',
    intro: 'Joseph Garcia · Desarrollador full-stack · Costa Rica',
    titleStrong: 'Construyo apps rápidas',
    titleSoft: 'con arquitectura sólida, para web y móvil.',
    body: 'Desde front ends en Angular hasta APIs en .NET y Go. Me importan la arquitectura limpia, el rendimiento real y las interfaces que la gente disfruta usar.',
    primary: 'Ver mi trabajo',
    secondary: 'Contactarme',
    stackLabel: 'Stack diario',
  },
  journey: {
    eyebrow: 'Trayectoria',
    title: 'Todo empezó con un juego.',
    body: 'Lo que comenzó como una forma de cambiar cómo funcionaba un juego se convirtió en una carrera creando software del que la gente depende.',
    steps: [
      {
        title: 'Plugins de Minecraft',
        body: 'Mi primer código real: plugins en Java para servidores de Minecraft. Los jugadores fueron mis primeros usuarios, y mis primeros reportes de bugs.',
      },
      {
        title: 'Bots de Discord',
        body: 'Bots para comunidades en línea, con comandos, herramientas de moderación e integraciones con APIs externas.',
      },
      {
        title: 'Estudios formales',
        body: 'Un diploma técnico en desarrollo de software y luego la carrera de Ingeniería Informática.',
      },
      {
        title: 'Automatizar lo aburrido',
        body: 'Scripts y flujos en Python, C#, Node.js y PowerShell que eliminaron horas de trabajo repetitivo.',
      },
      {
        title: 'Productos reales en producción',
        body: 'Apps web y móviles full-stack usadas por clientes reales en la web, Google Play y App Store.',
      },
      {
        title: 'Mis propios productos',
        body: 'Diseño y lanzo mis propios productos de principio a fin, como Lenspend.',
      },
    ],
  },
  work: {
    eyebrow: 'Qué hago',
    title: 'De la base de datos al píxel.',
    body: 'Las áreas en las que más trabajo y lo que he entregado en cada una.',
    areas: [
      {
        id: 'frontend',
        name: 'Arquitectura frontend',
        summary:
          'Aplicaciones Angular desde cero, con una arquitectura pensada para crecer: modular, predecible y fácil de trabajar en equipo.',
        metric: '−24%',
        metricLabel: 'en tiempo de carga tras optimizar',
        points: [
          'Monorepos con Nx, estado con signals y patrón facade',
          'Migraciones hasta Angular 21 y portado de funcionalidades entre proyectos',
          'Interfaces responsive con Tailwind CSS, Bootstrap y BEM',
        ],
        tech: STACK.frontend,
      },
      {
        id: 'mobile',
        name: 'Apps móviles',
        summary:
          'Apps multiplataforma para Android e iOS que comparten código y arquitectura con la web desde el primer día.',
        metric: '2 tiendas',
        metricLabel: 'apps publicadas en Google Play y App Store',
        points: [
          'Configuración inicial y arquitectura con Ionic y Capacitor',
          'Un solo código para web, Android e iOS',
          'Funciones nativas con plugins de Capacitor',
        ],
        tech: STACK.mobile,
      },
      {
        id: 'backend',
        name: 'Backend y APIs',
        summary: 'APIs REST y microservicios seguros y fáciles de consumir.',
        metric: '4 stacks',
        metricLabel: '.NET, Go, Laravel y Node.js en producción',
        points: [
          'APIs y microservicios en .NET (C#), Go, PHP/Laravel y Node.js',
          'Autenticación con tokens, OAuth2 y subida segura de archivos',
          'Procedimientos almacenados SQL para un manejo eficiente de datos',
        ],
        tech: STACK.backend,
      },
      {
        id: 'fintech',
        name: 'Fintech y pagos',
        summary: 'Funcionalidades donde la precisión y la confianza importan: dinero, identidad y recompensas.',
        metric: '−95%',
        metricLabel: 'revisiones manuales de identidad',
        points: [
          'Integración de pasarelas y procesadores de pago',
          'Verificación KYC automatizada (Jumio, Onfido) en formularios reactivos',
          'Sistemas de recompensas, bonos y marketing',
        ],
        tech: STACK.fintech,
      },
      {
        id: 'automation',
        name: 'Automatización y calidad',
        summary: 'Eliminar trabajo repetitivo y detectar problemas antes que los usuarios.',
        metric: '−80%',
        metricLabel: 'de trabajo manual repetitivo',
        points: [
          'Flujos con Python, C#, PowerShell y Power Automate',
          'Pruebas end-to-end con Playwright, Cypress y Selenium',
          'Code reviews que suben el nivel de todo el equipo',
        ],
        tech: STACK.automation,
      },
      {
        id: 'design',
        name: 'Producto y diseño',
        summary: 'También disfruto el paso antes del código: entender el problema y diseñar la experiencia.',
        metric: 'Figma → prod',
        metricLabel: 'rediseños completos, de inicio a fin',
        points: [
          'Rediseños completos de aplicaciones, de UI/UX a implementación',
          'Prototipos interactivos en Figma para validar ideas temprano',
          'Interfaces consistentes y accesibles',
        ],
        tech: STACK.design,
      },
    ],
  },
  projects: {
    eyebrow: 'Proyectos',
    title: 'Trabajo destacado.',
    body: 'Productos que he diseñado y construido de principio a fin.',
    featured: 'Destacado · Producto propio',
    visit: 'Visitar sitio',
    code: 'Código fuente',
    screenshots: 'Ver capturas',
    features: 'Destacados',
    stack: 'Construido con',
    galleryTitle: 'Capturas',
    close: 'Cerrar',
    previous: 'Captura anterior',
    next: 'Captura siguiente',
    of: 'de',
    comingTitle: 'Más proyectos pronto',
    comingBody: 'Algo nuevo está en camino.',
  },
  skills: {
    eyebrow: 'Herramientas',
    title: 'Tecnologías con las que trabajo.',
    groups: [
      { name: 'Lenguajes', items: ['TypeScript', 'JavaScript', 'C#', 'Go', 'PHP', 'Python', 'Java', 'SQL'] },
      { name: 'Frontend', items: ['Angular', 'Angular CDK', 'Nx', 'React', 'Tailwind CSS', 'Bootstrap'] },
      { name: 'Móvil', items: ['Ionic', 'Capacitor'] },
      { name: 'Backend', items: ['.NET', 'Laravel', 'Node.js', 'Express', 'OpenAPI'] },
      { name: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB'] },
      { name: 'Cloud y DevOps', items: ['AWS', 'Docker', 'Git', 'GitHub Actions', 'Cloudflare'] },
      { name: 'Testing', items: ['Playwright', 'Cypress', 'Selenium'] },
      { name: 'Herramientas', items: ['Figma', 'Power Automate'] },
      { name: 'Idiomas', items: ['Inglés (C1)', 'Español (nativo)'] },
    ],
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Construyamos algo juntos.',
    body: 'Disponible para puestos remotos y proyectos freelance. El correo es la forma más rápida de contactarme.',
  },
  footer: { built: 'Hecho con Angular' },
};

export const CONTENT: Record<Lang, Content> = { en, es };
