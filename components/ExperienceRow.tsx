'use client'
import type { Experience } from '../lib/types'

interface ExperienceRowProps {
  experience: Experience
}

export default function ExperienceRow({ experience }: ExperienceRowProps) {
  return (
    <div className="py-5 border-t border-b border-border-subtle">
      <div className="flex items-start gap-3.5">
        {/* Initial icon box */}
        <div className="w-8 h-8 rounded-[6px] bg-surface border border-border-subtle flex items-center justify-center mt-[2px] shrink-0">
          <span className="font-sans text-[12px] text-text-primary font-semibold">
            {experience.initial}
          </span>
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-4">
            <div>
              <h3 className="font-sans text-[15px] font-semibold tracking-[-0.02em] text-text-primary leading-snug">
                {experience.role}
              </h3>
              <p className="text-[12.5px] text-text-dim mt-[3px]">
                {experience.company} · {experience.location}
              </p>
            </div>
            <span className="text-[11.5px] text-text-dim bg-surface border border-border-subtle rounded-[5px] px-2.5 py-[2px] self-start sm:self-auto shrink-0 mt-1 sm:mt-0">
              {experience.period}
            </span>
          </div>

          {/* Bullets */}
          <ul className="space-y-2.5 mt-3.5">
            {experience.bullets.map((bullet, idx) => (
              <li key={idx} className="flex gap-2.5 text-[13px] text-text-secondary leading-[1.65]">
                <span className="text-text-dim mt-[1px] shrink-0">→</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Skill tags */}
          {experience.skills && experience.skills.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {experience.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-[11.5px] text-text-muted bg-surface border border-border-tag rounded-full px-3 py-[2px]"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
