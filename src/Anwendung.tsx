import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Play,
  Send,
} from 'lucide-react';
import { ArchitectureStackScroll } from './components/ArchitectureStackScroll';
import { ParticleLogoHero } from './components/ParticleLogoHero';
import { ProjectShelf3D } from './components/ProjectShelf3D';
import {
  CAREER,
  HERO_COPY,
  HERO_VIDEO_URL,
  MANIFESTO,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Lang,
} from './data/portfolioData';

function BrandMark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <g transform="rotate(-30 12 12)">
        <circle cx="7.3" cy="3.2" r="1.45" />
        <rect x="5.5" y="4.7" width="3.6" height="14.6" rx="1.8" />
        <rect x="14.9" y="4.7" width="3.6" height="14.6" rx="1.8" />
        <circle cx="16.7" cy="20.8" r="1.45" />
      </g>
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="white"
      style={{ filter: 'drop-shadow(0 0 3px rgba(255,255,255,0.45))' }}
      aria-hidden="true"
    >
      <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
    </svg>
  );
}

function StatWorkflowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="swA" x1="3" y1="2" x2="14" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0.38" stopColor="#ffffff" />
          <stop offset="0.62" stopColor="#3a3a3a" />
        </linearGradient>
        <linearGradient id="swB" x1="3" y1="2" x2="14" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0.38" stopColor="#3a3a3a" />
          <stop offset="0.62" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <rect x="3.4" y="2.6" width="7.2" height="18.8" rx="3.6" fill="url(#swA)" />
      <rect x="13.4" y="2.6" width="7.2" height="18.8" rx="3.6" fill="url(#swB)" />
      <rect x="9.2" y="10.9" width="5.6" height="2.2" rx="1.1" fill="#525252" />
    </svg>
  );
}

function StatShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="6.2" fill="#ffffff" />
      <path
        d="M8.5 12.2l2.3 2.3 4.8-5"
        stroke="#111111"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StatStackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="8" cy="12" r="6" fill="#2b2b2b" stroke="#666" strokeWidth="1" />
      <circle cx="15.5" cy="12" r="6" fill="#ffffff" />
      <circle cx="15.5" cy="12" r="2.2" fill="#111111" />
    </svg>
  );
}

function ScrollManifesto({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [progress, setProgress] = useState(0.15);
  const words = useMemo(() => text.split(' '), [text]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setProgress(1);
      return;
    }

    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.82 - rect.top) / (rect.height + vh * 0.35);
      setProgress(Math.max(0.08, Math.min(1, raw)));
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
    <p
      ref={ref}
      className="text-[clamp(1.6rem,3.4vw,3.15rem)] font-medium leading-[1.24] tracking-[-0.03em]"
    >
      {words.map((word, idx) => {
        const threshold = idx / Math.max(1, words.length - 1);
        const lit = Math.max(0, Math.min(1, (progress - threshold * 0.85) * 6));
        const color = lit > 0.55 ? '#ffffff' : lit > 0.2 ? '#9a9a9a' : '#4a4a4a';
        return (
          <span
            key={`${word}-${idx}`}
            style={{ color, transition: 'color 0.22s ease' }}
            className="inline-block mr-[0.26em]"
          >
            {word}
          </span>
        );
      })}
    </p>
  );
}

export default function Anwendung() {
  const [lang, setLang] = useState<Lang>('de');
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'ai-backend' | 'web'>('all');
  const [projectView, setProjectView] = useState<'shelf' | 'grid'>('shelf');
  const [activeSection, setActiveSection] = useState<string>('top');
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('de-DE', {
          timeZone: 'Europe/Berlin',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date());
        setLocalTime(`${formatted} CET`);
      } catch {
        setLocalTime('');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 901) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const ids = ['top', 'projekte', 'skills', 'ueber', 'werdegang', 'kontakt'];
    const onScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio-Anfrage von ${formState.name || 'Interessent'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nE-Mail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  return (
    <div className="relative min-h-screen bg-[#050918] text-[#f1f5ff]">
      <div className="grain" aria-hidden="true" />

      {/* =================================================================
          HERO — Agent Wave architecture (full-bleed video + bottom-centered type)
          ================================================================= */}
      <div id="top" className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden">
        {/* Background looping wave video */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <video
            className="h-full w-full object-cover object-center opacity-85"
            src={HERO_VIDEO_URL}
            autoPlay
            loop
            muted
            playsInline
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 85% 65% at 50% 35%, rgba(30,90,219,0.28) 0%, rgba(11,21,77,0.48) 52%, rgba(5,9,24,0.88) 100%), linear-gradient(180deg, rgba(2,10,57,0.58) 0%, rgba(5,9,24,0.28) 38%, rgba(5,9,24,0.84) 76%, #050918 100%)',
            }}
          />
        </div>

        {/* Cursor-reactive AXON-inspired particle wordmark */}
        <ParticleLogoHero word="SEMKODI" />

        {/* Mobile menu backdrop */}
        {menuOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/75 backdrop-blur-2xl md:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}

        {/* Floating fixed glass dock navbar */}
        <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
          <div className="glass-dock mx-auto flex max-w-[1160px] items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-4">
            <a
              href="#top"
              aria-label={PROFILE.name}
              className="inline-flex shrink-0 items-center gap-2 pl-1 text-[15px] font-semibold tracking-[-0.03em] text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#1e5adb] to-[#0b154d] text-[#ffbe36] ring-1 ring-white/20">
                <BrandMark />
              </span>
              <span className="hidden sm:inline">
                Semir<span className="font-normal text-[#98acd4]">.dev</span>
              </span>
            </a>

            {/* Desktop segmented pill links */}
            <nav
              id="site-nav"
              aria-label="Primary"
              className="hidden items-center gap-1 rounded-full bg-[#050918]/50 p-1 ring-1 ring-white/10 md:flex"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`dock-link ${activeSection === item.id ? 'is-active' : ''}`}
                >
                  {item.label[lang]}
                </a>
              ))}
              <a
                href="./policyswitch-showcase.html"
                className="dock-link !text-[#ffbe36] hover:!bg-[#ffbe36]/15"
              >
                <Play className="mr-1.5 h-3 w-3 fill-current" />
                3D-Scroll
              </a>
            </nav>

            {/* Right actions */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setLang(lang === 'de' ? 'en' : 'de')}
                aria-label="Sprache wechseln"
                className="inline-flex h-9 items-center justify-center rounded-full border border-white/15 bg-white/5 px-3 text-[11px] font-semibold uppercase tracking-wider text-[#dce6ff] transition hover:border-white/35 hover:text-white"
              >
                {lang === 'de' ? 'EN' : 'DE'}
              </button>
              <a
                href="#kontakt"
                className="btn-solid hidden !h-9 !rounded-full !px-4 !text-xs sm:inline-flex"
              >
                {HERO_COPY.ctaHeader[lang]}
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-controls="mobile-nav"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/5 md:hidden"
              >
                <span className="flex flex-col gap-[4.5px]">
                  <span
                    className={`block h-[1.5px] w-4 rounded bg-white transition-transform duration-200 ${
                      menuOpen ? 'translate-y-[6px] rotate-45' : ''
                    }`}
                  />
                  <span
                    className={`block h-[1.5px] w-4 rounded bg-white transition-opacity duration-200 ${
                      menuOpen ? 'opacity-0' : ''
                    }`}
                  />
                  <span
                    className={`block h-[1.5px] w-4 rounded bg-white transition-transform duration-200 ${
                      menuOpen ? '-translate-y-[6px] -rotate-45' : ''
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Full-screen mobile menu */}
        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-3 px-6 pt-20 pb-10 md:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="btn-ghost !h-13 w-full max-w-sm !rounded-full !text-[16px]"
              >
                {item.label[lang]}
              </a>
            ))}
            <a
              href="./policyswitch-showcase.html"
              onClick={() => setMenuOpen(false)}
              className="btn-ghost !h-13 w-full max-w-sm !rounded-full !border-[#ffbe36]/50 !text-[16px] !text-[#ffbe36]"
            >
              <Play className="h-4 w-4 fill-current" />
              3D-Scroll Demo
            </a>
            <a
              href="#kontakt"
              onClick={() => setMenuOpen(false)}
              className="btn-solid !h-13 w-full max-w-sm !rounded-full !text-[16px]"
            >
              {HERO_COPY.ctaSecondary[lang]}
            </a>
          </nav>
        )}

        {/* Hero Copy — bottom-centered */}
        <main className="relative z-10 mx-auto flex w-full max-w-[920px] flex-1 flex-col items-center justify-end px-5 pt-24 pb-12 text-center md:pb-20">
          <div
            className="hero-badge appear appear--pop mb-5"
            style={{ ['--d' as string]: '0.22s' }}
          >
            <SparkleIcon />
            <span>{HERO_COPY.badge[lang]}</span>
          </div>

          <h1 className="text-[clamp(2.25rem,5.4vw,4.5rem)] font-medium leading-[1.1] tracking-[-0.045em] text-white">
            <span className="block overflow-hidden py-1">
              <span
                className="appear appear--mask inline-block"
                style={{ ['--d' as string]: '0.42s' }}
              >
                {HERO_COPY.line1Before[lang]}
                <em className="font-serif-italic hero-em text-[1.1em] tracking-[-0.025em] text-[#ffbe36]">
                  {HERO_COPY.line1Accent[lang]}
                </em>
                {HERO_COPY.line1After[lang]}
              </span>
            </span>
            <span className="block overflow-hidden py-1">
              <span
                className="appear appear--mask inline-block"
                style={{ ['--d' as string]: '0.62s' }}
              >
                {HERO_COPY.line2[lang]}
              </span>
            </span>
          </h1>

          <p
            className="appear appear--soft mt-5 max-w-[540px] text-[15px] leading-[1.6] tracking-[-0.015em] text-[#b8c7e6] sm:text-[16.5px]"
            style={{ ['--d' as string]: '0.82s' }}
          >
            {HERO_COPY.lede[lang]}
          </p>

          <div className="mt-7 flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row">
            <a
              href="#projekte"
              className="btn-solid appear appear--btn w-full sm:w-auto"
              style={{ ['--d' as string]: '0.96s' }}
            >
              {HERO_COPY.ctaPrimary[lang]}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost appear appear--side w-full sm:w-auto"
              style={{ ['--d' as string]: '1.1s' }}
            >
              <Github className="h-4 w-4" />
              GitHub · {PROFILE.handle}
            </a>
          </div>
        </main>

        {/* Hero 3-stat strip */}
        <div
          role="region"
          aria-label="Highlights"
          className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 border-t border-white/10 px-5 py-6 text-[13.5px] tracking-[-0.015em] text-[#d8d8d8] md:flex-row md:px-16 md:py-8"
        >
          <div
            className="appear appear--stat inline-flex items-center gap-3"
            style={{ ['--d' as string]: '1.12s' }}
          >
            <StatWorkflowIcon />
            <span>{HERO_COPY.stats[0][lang]}</span>
          </div>
          <div
            className="appear appear--stat inline-flex items-center gap-3"
            style={{ ['--d' as string]: '1.24s' }}
          >
            <StatShieldIcon />
            <span>{HERO_COPY.stats[1][lang]}</span>
          </div>
          <div
            className="appear appear--stat inline-flex items-center gap-3"
            style={{ ['--d' as string]: '1.36s' }}
          >
            <StatStackIcon />
            <span>{HERO_COPY.stats[2][lang]}</span>
          </div>
        </div>
      </div>

      {/* =================================================================
          SECTION 1: MANIFESTO / ÜBER MICH (Orvante scroll-fill)
          ================================================================= */}
      <section
        id="ueber"
        className="mx-auto max-w-[1200px] border-t border-white/10 px-5 py-24 md:px-10 md:py-32"
      >
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.2em] text-[#9a9a9a]">
          {MANIFESTO.kicker[lang]}
        </p>

        <div className="max-w-[960px]">
          <ScrollManifesto text={MANIFESTO.text[lang]} />
          <p className="mt-8 text-base text-[#9a9a9a] md:text-lg">
            {MANIFESTO.sub[lang]}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {MANIFESTO.pillars.map((pillar, idx) => (
            <div key={pillar.title.de} className="glass-panel rounded-xl p-6">
              <span className="text-xs font-mono text-[#737373]">0{idx + 1}</span>
              <h3 className="mt-3 text-lg font-medium tracking-[-0.02em] text-white">
                {pillar.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9a9a9a]">
                {pillar.body[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          SECTION 2: AUSGEWÄHLTE PROJEKTE (Flagship PolicySwitch AI first)
          ================================================================= */}
      <section
        id="projekte"
        className="mx-auto max-w-[1200px] border-t border-white/10 px-5 py-24 md:px-10 md:py-32"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9a9a9a]">
              {lang === 'de' ? '02 · Ausgewählte Arbeiten' : '02 · Selected Work'}
            </p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.04em] text-white">
              {lang === 'de' ? 'Projekte mit ' : 'Projects built for '}
              <em className="font-serif-italic text-[#9a9a9a]">
                {lang === 'de' ? 'Substanz.' : 'impact.'}
              </em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setProjectView('shelf')}
              className={
                projectView === 'shelf'
                  ? 'btn-solid !h-9 !px-4 !text-xs'
                  : 'btn-ghost !h-9 !px-4 !text-xs'
              }
            >
              {lang === 'de' ? '3D-Regal' : '3D Shelf'}
            </button>
            <button
              type="button"
              onClick={() => setProjectView('grid')}
              className={
                projectView === 'grid'
                  ? 'btn-solid !h-9 !px-4 !text-xs'
                  : 'btn-ghost !h-9 !px-4 !text-xs'
              }
            >
              {lang === 'de' ? 'Alle Karten' : 'Grid'}
            </button>
          </div>
        </div>

        {projectView === 'shelf' ? (
          <div className="mt-8">
            <ProjectShelf3D projects={PROJECTS} lang={lang} />
          </div>
        ) : (
          <>
            <div className="mt-6 flex flex-wrap gap-2">
              {(
                [
                  ['all', lang === 'de' ? 'Alle' : 'All'],
                  ['ai-backend', lang === 'de' ? 'KI & Backend' : 'AI & Backend'],
                  ['web', lang === 'de' ? 'Web & Plattformen' : 'Web & Platforms'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={
                    filter === key
                      ? 'btn-solid !h-9 !px-4 !text-xs'
                      : 'btn-ghost !h-9 !px-4 !text-xs'
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className={`glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8 ${
                    project.featured ? 'md:col-span-2 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#d8d8d8]">
                        {project.tag[lang]}
                      </span>
                      <span className="font-mono text-xs text-[#737373]">{project.year}</span>
                    </div>

                    <h3 className="mt-5 text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#9a9a9a] sm:text-[15px]">
                      {project.summary[lang]}
                    </p>

                    <ul className="mt-5 space-y-2 text-xs text-[#d8d8d8] sm:text-sm">
                      {project.highlights[lang].map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[11px] text-[#b8b8b8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {project.showcaseUrl && (
                        <a
                          href={project.showcaseUrl}
                          className="btn-ghost !h-9 !border-[#ffbe36]/50 !px-3.5 !text-xs !text-[#ffbe36]"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          Scroll-Demo
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-solid !h-9 !px-3.5 !text-xs"
                        >
                          Live
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ghost !h-9 !px-3.5 !text-xs"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>

      {/* =================================================================
          SECTION 3: EXPLODED ARCHITECTURE STACK (Emberbun-inspired scroll)
          ================================================================= */}
      <section id="skills" className="border-t border-white/10">
        <ArchitectureStackScroll lang={lang} />

        <div className="mx-auto max-w-[1200px] px-5 pb-24 md:px-10 md:pb-32">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title.de} className="glass-panel rounded-2xl p-6">
                <h3 className="text-base font-medium tracking-[-0.02em] text-white">
                  {group.title[lang]}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#9a9a9a]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: WERDEGANG
          ================================================================= */}
      <section
        id="werdegang"
        className="mx-auto max-w-[1200px] border-t border-white/10 px-5 py-24 md:px-10 md:py-32"
      >
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9a9a9a]">
          {lang === 'de' ? '04 · Werdegang' : '04 · Experience'}
        </p>
        <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.04em] text-white">
          {lang === 'de' ? 'Verantwortung seit ' : 'Accountability since '}
          <em className="font-serif-italic text-[#9a9a9a]">2017.</em>
        </h2>

        <div className="mt-12 space-y-4">
          {CAREER.map((item) => (
            <div
              key={item.period}
              className="glass-panel grid grid-cols-1 gap-4 rounded-2xl p-6 md:grid-cols-[200px_1fr] md:p-8"
            >
              <div>
                <p className="font-mono text-xs text-[#9a9a9a]">{item.period}</p>
                <span className="mt-2 inline-block rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-[#d8d8d8]">
                  {item.badge[lang]}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-medium tracking-[-0.02em] text-white">
                  {item.role[lang]}
                </h3>
                <p className="mt-1 text-sm text-[#9a9a9a]">{item.org[lang]}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#b8b8b8]">
                  {item.summary[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          SECTION 5: KONTAKT
          ================================================================= */}
      <section
        id="kontakt"
        className="mx-auto max-w-[1200px] border-t border-white/10 px-5 py-24 md:px-10 md:py-32"
      >
        <div className="glass-panel grid grid-cols-1 gap-10 rounded-2xl p-6 sm:p-10 lg:grid-cols-2">
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9a9a9a]">
                {lang === 'de' ? '05 · Kontakt' : '05 · Contact'}
              </p>
              <h2 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.04em] text-white">
                {lang === 'de' ? 'Lass uns ' : "Let's build "}
                <em className="font-serif-italic text-[#9a9a9a]">
                  {lang === 'de' ? 'sprechen.' : 'together.'}
                </em>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9a9a9a] sm:text-base">
                {lang === 'de'
                  ? 'Offen für Junior Fullstack-, Backend- und KI-Automatisierungs-Rollen (IHK Abschluss Januar 2027) sowie spannende Projekte.'
                  : 'Open to Junior Fullstack, Backend, and AI Automation roles (IHK graduation Jan 2027) as well as ambitious projects.'}
              </p>
            </div>

            <div className="mt-8 space-y-3 text-sm text-[#d8d8d8]">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#9a9a9a]" />
                <span>{PROFILE.location[lang]}</span>
              </div>
              {localTime && (
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#9a9a9a]" />
                  <span>{localTime}</span>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2 pt-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-solid !h-10 !text-xs"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied
                    ? lang === 'de'
                      ? 'E-Mail kopiert'
                      : 'Email copied'
                    : PROFILE.email}
                </button>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost !h-10 !text-xs"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <label htmlFor="c-name" className="block text-xs font-medium text-[#9a9a9a]">
                {lang === 'de' ? 'Name' : 'Name'}
              </label>
              <input
                id="c-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder={lang === 'de' ? 'Dein Name' : 'Your name'}
                className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-black/70 px-3.5 text-sm text-white placeholder:text-[#666] focus:border-white/50 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="c-email" className="block text-xs font-medium text-[#9a9a9a]">
                {lang === 'de' ? 'E-Mail' : 'Email'}
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="name@unternehmen.de"
                className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-black/70 px-3.5 text-sm text-white placeholder:text-[#666] focus:border-white/50 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="c-msg" className="block text-xs font-medium text-[#9a9a9a]">
                {lang === 'de' ? 'Nachricht' : 'Message'}
              </label>
              <textarea
                id="c-msg"
                rows={4}
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder={
                  lang === 'de'
                    ? 'Worum geht es? (Stelle, Projekt, Rückfrage...)'
                    : 'How can I help? (Role, project, inquiry...)'
                }
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-black/70 p-3.5 text-sm text-white placeholder:text-[#666] focus:border-white/50 focus:outline-none"
              />
            </div>

            <button type="submit" className="btn-solid w-full sm:w-auto">
              <Send className="h-4 w-4" />
              {lang === 'de' ? 'Nachricht senden' : 'Send message'}
            </button>

            {formSent && (
              <p className="flex items-center gap-2 text-xs text-[#d8d8d8]">
                <Mail className="h-3.5 w-3.5" />
                {lang === 'de'
                  ? 'Dein E-Mail-Programm wurde geöffnet.'
                  : 'Your email client has been opened.'}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Minimal footer */}
      <footer className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 border-t border-white/10 px-5 py-8 text-xs text-[#737373] sm:flex-row md:px-10">
        <span>
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.availability[lang]}
        </span>
        <a href="#top" className="transition hover:text-white">
          {lang === 'de' ? 'Nach oben ↑' : 'Back to top ↑'}
        </a>
      </footer>
    </div>
  );
}
