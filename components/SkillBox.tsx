'use client'
import { useCallback, useEffect, useRef, useState } from 'react'

type SkillCategory = {
  id: string
  title: string
  skills: string[]
}

const CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'C++', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Shadcn UI', 'Radix UI', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'RESTful API Design', 'JWT Authentication', 'Clerk', 'Arcjet'],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['MongoDB', 'PostgreSQL', 'OracleDB', 'Strapi CMS'],
  },
  {
    id: 'tools-cloud',
    title: 'Tools & Cloud',
    skills: ['Git', 'GitHub', 'Postman', 'AWS', 'Vercel', 'Cloudinary', 'Google Gemini API', 'VS Code'],
  },
]

export default function SkillBox() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [hoveredSkillIdx, setHoveredSkillIdx] = useState<number | null>(null)
  const [threadState, setThreadState] = useState<{ categoryId: string; paths: string[] }>({
    categoryId: CATEGORIES[0].id,
    paths: [],
  })

  const containerRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([])
  const skillRefs = useRef<(HTMLSpanElement | null)[]>([])

  const activeCategory = CATEGORIES[activeIdx]

  const measurePaths = useCallback(() => {
    const container = containerRef.current
    const activeNode = nodeRefs.current[activeIdx]
    if (!container || !activeNode) return

    const cRect = container.getBoundingClientRect()
    const nRect = activeNode.getBoundingClientRect()
    const x1 = nRect.right - cRect.left
    const y1 = nRect.top - cRect.top + nRect.height / 2

    const nextPaths: string[] = []
    for (let idx = 0; idx < activeCategory.skills.length; idx++) {
      const sEl = skillRefs.current[idx]
      if (!sEl) continue
      const sRect = sEl.getBoundingClientRect()
      const x2 = sRect.left - cRect.left
      const y2 = sRect.top - cRect.top + sRect.height / 2
      const dx = Math.max(24, x2 - x1)
      nextPaths.push(
        `M ${x1} ${y1} C ${x1 + dx * 0.55} ${y1}, ${x1 + dx * 0.45} ${y2}, ${x2} ${y2}`,
      )
    }

    setThreadState({ categoryId: activeCategory.id, paths: nextPaths })
  }, [activeIdx, activeCategory.id, activeCategory.skills.length])

  useEffect(() => {
    const raf = requestAnimationFrame(measurePaths)
    const observer = new ResizeObserver(() => measurePaths())
    if (containerRef.current) observer.observe(containerRef.current)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [measurePaths])

  const selectCategory = (idx: number) => {
    if (idx === activeIdx) return
    setHoveredSkillIdx(null)
    setActiveIdx(idx)
  }

  const visiblePaths = threadState.categoryId === activeCategory.id ? threadState.paths : []

  return (
    <div
      ref={containerRef}
      className="relative w-full sm:min-h-[190px] py-2"
    >
      {/* Desktop SVG bezier threads */}
      <svg
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full z-0"
      >
        {visiblePaths.map((d, idx) => {
          const isSkillHovered = hoveredSkillIdx === idx
          const isDimmed = hoveredSkillIdx !== null && !isSkillHovered
          return (
            <path
              key={`${activeCategory.id}-${idx}`}
              d={d}
              pathLength={1}
              fill="none"
              stroke={isSkillHovered ? 'var(--color-text-primary)' : 'var(--color-border-tag)'}
              strokeWidth={isSkillHovered ? 1.5 : 1.05}
              strokeLinecap="round"
              style={{
                strokeDasharray: 1,
                strokeDashoffset: 0,
                opacity: isDimmed ? 0.3 : 1,
                animation: `draw-thread 340ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 28}ms both`,
                transition: 'stroke 150ms ease, stroke-width 150ms ease, opacity 150ms ease',
              }}
            />
          )
        })}
      </svg>

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-12">
        {/* Left column: Minimal borderless category labels */}
        <div className="flex flex-wrap sm:flex-col gap-x-4 gap-y-1.5 sm:w-[145px] shrink-0">
          {CATEGORIES.map((cat, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={cat.id}
                ref={(el) => { nodeRefs.current[idx] = el }}
                type="button"
                onMouseEnter={() => selectCategory(idx)}
                onFocus={() => selectCategory(idx)}
                onClick={() => selectCategory(idx)}
                className={`relative flex items-center gap-1.5 py-1 sm:pr-3 text-left text-[13px] transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-text-primary font-medium'
                    : 'text-text-dim hover:text-text-primary'
                }`}
              >
                <span className="w-2.5 text-[9px] leading-none text-text-primary">
                  {isActive ? '▸' : ''}
                </span>
                <span>{cat.title}</span>

                {/* Subtle right port dot on desktop */}
                <span
                  aria-hidden="true"
                  className={`hidden sm:block absolute top-1/2 right-0 -translate-y-1/2 w-[5px] h-[5px] rounded-full transition-opacity ${
                    isActive ? 'bg-text-primary opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* Right column: Crisp pill badges */}
        <div
          key={activeCategory.id}
          className="flex-1 flex flex-wrap items-start content-start gap-2 sm:pt-0.5"
        >
          {activeCategory.skills.map((skill, idx) => {
            const isHovered = hoveredSkillIdx === idx
            return (
              <span
                key={skill}
                ref={(el) => { skillRefs.current[idx] = el }}
                onMouseEnter={() => setHoveredSkillIdx(idx)}
                onMouseLeave={() => setHoveredSkillIdx(null)}
                style={{
                  animation: `skill-pop 240ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 30}ms both`,
                }}
                className={`relative rounded-full px-3 py-[5px] text-[12px] border transition-colors duration-150 cursor-default ${
                  isHovered
                    ? 'bg-page border-text-primary text-text-primary font-medium'
                    : 'bg-surface border-border-tag text-text-secondary'
                }`}
              >
                {skill}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}
