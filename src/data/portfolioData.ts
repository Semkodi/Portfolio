export type Lang = 'de' | 'en';
type LS = Record<Lang, string>;

export const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4';

export const PROFILE = {
  name: 'Semir Borogovac',
  handle: 'Semkodi',
  email: 'borogovacsemir@gmail.com',
  github: 'https://github.com/Semkodi',
  location: {
    de: 'Limburg an der Lahn · Remote',
    en: 'Limburg an der Lahn, Germany · Remote',
  } as LS,
  availability: {
    de: 'Verfügbar ab 2027 · FIAE (IHK Koblenz)',
    en: 'Available 2027 · Application Developer (IHK)',
  } as LS,
};

export const NAV_ITEMS: { id: string; label: LS }[] = [
  { id: 'projekte', label: { de: 'Projekte', en: 'Projects' } },
  { id: 'ueber', label: { de: 'Über mich', en: 'About' } },
  { id: 'skills', label: { de: 'Stack', en: 'Stack' } },
  { id: 'werdegang', label: { de: 'Werdegang', en: 'Career' } },
];

export const HERO_COPY = {
  badge: {
    de: 'Fullstack Engineering & KI-Automatisierung',
    en: 'Fullstack Engineering & AI Automation',
  } as LS,
  line1Before: { de: 'Ich baue ', en: 'I engineer ' } as LS,
  line1Accent: { de: 'KI-Systeme', en: 'AI systems' } as LS,
  line1After: { de: ' und', en: ' and' } as LS,
  line2: {
    de: 'Web-Apps für die Praxis.',
    en: 'web apps built to ship.',
  } as LS,
  lede: {
    de: 'Fachinformatiker für Anwendungsentwicklung (IHK 2027). Fokus auf TypeScript, Next.js, Java 21 / Spring Boot und DSGVO-bewusste KI-Workflows mit Tests, Docker & CI.',
    en: 'Application Developer (IHK 2027). Focused on TypeScript, Next.js, Java 21 / Spring Boot, and privacy-aware AI workflows backed by automated tests, Docker & CI.',
  } as LS,
  ctaPrimary: { de: 'Projekte ansehen', en: 'Explore Work' } as LS,
  ctaSecondary: { de: 'Kontakt aufnehmen', en: 'Get in Touch' } as LS,
  ctaHeader: { de: 'Kontakt', en: 'Contact' } as LS,
  stats: [
    {
      de: 'Live in Produktion · simply-switch.de',
      en: 'Live in production · simply-switch.de',
    },
    {
      de: 'KI-Pipeline mit PII-Schutz & 21 Tests',
      en: 'AI pipeline with PII redaction & 21 tests',
    },
    {
      de: 'Fullstack · TS, Java 21, Docker & CI',
      en: 'Fullstack · TS, Java 21, Docker & CI',
    },
  ] as LS[],
};

export const MANIFESTO = {
  kicker: { de: '01 · Haltung', en: '01 · Approach' } as LS,
  text: {
    de: 'Gute Software entsteht dort, wo saubere Architektur auf echte Geschäftsprozesse trifft. Keine Spielzeug-Demos — sondern typisierte Datenmodelle, deterministische Logik, automatisierte Tests und Oberflächen, die Menschen sofort verstehen.',
    en: 'Great software lives where clean architecture meets real business workflows. No throwaway demos — typed data models, deterministic rules, automated tests, and interfaces people understand at first glance.',
  } as LS,
  sub: {
    de: 'Vom Datenbankschema bis zum Deployment auf GitHub Pages oder Docker Compose.',
    en: 'From relational schema design to zero-friction deployment on Docker Compose and CI.',
  } as LS,
  pillars: [
    {
      title: { de: 'Deterministische Qualität', en: 'Deterministic Quality' } as LS,
      body: {
        de: 'KI nur dort, wo sie echten Mehrwert liefert — abgesichert durch Zod-Schemas, Unit-Tests und nachvollziehbare Audit-Logs.',
        en: 'AI only where it creates real leverage — guarded by Zod schemas, unit tests, and immutable audit trails.',
      } as LS,
    },
    {
      title: { de: 'Fullstack-Verständnis', en: 'Fullstack Ownership' } as LS,
      body: {
        de: 'Frontend in React/Next.js & TypeScript, Backends in Node.js oder Java 21 / Spring Boot, relationale Datenmodelle in SQL.',
        en: 'Frontends in React/Next.js & TypeScript, backends in Node.js or Java 21 / Spring Boot, relational data in SQL.',
      } as LS,
    },
    {
      title: { de: 'Praxiserprobt unter Druck', en: 'Proven Under Pressure' } as LS,
      body: {
        de: 'Als ehemaliger Triebfahrzeugführer im DB-Fernverkehr und Baustellenleiter bringe ich Ruhe, Struktur und hohe Verlässlichkeit ins Team.',
        en: 'As a former DB long-distance train driver and site lead, I bring calm precision, accountability, and clear communication.',
      } as LS,
    },
  ],
};

export interface ProjectItem {
  id: string;
  title: string;
  tag: LS;
  category: 'ai-backend' | 'web';
  featured?: boolean;
  year: string;
  summary: LS;
  highlights: { de: string[]; en: string[] };
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  showcaseUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'simply-switch',
    title: 'simply switch',
    tag: { de: 'Hauptprojekt · InsurTech Live', en: 'Main Project · InsurTech Live' },
    category: 'web',
    featured: true,
    year: '2026',
    summary: {
      de: 'Live-Webplattform für einen unabhängigen Versicherungsmakler (Privatkunden, Selbstständige & Beamte) mit digitalem Beratungsansatz, 4-Schritte-Schadensmelder und modernem Markenauftritt.',
      en: 'Live web platform for an independent German insurance broker featuring digital advisory flows, 4-step claim reporting, and responsive brand architecture.',
    },
    highlights: {
      de: [
        'Produktiv im Einsatz unter simply-switch.de',
        'Strukturierte Kundenführung für PKV, Beihilfe & Sachversicherungen',
        'Basis für die KI-Automatisierungs-Pipeline PolicySwitch AI',
      ],
      en: [
        'Running live in production at simply-switch.de',
        'Structured user journeys for PKV, civil servants & personal lines',
        'Real-world foundation behind the PolicySwitch AI automation pipeline',
      ],
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Zustand'],
    repoUrl: 'https://github.com/Semkodi/versicherung',
    liveUrl: 'https://simply-switch.de',
  },
  {
    id: 'policyswitch-ai',
    title: 'PolicySwitch AI',
    tag: { de: 'KI-Automatisierung · Erweiterung', en: 'AI Automation · Extension' },
    category: 'ai-backend',
    year: '2027',
    summary: {
      de: 'End-to-End Policen-Analyse & Wechsel-Automatisierung für Versicherungsmakler (inspiriert von simply-switch.de). PDF-Ingestion, DSGVO-PII-Schwärzung, Schema-validierte KI-Extraktion, deterministische Kündigungsfrist-Ampel, Human-in-the-Loop-Review und revisionssicheres Audit-Log.',
      en: 'End-to-end insurance policy analysis & switching automation for brokers. PDF ingestion, GDPR PII redaction, Zod-validated AI extraction, deterministic cancellation-deadline engine, human-in-the-loop review queue, and immutable audit log.',
    },
    highlights: {
      de: [
        'DSGVO-PII-Schwärzung (IBAN, E-Mail, Telefon, Name) vor dem KI-Call',
        '21 Vitest-Tests, GitHub Actions CI & 1-Befehl-Start via Docker Compose',
        'Demo-/Mock-Modus ohne API-Key + optionaler Live-Modus (OpenAI / Gemini)',
      ],
      en: [
        'GDPR PII redaction (IBAN, email, phone, names) before any LLM call',
        '21 Vitest tests, green GitHub Actions CI & 1-command Docker Compose start',
        'Zero-key demo/mock mode + switchable live mode (OpenAI / Gemini)',
      ],
    },
    stack: ['Next.js 15', 'TypeScript', 'Zod', 'Prisma', 'SQLite', 'Vitest', 'Docker', 'CI'],
    repoUrl: 'https://github.com/Semkodi/policyswitch-ai',
    showcaseUrl: './policyswitch-showcase.html',
  },
  {
    id: 'schadensmeldung-api',
    title: 'schadensmeldung-api',
    tag: { de: 'Enterprise Backend · Java 21', en: 'Enterprise Backend · Java 21' },
    category: 'ai-backend',
    year: '2026',
    summary: {
      de: 'REST-API zum strukturierten Erfassen und Verarbeiten von Versicherungsschäden mit Java 21, Spring Boot und blockweisem CSV-Massenimport.',
      en: 'REST API for structured insurance claim intake and batch CSV processing built with Java 21 and Spring Boot.',
    },
    highlights: {
      de: [
        'Saubere Schichtenarchitektur mit Spring Boot & Validierung',
        'Speicherschonender CSV-Import in konfigurierbaren Blöcken',
      ],
      en: [
        'Clean layered Spring Boot architecture with validation',
        'Memory-efficient chunked CSV batch import',
      ],
    },
    stack: ['Java 21', 'Spring Boot 3', 'REST API', 'CSV Batch'],
    repoUrl: 'https://github.com/Semkodi/schadensmeldung-api',
  },
  {
    id: 'ibv-engelhardt',
    title: 'IBV Engelhardt',
    tag: { de: 'B2B Produktkatalog', en: 'B2B Product Catalog' },
    category: 'web',
    year: '2026',
    summary: {
      de: 'Technischer B2B-Produktkatalog mit interaktivem Anfragekorb für Ferritkerne und Spulen — schnelle Filterung und klare Datenstruktur.',
      en: 'Technical B2B product catalog with interactive inquiry basket for ferrite cores and coils.',
    },
    highlights: {
      de: [
        'Interaktiver Anfragekorb & strukturierte Bauteil-Navigation',
        'Komplett typisiert mit React 19 & React Router 7',
      ],
      en: [
        'Interactive inquiry basket & structured component filtering',
        'Strictly typed React 19 & React Router 7 architecture',
      ],
    },
    stack: ['React 19', 'TypeScript', 'React Router 7', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Semkodi/ibv',
    liveUrl: 'https://semkodi.github.io/ibv/',
  },
  {
    id: 'bepo-fensterbau',
    title: 'Bepo Fensterbau',
    tag: { de: 'Handwerk & Anfrage-Engine', en: 'Craftsmanship & Lead Engine' },
    category: 'web',
    year: '2025',
    summary: {
      de: 'Moderner Webauftritt mit geführter Produkt- und Anfrage-Strecke für den Fensterbau-Meisterbetrieb Giuseppe Milazzo.',
      en: 'Modern web presence with guided inquiry flow for a master window & shutter craft business.',
    },
    highlights: {
      de: [
        'Flüssige Micro-Interactions mit Framer Motion',
        'Mobile-First Umsetzung für direkte Kundenanfragen',
      ],
      en: [
        'Fluid micro-interactions powered by Framer Motion',
        'Mobile-first layout engineered for customer inquiries',
      ],
    },
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    repoUrl: 'https://github.com/Semkodi/Bepo',
    liveUrl: 'https://semkodi.github.io/Bepo/',
  },
];

export const SKILL_GROUPS = [
  {
    title: { de: 'KI-Automatisierung', en: 'AI Automation' } as LS,
    items: [
      'Strukturierte LLM-Pipelines',
      'Zod / Schema-Validierung',
      'DSGVO-PII-Schwärzung',
      'Human-in-the-Loop Workflows',
      'Deterministische Regel-Engines',
      'Webhooks & PDF-Parsing',
    ],
  },
  {
    title: { de: 'Frontend & UI', en: 'Frontend & UI' } as LS,
    items: [
      'TypeScript (Strict)',
      'Next.js 15 (App Router)',
      'React 18 / 19',
      'Tailwind CSS',
      'Framer Motion',
      'Responsive & A11y',
    ],
  },
  {
    title: { de: 'Backend & Daten', en: 'Backend & Data' } as LS,
    items: [
      'Java 21 LTS & Spring Boot 3',
      'Node.js & REST APIs',
      'PostgreSQL / SQLite / MariaDB',
      'Prisma ORM & SQL',
      'Mendix Studio Pro',
      'CSV / JSON Daten-Pipelines',
    ],
  },
  {
    title: { de: 'DevOps & Qualität', en: 'DevOps & Quality' } as LS,
    items: [
      'Docker & Docker Compose',
      'GitHub Actions CI/CD',
      'Vitest Unit & Integration Tests',
      'Git & Code Reviews',
      'Clean Code & SOLID',
      'Audit-Logging',
    ],
  },
];

export const CAREER = [
  {
    period: '2025 – 01/2027',
    role: {
      de: 'Fachinformatiker für Anwendungsentwicklung (FIAE)',
      en: 'Application Developer (FIAE · IHK Koblenz)',
    } as LS,
    org: {
      de: 'Umschulung · Zuständige Kammer: IHK Koblenz',
      en: 'Retraining · Chamber of Commerce IHK Koblenz',
    } as LS,
    badge: { de: 'Aktuell', en: 'Current' } as LS,
    summary: {
      de: 'Vertiefung in objektorientierter Entwicklung (Java 21), relationalen Datenbanken (SQL/PostgreSQL), moderner Web-Architektur (React, Next.js, TypeScript), Enterprise Low-Code (Mendix) und KI-Workflow-Automatisierung.',
      en: 'Deep focus on OOP (Java 21), relational databases (SQL/PostgreSQL), modern web architecture (React, Next.js, TypeScript), enterprise low-code (Mendix), and AI workflow automation.',
    } as LS,
  },
  {
    period: '02/2023 – 2025',
    role: {
      de: 'Triebfahrzeugführer im Fernverkehr',
      en: 'Long-Distance Train Driver',
    } as LS,
    org: { de: 'DB Fernverkehr AG', en: 'Deutsche Bahn (DB Fernverkehr AG)' } as LS,
    badge: { de: 'Systemkritischer Betrieb', en: 'Mission-Critical Ops' } as LS,
    summary: {
      de: 'Eigenverantwortliches Führen von Zügen im bundesweiten Fernverkehrsnetz unter strikten Sicherheitsregelwerken. Analytische Störungsdiagnose an komplexen Fahrzeug- und Leitsystemen unter Echtzeitbedingungen.',
      en: 'Accountable operation of nationwide long-distance trains under strict safety protocols. Analytical fault diagnosis on complex electronic control systems in real-time operations.',
    } as LS,
  },
  {
    period: '07/2017 – 01/2023',
    role: {
      de: 'Vorarbeiter & Baustellenleitung / Polier',
      en: 'Foreman & Site Lead',
    } as LS,
    org: {
      de: 'Wilhelm Schütz Straßenbau GmbH / S&N Tiefbau GmbH',
      en: 'Wilhelm Schütz Straßenbau GmbH / S&N Tiefbau GmbH',
    } as LS,
    badge: { de: 'Führung & Koordination', en: 'Leadership' } as LS,
    summary: {
      de: 'Führung gewerblicher Teams (4–5 Fachkräfte) auf anspruchsvollen Infrastruktur-Projekten. Ablaufplanung, Materialdisposition, Termintreue und lösungsorientierte Kommunikation unter hohem Zeitdruck.',
      en: 'Leading specialist crews of 4–5 on demanding infrastructure sites. Workflow coordination, resource planning, quality assurance, and pragmatic problem solving under tight deadlines.',
    } as LS,
  },
];
