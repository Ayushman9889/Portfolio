'use client'
import { useEffect } from 'react'
import { Github, ExternalLink, X } from 'lucide-react'
import type { Project } from '../lib/types'

interface ProjectPanelProps {
  project: Project | null
  projects: Project[]
  open: boolean
  onSelect: (project: Project) => void
  close: () => void
}

export default function ProjectPanel({
  project,
  projects,
  open,
  onSelect,
  close,
}: ProjectPanelProps) {
  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1
  const prevProject =
    currentIndex >= 0 ? projects[(currentIndex - 1 + projects.length) % projects.length] : null
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : null

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft' && prevProject && projects.length > 1) onSelect(prevProject)
      if (e.key === 'ArrowRight' && nextProject && projects.length > 1) onSelect(nextProject)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, close, onSelect, prevProject, nextProject, projects.length])

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      {/* Backdrop */}
      <div
        onClick={close}
        className={`fixed inset-0 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ backdropFilter: 'blur(3px)', background: 'var(--theme-backdrop)' }}
      />

      {/* Right-side slide-over drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={project?.name ?? 'Project details'}
        className={`fixed top-0 right-0 h-full w-full sm:w-[500px] md:w-[540px] bg-panel-bg border-l border-border-subtle shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {project && (
          <>
            {/* Sticky drawer header */}
            <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-border-subtle shrink-0">
              <span className="text-[12px] text-text-dim">
                {project.month} · {project.year}
              </span>

              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-[11px] text-text-dimmer border border-border-subtle rounded-[4px] px-1.5 py-[1px]">
                  esc
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close project details"
                  className="p-1 text-text-dim hover:text-text-primary transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-7">
              <h2 className="font-sans text-[24px] sm:text-[26px] font-bold tracking-[-0.03em] text-text-primary">
                {project.name}
              </h2>

              <p className="text-[13.5px] text-text-secondary leading-[1.75] mt-2.5">
                {project.description}
              </p>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2.5 mt-5">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-text-primary text-page hover:opacity-85 rounded-[6px] px-3.5 py-1.5 text-[12.5px] font-medium transition-opacity"
                >
                  <span>Visit Live</span>
                  <ExternalLink size={13} />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-surface border border-border-tag hover:border-text-dim text-text-primary rounded-[6px] px-3.5 py-1.5 text-[12.5px] transition-colors"
                >
                  <Github size={13} />
                  <span>Source Code</span>
                </a>
              </div>

              <div className="border-t border-border-subtle my-6" />

              <p className="font-sans text-[14px] font-bold tracking-[-0.02em] text-text-primary mb-3.5">
                The work
              </p>
              <ul className="space-y-3">
                {project.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-3 text-[13px] text-text-secondary leading-[1.65]">
                    <span className="text-text-dim mt-[1px] shrink-0">→</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <p className="font-sans text-[14px] font-bold tracking-[-0.02em] text-text-primary mt-7 mb-3">
                Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11.5px] text-text-muted bg-surface border border-border-tag rounded-full px-3 py-[3px]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="border-t border-border-subtle my-7" />

              <p className="font-sans text-[14px] font-bold tracking-[-0.02em] text-text-primary mb-1.5">
                Find out more
              </p>
              <p className="text-[13px] text-text-secondary leading-[1.7]">
                Curious about the details, decisions, or what I&apos;d build next?{' '}
                <a
                  href="mailto:ayushmanjaiswal199@gmail.com"
                  className="underline underline-offset-[3px] text-text-primary hover:text-text-muted transition-colors"
                >
                  Let&apos;s talk.
                </a>
              </p>
            </div>

            {/* Sticky footer switcher */}
            {projects.length > 1 && prevProject && nextProject && (
              <div className="flex items-center justify-between gap-2 px-5 sm:px-8 py-3.5 border-t border-border-subtle bg-surface/60 shrink-0">
                <button
                  type="button"
                  onClick={() => onSelect(prevProject)}
                  className="text-[12px] text-text-dim hover:text-text-primary transition-colors cursor-pointer truncate max-w-[40%]"
                >
                  ← {prevProject.name}
                </button>
                <span className="text-[11.5px] text-text-dimmer shrink-0">
                  {currentIndex + 1} / {projects.length}
                </span>
                <button
                  type="button"
                  onClick={() => onSelect(nextProject)}
                  className="text-[12px] text-text-dim hover:text-text-primary transition-colors cursor-pointer truncate max-w-[40%] text-right"
                >
                  {nextProject.name} →
                </button>
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  )
}