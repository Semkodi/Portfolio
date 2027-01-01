import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Play,
  X,
} from 'lucide-react';
import type { Lang, ProjectItem } from '../data/portfolioData';

const COVER_ACCENTS: Record<string, { bg: string; accent: string; code: string }> = {
  'simply-switch': {
    bg: 'linear-gradient(155deg, #020a39 0%, #0b1e66 52%, #1e5adb 100%)',
    accent: '#ffbe36',
    code: '01 · LIVE',
  },
  'policyswitch-ai': {
    bg: 'linear-gradient(155deg, #061033 0%, #102a6e 58%, #2563eb 100%)',
    accent: '#93c5fd',
    code: '02 · AI',
  },
  'schadensmeldung-api': {
    bg: 'linear-gradient(155deg, #08122f 0%, #132559 60%, #1d4ed8 100%)',
    accent: '#ffbe36',
    code: '03 · JAVA',
  },
  'ibv-engelhardt': {
    bg: 'linear-gradient(155deg, #050d26 0%, #112454 60%, #1e40af 100%)',
    accent: '#7dd3fc',
    code: '04 · B2B',
  },
  'bepo-fensterbau': {
    bg: 'linear-gradient(155deg, #09112b 0%, #16244f 60%, #2b4482 100%)',
    accent: '#e2e8f0',
    code: '05 · WEB',
  },
};

/**
 * Curved CSS 3D project shelf inspired by VHS Archive.
 * Drag/swipe or click arrows to turn projects in 3D space; click active cover to inspect.
 */
export function ProjectShelf3D({
  projects,
  lang,
}: {
  projects: ProjectItem[];
  lang: Lang;
}) {
  const [active, setActive] = useState(0);
  const [openProject, setOpenProject] = useState<ProjectItem | null>(null);
  const dragStartX = useRef<number | null>(null);

  const count = projects.length;
  const activeProject = projects[active];

  const step = (dir: -1 | 1) => {
    setActive((prev) => (prev + dir + count) % count);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 42) {
      step(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div className="relative">
      {/* 3D Curved Stage */}
      <div
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
        style={{ perspective: '1400px', touchAction: 'pan-y' }}
        className="relative flex h-[390px] w-full cursor-grab select-none items-center justify-center overflow-hidden active:cursor-grabbing sm:h-[440px]"
      >
        {/* Floor glow / shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-1/2 h-16 w-[min(92vw,760px)] -translate-x-1/2 rounded-full opacity-60 blur-2xl"
          style={{
            background:
              'radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0.16), transparent 72%)',
          }}
        />

        <div
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-[300px] w-full sm:h-[340px]"
        >
          {projects.map((project, idx) => {
            // Circular signed offset in [-floor(n/2), floor(n/2)]
            let delta = idx - active;
            if (delta > count / 2) delta -= count;
            if (delta < -count / 2) delta += count;

            const isActive = delta === 0;
            const abs = Math.abs(delta);
            const xOffset = delta * (typeof window !== 'undefined' && window.innerWidth < 640 ? 115 : 195);
            const zOffset = isActive ? 95 : -abs * 95;
            const rotY = isActive ? 0 : delta > 0 ? -42 : 42;
            const scale = isActive ? 1 : Math.max(0.72, 1 - abs * 0.14);
            const opacity = abs > 2 ? 0 : isActive ? 1 : Math.max(0.38, 1 - abs * 0.28);
            const theme = COVER_ACCENTS[project.id] ?? {
              bg: 'linear-gradient(160deg, #111 0%, #2a2a2a 100%)',
              accent: '#ffffff',
              code: 'APP',
            };

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  if (isActive) setOpenProject(project);
                  else setActive(idx);
                }}
                aria-label={`${project.title} ${isActive ? 'öffnen' : 'auswählen'}`}
                style={{
                  transform: `translate(-50%, -50%) translate3d(${xOffset}px, ${abs * 14}px, ${zOffset}px) rotateY(${rotY}deg) scale(${scale})`,
                  opacity,
                  zIndex: 20 - abs,
                  background: theme.bg,
                  transition: 'transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.45s ease',
                  transformStyle: 'preserve-3d',
                }}
                className={`absolute left-1/2 top-1/2 flex h-[290px] w-[200px] flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left shadow-[0_32px_64px_-24px_rgba(0,0,0,0.85)] sm:h-[330px] sm:w-[232px] sm:p-6 ${
                  isActive ? 'border-white/40' : 'border-white/15'
                }`}
              >
                {/* Decorative top sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(125deg, rgba(255,255,255,0.18) 0%, transparent 38%, rgba(0,0,0,0.35) 100%)',
                  }}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: theme.accent }}
                  >
                    {theme.code}
                  </span>
                  <span className="font-mono text-[10px] text-white/60">
                    {project.year}
                  </span>
                </div>

                <div className="relative z-10">
                  <p className="text-[11px] font-medium text-white/65">
                    {project.tag[lang]}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                    {project.title}
                  </h3>
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-3">
                  <span className="font-mono text-[10px] text-white/70">
                    {project.stack.slice(0, 2).join(' · ')}
                  </span>
                  {isActive && (
                    <span
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-black"
                      style={{ backgroundColor: theme.accent }}
                    >
                      <Play className="h-3 w-3 fill-current" />
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Caption + Arrows + Timeline dots */}
      <div className="mx-auto mt-2 flex max-w-2xl flex-col items-center text-center">
        <div className="flex w-full items-center justify-center gap-4 sm:gap-8">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={lang === 'de' ? 'Vorheriges Projekt' : 'Previous project'}
            className="btn-ghost !h-11 !w-11 !rounded-full !p-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
              {activeProject.title}
            </h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#9a9a9a]">
              {activeProject.year} — {activeProject.tag[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label={lang === 'de' ? 'Nächstes Projekt' : 'Next project'}
            className="btn-ghost !h-11 !w-11 !rounded-full !p-0"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9a9a9a]">
          {activeProject.summary[lang]}
        </p>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setOpenProject(activeProject)}
            className="btn-solid !h-10 !px-4 !text-xs"
          >
            {lang === 'de' ? 'Details öffnen' : 'Open details'}
          </button>
          {activeProject.showcaseUrl && (
            <a
              href={activeProject.showcaseUrl}
              className="btn-ghost !h-10 !border-[#ffbe36]/50 !px-4 !text-xs !text-[#ffbe36]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              {lang === 'de' ? 'Scroll-Demo' : 'Scroll Demo'}
            </a>
          )}
          {activeProject.liveUrl && (
            <a
              href={activeProject.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost !h-10 !px-4 !text-xs"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live
            </a>
          )}
          <a
            href={activeProject.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost !h-10 !px-4 !text-xs"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>

        {/* Ruler / timeline dots */}
        <div className="mt-8 flex items-center gap-2">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={p.title}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === active ? 'w-10 bg-white' : 'w-2.5 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Detail Sheet Modal */}
      {openProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={openProject.title}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl"
          onClick={() => setOpenProject(null)}
        >
          <div
            className="glass-panel relative w-full max-w-2xl rounded-2xl bg-[#0a0a0a] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpenProject(null)}
              aria-label={lang === 'de' ? 'Schließen' : 'Close'}
              className="btn-ghost absolute right-4 top-4 !h-9 !w-9 !rounded-full !p-0"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#d8d8d8]">
              {openProject.year} · {openProject.tag[lang]}
            </span>

            <h3 className="mt-4 text-3xl font-medium tracking-[-0.03em] text-white">
              {openProject.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#b8b8b8] sm:text-base">
              {openProject.summary[lang]}
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-[#e5e5e5]">
              {openProject.highlights[lang].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {openProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-black px-2.5 py-1 font-mono text-xs text-[#c4c4c4]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5 border-t border-white/10 pt-5">
              {openProject.showcaseUrl && (
                <a href={openProject.showcaseUrl} className="btn-solid !h-10 !text-xs">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {lang === 'de' ? 'Scroll-Demo starten' : 'Launch Scroll Demo'}
                </a>
              )}
              {openProject.liveUrl && (
                <a
                  href={openProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-solid !h-10 !text-xs"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live öffnen
                </a>
              )}
              <a
                href={openProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost !h-10 !text-xs"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub Repo
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
