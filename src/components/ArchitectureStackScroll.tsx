import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../data/portfolioData';

const LAYERS = [
  {
    id: '01',
    name: 'UI & Experience',
    tech: 'Next.js 15 · React 19 · Tailwind',
    desc: {
      de: 'Mobile-First Oberflächen, barrierefrei, responsive Karten/Tabellen und flüssige Motion.',
      en: 'Mobile-first, accessible interfaces with responsive layouts and purposeful motion.',
    },
    tint: 'from-[#1e5adb]/30 to-[#0b154d]/40',
    border: 'border-[#4f8dff]/45',
  },
  {
    id: '02',
    name: 'REST API & Webhooks',
    tech: 'App Router · Spring Boot 3 · OpenAPI',
    desc: {
      de: 'Typisierte Schnittstellen, klare Fehlercodes (400/404/413/415) und CRM-Webhooks.',
      en: 'Typed endpoints, clean HTTP error mapping, and event-driven CRM webhooks.',
    },
    tint: 'from-white/14 to-white/4',
    border: 'border-white/30',
  },
  {
    id: '03',
    name: 'Zod & DSGVO-PII Layer',
    tech: 'Schema Validation · PII Redaction',
    desc: {
      de: 'Strenge Laufzeit-Validierung und automatische Schwärzung (IBAN, E-Mail, Tel., Name) vor KI-Calls.',
      en: 'Strict runtime validation and automatic PII masking before any external LLM call.',
    },
    tint: 'from-[#ffbe36]/20 to-[#92400e]/20',
    border: 'border-[#ffbe36]/45',
  },
  {
    id: '04',
    name: 'Regel-Engine & KI',
    tech: 'Mock/LLM Adapter · Deterministic Rules',
    desc: {
      de: 'Deterministische Fristenberechnung (UTC), Duplikat-Check & Human-in-the-Loop-Routing.',
      en: 'Deterministic UTC deadline math, duplicate detection & human-in-the-loop routing.',
    },
    tint: 'from-[#10b981]/20 to-[#064e3b]/20',
    border: 'border-[#10b981]/40',
  },
  {
    id: '05',
    name: 'Daten & Audit-Log',
    tech: 'Prisma ORM · PostgreSQL · SQLite',
    desc: {
      de: 'Relationale Datenmodelle mit revisionssicherem Audit-Verlauf für jede Statusänderung.',
      en: 'Relational schemas with immutable audit trails recording every state transition.',
    },
    tint: 'from-sky-500/18 to-slate-900/40',
    border: 'border-sky-400/35',
  },
  {
    id: '06',
    name: 'Docker & CI/CD',
    tech: 'Docker Compose · Vitest · GitHub Actions',
    desc: {
      de: '1-Befehl-Start im Container, 21 automatisierte Tests, Lint, Typecheck & Build in der CI.',
      en: '1-command container boot, automated unit/integration tests, lint & build in CI.',
    },
    tint: 'from-zinc-400/18 to-zinc-900/50',
    border: 'border-white/25',
  },
];

/**
 * Sticky scroll-driven exploded architecture stack inspired by Emberbun.
 * As you scroll, 6 layers float apart in 3D isometric depth with callouts, then re-close.
 */
export function ArchitectureStackScroll({ lang }: { lang: Lang }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [explode, setExplode] = useState(0.15);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setExplode(1);
      return;
    }

    const onScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const p = Math.max(0, Math.min(1, -rect.top / total));
      // Bell-like curve: closed -> exploded (0.25..0.78) -> gently settles half-open
      let target = 0;
      if (p < 0.42) {
        target = p / 0.42;
      } else if (p < 0.78) {
        target = 1;
      } else {
        target = 1 - ((p - 0.78) / 0.22) * 0.72;
      }
      setExplode(target);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={trackRef} className="relative h-[220vh]">
      <div className="sticky top-0 flex min-h-[100dvh] items-center overflow-hidden px-5 py-16 md:px-10">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left editorial copy */}
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9a9a9a]">
              {lang === 'de' ? '03 · Architektur-Schichten' : '03 · Exploded Architecture'}
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.04em] text-white">
              {lang === 'de' ? 'Jede Schicht ' : 'Every layer '}
              <em className="font-serif-italic text-[#9a9a9a]">
                {lang === 'de' ? 'sauber getrennt.' : 'clearly built.'}
              </em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9a9a9a] sm:text-base">
              {lang === 'de'
                ? 'Scrolle weiter — mein typischer Fullstack-Stack öffnet sich in 6 klar verantwortete Ebenen von der UI bis zu Docker & CI.'
                : 'Keep scrolling — my production stack separates into 6 focused layers from the UI down to Docker & CI.'}
            </p>

            {/* Progress indicator */}
            <div className="mt-6 flex items-center gap-3">
              <div className="h-1 w-32 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-white transition-[width] duration-150"
                  style={{ width: `${Math.round(explode * 100)}%` }}
                />
              </div>
              <span className="font-mono text-xs text-[#9a9a9a]">
                {Math.round(explode * 100)}%
              </span>
            </div>
          </div>

          {/* Right 3D Exploded Layer Stack */}
          <div
            style={{ perspective: '1300px' }}
            className="relative flex min-h-[420px] items-center justify-center sm:min-h-[500px]"
          >
            <div
              style={{ transformStyle: 'preserve-3d' }}
              className="relative h-[380px] w-full max-w-[500px] sm:h-[440px]"
            >
              {LAYERS.map((layer, i) => {
                const center = (LAYERS.length - 1) / 2;
                const offset = i - center;
                const gap = typeof window !== 'undefined' && window.innerWidth < 640 ? 52 : 68;
                const y = offset * (10 + explode * gap);
                const z = -i * 10 + explode * 18;
                const rotX = 18 - explode * 10;

                return (
                  <div
                    key={layer.id}
                    style={{
                      transform: `translate(-50%, -50%) translate3d(0, ${y}px, ${z}px) rotateX(${rotX}deg)`,
                      zIndex: LAYERS.length - i,
                      transition: 'transform 0.14s linear',
                    }}
                    className={`absolute left-1/2 top-1/2 flex w-[92%] items-center justify-between gap-4 rounded-xl border bg-gradient-to-r px-4 py-3 backdrop-blur-md shadow-[0_18px_38px_-18px_rgba(0,0,0,0.85)] sm:w-full sm:px-5 sm:py-3.5 ${layer.tint} ${layer.border}`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-semibold text-white/70">
                          {layer.id}
                        </span>
                        <h3 className="truncate text-sm font-semibold text-white sm:text-base">
                          {layer.name}
                        </h3>
                      </div>
                      <p
                        className="mt-0.5 text-[11px] leading-snug text-white/75"
                        style={{ opacity: 0.35 + explode * 0.65 }}
                      >
                        {layer.desc[lang]}
                      </p>
                    </div>
                    <span className="hidden shrink-0 rounded-md border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-white/85 sm:inline-block">
                      {layer.tech.split(' · ')[0]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
