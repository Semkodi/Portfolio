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
    <div ref={trackRef} className="relative h-[240vh]">
      <div className="sticky top-0 flex min-h-[100dvh] items-center overflow-hidden px-5 pt-24 pb-12 md:px-10">
        {/* Ambient radial glow behind the 3D stack */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full opacity-45 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(30,90,219,0.55) 0%, rgba(255,190,54,0.16) 48%, transparent 72%)',
          }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-[0.88fr_1.12fr]">
          {/* Left editorial copy */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#ffbe36]/40 bg-[#ffbe36]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ffbe36]">
              3D Scroll · Architektur
            </p>
            <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.04em] text-[#f1f5ff]">
              {lang === 'de' ? 'Jede Schicht ' : 'Every layer '}
              <em className="font-serif-italic text-[#ffbe36]">
                {lang === 'de' ? 'sauber getrennt.' : 'clearly built.'}
              </em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#b8c7e6] sm:text-base">
              {lang === 'de'
                ? 'Scrolle nach unten — mein Fullstack-Stack öffnet sich in 3D-Tiefe in 6 klar getrennte Ebenen von der Oberfläche bis zu Docker & CI.'
                : 'Scroll down — my fullstack architecture explodes into 6 focused 3D layers from UI down to Docker & CI.'}
            </p>

            {/* Progress indicator */}
            <div className="mt-6 flex items-center gap-3">
              <div className="h-1.5 w-36 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#4f8dff] to-[#ffbe36] transition-[width] duration-150"
                  style={{ width: `${Math.round(explode * 100)}%` }}
                />
              </div>
              <span className="font-mono text-xs font-semibold text-[#dce6ff]">
                {Math.round(explode * 100)}%
              </span>
            </div>
          </div>

          {/* Right 3D Exploded Layer Stack */}
          <div
            style={{ perspective: '1100px' }}
            className="relative flex min-h-[430px] items-center justify-center sm:min-h-[520px]"
          >
            <div
              style={{ transformStyle: 'preserve-3d' }}
              className="relative h-[400px] w-full max-w-[540px] sm:h-[460px]"
            >
              {LAYERS.map((layer, i) => {
                const center = (LAYERS.length - 1) / 2;
                const offset = i - center;
                const gap = typeof window !== 'undefined' && window.innerWidth < 640 ? 58 : 74;
                const y = offset * (14 + explode * gap);
                const z = (LAYERS.length - i) * 14 * explode;
                const rotX = 28 - explode * 18;
                const rotY = -12 + explode * 8;

                return (
                  <div
                    key={layer.id}
                    style={{
                      transform: `translate(-50%, -50%) translate3d(0, ${y}px, ${z}px) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                      zIndex: LAYERS.length - i,
                      transition: 'transform 0.14s linear',
                    }}
                    className={`absolute left-1/2 top-1/2 flex w-[94%] items-center justify-between gap-4 rounded-2xl border bg-gradient-to-r px-4 py-3.5 backdrop-blur-xl shadow-[0_24px_48px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.18)] sm:w-full sm:px-5 sm:py-4 ${layer.tint} ${layer.border}`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#ffbe36]">
                          {layer.id}
                        </span>
                        <h3 className="truncate text-sm font-semibold text-white sm:text-base">
                          {layer.name}
                        </h3>
                      </div>
                      <p
                        className="mt-1 text-[11px] leading-snug text-[#dce6ff]/85"
                        style={{ opacity: 0.45 + explode * 0.55 }}
                      >
                        {layer.desc[lang]}
                      </p>
                    </div>
                    <span className="hidden shrink-0 rounded-lg border border-white/20 bg-[#050918]/75 px-2.5 py-1 font-mono text-[10px] font-medium text-[#dce6ff] sm:inline-block">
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
