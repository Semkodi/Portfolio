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
  MANIFESTO,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Lang,
} from './data/portfolioData';

function BrandMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <g transform="rotate(-30 12 12)">
        <circle cx="7.3" cy="3.2" r="1.45" />
        <rect x="5.5" y="4.7" width="3.6" height="14.6" rx="1.8" />
        <rect x="14.9" y="4.7" width="3.6" height="14.6" rx="1.8" />
        <circle cx="16.7" cy="20.8" r="1.45" />
      </g>
    </svg>
  );
}

function ScrollManifesto({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [progress, setProgress] = useState(0.2);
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
      const raw = (vh * 0.84 - rect.top) / (rect.height + vh * 0.3);
      setProgress(Math.max(0.12, Math.min(1, raw)));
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
      className="text-[clamp(1.5rem,3vw,2.75rem)] font-medium leading-[1.28] tracking-[-0.03em]"
    >
      {words.map((word, idx) => {
        const threshold = idx / Math.max(1, words.length - 1);
        const lit = Math.max(0, Math.min(1, (progress - threshold * 0.82) * 5.5));
        const color = lit > 0.55 ? '#f1f5ff' : lit > 0.2 ? '#7c93c4' : '#334470';
        return (
          <span
            key={`${word}-${idx}`}
            style={{ color, transition: 'color 0.2s ease' }}
            className="mr-[0.25em] inline-block"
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
      if (window.innerWidth >= 768) setMenuOpen(false);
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
        if (el && el.offsetTop <= marker) current = id;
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
      {/* Fixed floating glass dock navbar */}
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
        <div className="glass-dock mx-auto flex max-w-[1080px] items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-4">
          <a
            href="#top"
            aria-label={PROFILE.name}
            className="inline-flex shrink-0 items-center gap-2.5 pl-1 text-sm font-semibold tracking-[-0.02em] text-[#f1f5ff]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1e5adb] text-[#ffbe36]">
              <BrandMark />
            </span>
            <span className="hidden sm:inline">{PROFILE.name}</span>
          </a>

          <nav id="site-nav" aria-label="Primary" className="hidden items-center gap-1 md:flex">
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
              className="dock-link text-[#ffbe36] hover:text-[#ffd166]"
            >
              <Play className="mr-1.5 h-3 w-3 fill-current" />
              3D-Demo
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === 'de' ? 'en' : 'de')}
              aria-label="Sprache wechseln"
              className="inline-flex h-8 items-center justify-center rounded-full px-2.5 text-xs font-medium text-[#98acd4] transition hover:text-white"
            >
              {lang === 'de' ? 'EN' : 'DE'}
            </button>
            <a
              href="#kontakt"
              className="btn-solid hidden !h-8 !rounded-full !px-4 !text-xs sm:inline-flex"
            >
              {HERO_COPY.ctaHeader[lang]}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-controls="mobile-nav"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 md:hidden"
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

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#050918]/92 backdrop-blur-xl md:hidden"
          onClick={() => setMenuOpen(false)}
        >
          <nav
            id="mobile-nav"
            aria-label="Mobile Navigation"
            className="flex h-full flex-col items-center justify-center gap-3 px-6"
            onClick={(e) => e.stopPropagation()}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="btn-ghost !h-12 w-full max-w-xs !rounded-full"
              >
                {item.label[lang]}
              </a>
            ))}
            <a
              href="./policyswitch-showcase.html"
              onClick={() => setMenuOpen(false)}
              className="btn-ghost !h-12 w-full max-w-xs !rounded-full !border-[#ffbe36]/45 !text-[#ffbe36]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              3D-Demo öffnen
            </a>
            <a
              href="#kontakt"
              onClick={() => setMenuOpen(false)}
              className="btn-solid !h-12 w-full max-w-xs !rounded-full"
            >
              {HERO_COPY.ctaSecondary[lang]}
            </a>
          </nav>
        </div>
      )}

      {/* =================================================================
          HERO — Calm midnight navy, particle wordmark, zero clutter
          ================================================================= */}
      <div
        id="top"
        className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 28%, rgba(30,90,219,0.22) 0%, rgba(11,21,77,0.16) 52%, transparent 80%), #050918',
        }}
      >
        <ParticleLogoHero word="SEMKODI" />

        <main className="relative z-10 mx-auto flex w-full max-w-[900px] flex-1 flex-col items-center justify-end px-5 pt-28 pb-14 text-center md:pb-20">
          <h1 className="text-balance text-[clamp(2.35rem,5.4vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.038em] text-[#f1f5ff]">
            {lang === 'de'
              ? 'Software für die Praxis. Klar gebaut.'
              : 'Software built for real work.'}
          </h1>

          <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.65] text-[#98acd4] sm:text-[17px]">
            {HERO_COPY.lede[lang]}
          </p>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <a href="#projekte" className="btn-solid w-full sm:w-auto">
              {HERO_COPY.ctaPrimary[lang]}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost w-full sm:w-auto"
            >
              <Github className="h-4 w-4" />
              GitHub · {PROFILE.handle}
            </a>
          </div>
        </main>

        <div
          role="region"
          aria-label="Eckdaten"
          className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-col items-center justify-between gap-3 border-t border-white/10 px-5 py-6 text-xs text-[#98acd4] md:flex-row md:px-10 md:text-[13px]"
        >
          <span>{HERO_COPY.stats[0][lang]}</span>
          <span>{HERO_COPY.stats[1][lang]}</span>
          <span>{HERO_COPY.stats[2][lang]}</span>
        </div>
      </div>

      {/* =================================================================
          PROJEKTE — Curved 3D Project Shelf (simply switch #1)
          ================================================================= */}
      <section
        id="projekte"
        className="mx-auto max-w-[1200px] border-t border-white/10 px-5 py-24 md:px-10 md:py-28"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#f1f5ff]">
              {lang === 'de' ? 'Ausgewählte Projekte' : 'Selected projects'}
            </h2>
            <p className="mt-2 max-w-[52ch] text-sm text-[#98acd4] sm:text-base">
              {lang === 'de'
                ? 'Ziehe durch das 3D-Regal oder schalte auf die Listenansicht um.'
                : 'Drag through the 3D shelf or switch to the flat overview.'}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-[#0a1230]/80 p-1">
            <button
              type="button"
              onClick={() => setProjectView('shelf')}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                projectView === 'shelf' ? 'bg-[#1e5adb] text-white' : 'text-[#98acd4] hover:text-white'
              }`}
            >
              {lang === 'de' ? '3D-Regal' : '3D Shelf'}
            </button>
            <button
              type="button"
              onClick={() => setProjectView('grid')}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                projectView === 'grid' ? 'bg-[#1e5adb] text-white' : 'text-[#98acd4] hover:text-white'
              }`}
            >
              {lang === 'de' ? 'Liste' : 'List'}
            </button>
          </div>
        </div>

        {projectView === 'shelf' ? (
          <div className="mt-8">
            <ProjectShelf3D projects={PROJECTS} lang={lang} />
          </div>
        ) : (
          <>
            <div className="mt-8 flex flex-wrap gap-2">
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
                      ? 'btn-solid !h-9 !rounded-full !px-4 !text-xs'
                      : 'btn-ghost !h-9 !rounded-full !px-4 !text-xs'
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-6 divide-y divide-white/12 border-y border-white/12">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="grid grid-cols-1 gap-6 py-8 md:grid-cols-[200px_1fr_auto] md:items-start"
                >
                  <div>
                    <span className="font-mono text-xs tabular-nums text-[#98acd4]">
                      {project.year}
                    </span>
                    <p className="mt-1 text-xs text-[#98acd4]">{project.tag[lang]}</p>
                  </div>

                  <div className="max-w-[65ch]">
                    <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#f1f5ff]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#98acd4] sm:text-[15px]">
                      {project.summary[lang]}
                    </p>
                    <p className="mt-3 font-mono text-[11px] text-[#7c93c4]">
                      {project.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2 md:flex-col md:items-end">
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
                    {project.showcaseUrl && (
                      <a
                        href={project.showcaseUrl}
                        className="btn-ghost !h-9 !border-[#ffbe36]/45 !px-3.5 !text-xs !text-[#ffbe36]"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        3D-Demo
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
                </article>
              ))}
            </div>
          </>
        )}
      </section>

      {/* =================================================================
          ARCHITEKTUR — Sticky 3D Scroll Stack + hairline skill index
          ================================================================= */}
      <section id="skills" className="border-t border-white/10">
        <ArchitectureStackScroll lang={lang} />

        <div className="mx-auto max-w-[1200px] border-t border-white/10 px-5 py-20 md:px-10">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title.de}>
                <h3 className="border-b border-white/15 pb-3 text-sm font-semibold text-[#f1f5ff]">
                  {group.title[lang]}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-[#98acd4]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          ÜBER MICH — Quiet editorial manifesto
          ================================================================= */}
      <section
        id="ueber"
        className="mx-auto max-w-[1200px] border-t border-white/10 px-5 py-24 md:px-10 md:py-28"
      >
        <div className="max-w-[900px]">
          <ScrollManifesto text={MANIFESTO.text[lang]} />
          <p className="mt-8 text-base text-[#98acd4]">{MANIFESTO.sub[lang]}</p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/12 pt-10 md:grid-cols-3">
          {MANIFESTO.pillars.map((pillar) => (
            <div key={pillar.title.de}>
              <h3 className="text-base font-semibold tracking-[-0.015em] text-[#f1f5ff]">
                {pillar.title[lang]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#98acd4]">
                {pillar.body[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          WERDEGANG — Clean hairline timeline
          ================================================================= */}
      <section
        id="werdegang"
        className="mx-auto max-w-[1200px] border-t border-white/10 px-5 py-24 md:px-10 md:py-28"
      >
        <h2 className="text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#f1f5ff]">
          {lang === 'de' ? 'Werdegang' : 'Experience'}
        </h2>

        <div className="mt-12 divide-y divide-white/12 border-y border-white/12">
          {CAREER.map((item) => (
            <div
              key={item.period}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-[220px_1fr]"
            >
              <div>
                <p className="font-mono text-xs tabular-nums text-[#98acd4]">
                  {item.period}
                </p>
                <p className="mt-1 text-xs text-[#ffbe36]">{item.badge[lang]}</p>
              </div>
              <div className="max-w-[65ch]">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#f1f5ff]">
                  {item.role[lang]}
                </h3>
                <p className="mt-1 text-sm text-[#98acd4]">{item.org[lang]}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#b8c7e6]">
                  {item.summary[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          KONTAKT — Open two-column layout, zero nested card chrome
          ================================================================= */}
      <section
        id="kontakt"
        className="mx-auto max-w-[1200px] border-t border-white/10 px-5 py-24 md:px-10 md:py-28"
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#f1f5ff]">
                {lang === 'de' ? 'Kontakt' : 'Get in touch'}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#98acd4] sm:text-base">
                {lang === 'de'
                  ? 'Offen für Junior Fullstack-, Backend- und KI-Automatisierungs-Rollen (IHK Abschluss Januar 2027) sowie spannende Projekte.'
                  : 'Open to Junior Fullstack, Backend, and AI Automation roles (IHK graduation Jan 2027) as well as new projects.'}
              </p>
            </div>

            <div className="mt-10 space-y-3 text-sm text-[#dce6ff]">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#98acd4]" />
                <span>{PROFILE.location[lang]}</span>
              </div>
              {localTime && (
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#98acd4]" />
                  <span className="tabular-nums">{localTime}</span>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2.5 pt-4">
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
              <label htmlFor="c-name" className="block text-xs font-medium text-[#98acd4]">
                Name
              </label>
              <input
                id="c-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder={lang === 'de' ? 'Dein Name' : 'Your name'}
                className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#0a1230]/70 px-3.5 text-sm text-white placeholder:text-[#6278a8] focus:border-[#3b82f6] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="c-email" className="block text-xs font-medium text-[#98acd4]">
                E-Mail
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="name@unternehmen.de"
                className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#0a1230]/70 px-3.5 text-sm text-white placeholder:text-[#6278a8] focus:border-[#3b82f6] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="c-msg" className="block text-xs font-medium text-[#98acd4]">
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
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0a1230]/70 p-3.5 text-sm text-white placeholder:text-[#6278a8] focus:border-[#3b82f6] focus:outline-none"
              />
            </div>

            <button type="submit" className="btn-solid w-full sm:w-auto">
              <Send className="h-4 w-4" />
              {lang === 'de' ? 'Nachricht senden' : 'Send message'}
            </button>

            {formSent && (
              <p className="flex items-center gap-2 text-xs text-[#dce6ff]">
                <Mail className="h-3.5 w-3.5" />
                {lang === 'de'
                  ? 'Dein E-Mail-Programm wurde geöffnet.'
                  : 'Your email client has been opened.'}
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 border-t border-white/10 px-5 py-8 text-xs text-[#7c93c4] sm:flex-row md:px-10">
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
