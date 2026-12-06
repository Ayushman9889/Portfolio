'use client'
import { useState } from 'react'
import type { Experience } from '../lib/types'

interface ExperienceRowProps {
  experience: Experience
}

export default function ExperienceRow({ experience }: ExperienceRowProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="relative">
      {/* Timeline node on the vertical hairline */}
      <span
        aria-hidden="true"
        className={`absolute -left-[24px] top-[7px] w-[7px] h-[7px] rounded-full transition-all duration-200 ${
          expanded
            ? 'bg-text-primary ring-4 ring-page outline outline-2 outline-offset-2 outline-text-primary/20'
            : 'bg-border-tag ring-4 ring-page'
        }`}
      />

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="w-full text-left cursor-pointer group"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
          <div className="min-w-0">
            <h3 className="font-sans text-[14.5px] sm:text-[15px] font-semibold tracking-[-0.02em] text-text-primary leading-snug group-hover:underline underline-offset-[3px]">
              {experience.role}
            </h3>
            <p className="text-[12px] sm:text-[12.5px] text-text-dim mt-[2px]">
              {experience.company} · {experience.location}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 mt-1 sm:mt-0">
            <span className="text-[11.5px] text-text-dimmer">
              {experience.period}
            </span>
            <span
              aria-hidden="true"
              className={`inline-block text-[11.5px] text-text-dim group-hover:text-text-primary transition-transform duration-200 ${
                expanded ? 'rotate-180' : 'rotate-0'
              }`}
            >
              ▾
            </span>
          </div>
        </div>
      </button>

      {/* Expandable details */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-3 rounded-[8px] bg-surface/60 border border-border-subtle p-4">
            <ul className="space-y-2.5">
              {experience.bullets.map((bullet, idx) => (
                <li key={idx} className="flex gap-2.5 text-[13px] text-text-secondary leading-[1.65]">
                  <span className="text-text-dim mt-[1px] shrink-0">→</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {experience.skills && experience.skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {experience.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11.5px] text-text-muted bg-pill-bg border border-border-tag rounded-full px-3 py-[2px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
