'use client'
import type { Project } from '../lib/types'

interface ProjectRowProps {
  project: Pick<Project, 'id' | 'initial' | 'name' | 'month' | 'year' | 'description' | 'live'>
  onClick: () => void
}

function formatHost(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

export default function ProjectRow({ project, onClick }: ProjectRowProps) {
  return (
    <div
      className="bg-surface hover:bg-surface-hover border border-transparent hover:border-border-subtle rounded-[10px] p-5 transition-colors cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-sans text-[15px] font-bold tracking-[-0.02em] text-text-primary">
          {project.name}
        </h3>
        <span className="text-[11.5px] text-text-dim bg-pill-bg border border-border-subtle rounded-[5px] px-2 py-[2px] shrink-0">
          {project.month} {project.year}
        </span>
      </div>

      <p className="text-[13px] text-text-secondary leading-[1.65] mt-2">
        {project.description}
      </p>

      <div className="flex items-center justify-between gap-4 mt-3.5">
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-[12.5px] text-text-primary hover:underline underline-offset-[3px] transition-colors min-w-0 truncate"
        >
          {formatHost(project.live)} →
        </a>
        <span className="text-[12px] text-text-dim group-hover:text-text-primary transition-colors shrink-0">
          Details →
        </span>
      </div>
    </div>
  )
}