'use client'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Github, Linkedin } from 'lucide-react'
import ProjectRow from '../components/ProjectRow'
import ProjectPanel from '../components/ProjectPanel'
import ExperienceRow from '../components/ExperienceRow'
import SkillBox from '../components/SkillBox'
import HeroText from '../components/HeroText'
import FooterCat from '../components/FooterCat'
import type { Project, Experience } from '../lib/types'


const projects: Project[] = [
  {
    id: 'cook-with-zavo',
    initial: 'C',
    name: 'Cook-With-Zavo',
    month: 'May',
    year: '2026',
    description: 'AI-powered recipe generation platform. Gemini API transforms pantry ingredients into structured recipes with nutrition, substitutions, and PDF export.',
    bullets: [
      'Architected 10 routes across auth, dashboard, pantry, and recipe-discovery modules with Next.js 16 and React 19',
      'Engineered AI recipe-generation pipeline with Google Gemini API — raw pantry ingredients into structured recipes with instructions, nutrition, and substitutions',
      'Designed 3 custom content types in Strapi CMS backed by NeonDB (serverless PostgreSQL), synced to Clerk for subscription-tier access control',
      'Hardened backend API routes with Arcjet middleware for bot detection and rate limiting, layered with Clerk-protected routes and JWT-based session validation',
      'Built print-ready PDF export pipeline with @react-pdf/renderer and integrated TheMealDB API for category- and cuisine-based recipe discovery',
    ],
    tech: ['Next.js 16', 'React 19', 'JavaScript', 'Shadcn UI', 'Google Gemini API', 'Strapi CMS', 'NeonDB', 'Clerk', 'Arcjet', 'Cloudinary'],
    github: 'https://github.com/Ayushman9889/Cook-With-Zavo',
    live: "https://zavo.ayushman.works",
  },
  {
    id: 'thumblify',
    initial: 'T',
    name: 'Thumblify',
    month: 'March',
    year: '2026',
    description: 'Generate multiple AI thumbnail variations from a single text prompt. MERN stack with Gemini API for intelligent visual content creation.',
    bullets: [
      'Architected full-stack TypeScript MERN application generating multiple AI thumbnail variations from a single text prompt',
      'Engineered AI-assisted thumbnail workflow using Gemini API — multiple thumbnail concepts and prompt variations from one user input',
      'Implemented secure JWT-based authentication covering sign-up, login, and server-side session validation to protect user accounts and generation history',
      'Optimized asset delivery using Cloudinary CDN for images and MongoDB for user metadata, minimizing server-side load',
      'Built centralized async API state management with error boundaries, streamlining high-resolution thumbnail downloads and reducing redundant requests',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'TypeScript', 'Google Gemini API', 'Cloudinary', 'JWT Authentication'],
    github: 'https://github.com/Ayushman9889/Thumblify',
    live: "https://thumblify.ayushman.works",
  },
]

const experiences: Experience[] = [
  {
    id: 'abes-ta-dsa',
    initial: 'A',
    role: 'Student Teaching Assistant - Data Structures & Algorithms',
    company: 'ABES Engineering College',
    location: 'Ghaziabad, Uttar Pradesh',
    period: 'July 2026 - Nov 2026',
    bullets: [
      'Mentored 100+ students in Data Structures & Algorithms (DSA) problem-solving sessions covering arrays, trees, graphs, and dynamic programming.',
      'Debugged and reviewed student-submitted C++ solutions in real time, identifying logical errors and guiding students toward correct, optimized implementations.',
      'Explained algorithmic concepts and time-space complexity trade-offs, enabling students to transition from brute-force to efficient solutions.',
    ],
    skills: ['C++', 'Data Structures', 'Algorithms', 'Code Review', 'Mentorship'],
  },
]

const achievements = [
  { platform: 'LeetCode', sublabel: 'Contest Rating', stat: '1825+', badge: '300+ Problems Solved', profileUrl: 'https://leetcode.com/u/Ayushman_9889/' },
  { platform: 'CodeChef', sublabel: 'Contest Rating', stat: '1550+', badge: '2★ Rated', profileUrl: 'https://www.codechef.com/users/ayushman_67' },
  { platform: 'HackerRank', sublabel: 'Problem Solving', stat: 'Intermediate', badge: 'Certified', profileUrl: 'https://www.hackerrank.com/certificates/iframe/55a645ec3075' },
  { platform: 'HackerRank', sublabel: 'C++', stat: '5★', badge: 'Badge Earned', profileUrl: 'https://www.hackerrank.com/profile/ayushmanjaiswal1' },
]

const NAV_SECTIONS = [
  { id: 'intro', label: 'Intro' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
] as const

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [panelOpen, setPanelOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('intro')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [copied, setCopied] = useState(false)
  const typed = useRef('')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('ayushmanjaiswal199@gmail.com')
    } catch {
      const el = document.createElement('textarea')
      el.value = 'ayushmanjaiswal199@gmail.com'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    if (copyTimer.current) clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopied(false), 2000)
  }

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current)
    }
  }, [])

  const openProject = (project: Project) => {
    setSelectedProject(project)
    setPanelOpen(true)
  }

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    if (next === 'dark') {
      document.documentElement.dataset.theme = 'dark'
    } else {
      delete document.documentElement.dataset.theme
    }
    try {
      localStorage.setItem('portfolio-theme', next)
    } catch {
      // ignore storage errors
    }
  }

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem('portfolio-theme')
        if (saved === 'dark') {
          document.documentElement.dataset.theme = 'dark'
          setTheme('dark')
        }
      } catch {
        // ignore storage errors
      }
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const updateActive = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      if (atBottom) {
        setActiveSection(NAV_SECTIONS[NAV_SECTIONS.length - 1].id)
        return
      }

      let current: string = NAV_SECTIONS[0].id
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 160) {
          current = sec.id
        }
      }
      setActiveSection(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      typed.current += e.key.toLowerCase()
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => { typed.current = '' }, 1200)

      if (typed.current.endsWith('resume')) {
        typed.current = ''
        window.open('/resume.pdf', '_blank')
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  return (
    <main className="w-full min-h-screen bg-page relative">

      {/* Ultra-thin scroll progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[1.5px] z-50 pointer-events-none"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-text-primary transition-transform duration-75 ease-out"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Fixed top-left scroll-spy navigation (desktop) */}
      <aside
        aria-label="Section navigation"
        className="hidden lg:flex flex-col fixed top-16 left-8 xl:left-14 w-[152px] z-30"
      >
        <nav className="flex flex-col gap-1.5">
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`flex items-center gap-1.5 text-[12.5px] transition-colors ${
                  isActive
                    ? 'text-text-primary font-medium'
                    : 'text-text-dim hover:text-text-primary'
                }`}
              >
                <span className="w-2.5 text-[9px] leading-none text-text-primary">
                  {isActive ? '▸' : ''}
                </span>
                <span>{sec.label}</span>
              </a>
            )
          })}
        </nav>
      </aside>

      {/* Fixed top-right theme toggle (desktop, mirrors left nav) */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
        className="hidden lg:inline-flex fixed top-16 right-8 xl:right-14 z-30 items-center gap-1.5 rounded-full bg-surface border border-border-tag hover:border-text-dim px-3 py-1 text-[12px] text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
      >
        <span className="text-[12px] leading-none">◐</span>
        <span>{theme === 'light' ? 'Ink' : 'Paper'}</span>
      </button>

      <div className="max-w-content mx-auto px-5 sm:px-6 md:px-10 pt-8 pb-16 sm:py-14 lg:py-16">

        <header className="pb-5 border-b border-border-subtle">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-sans text-[14px] font-semibold tracking-[-0.02em] text-text-primary">
                Ayushman
              </span>
              <span className="w-[6px] h-[6px] rounded-full bg-[#3a8a3a] shrink-0" title="Open to Work" />
              <span className="text-[12px] text-text-dim hidden sm:inline truncate">
                · Ghaziabad, UP · Open to Work
              </span>
            </div>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-[12px] text-text-dim hover:text-text-primary transition-colors shrink-0"
            >
              <span className="hidden lg:inline">type </span>
              <span className="font-medium text-text-primary underline underline-offset-[3px]">resume</span>
              <span className="hidden lg:inline"> anywhere</span> ↗
            </a>
          </div>
          <p className="text-[11.5px] text-text-dim mt-1 sm:hidden">
            Ghaziabad, UP · Open to Work
          </p>
        </header>

        <section id="intro" className="relative pt-7 sm:pt-8 mb-10 sm:mb-[52px]">
          {/* Theme toggle below header line on phone & tablet (icon-only on phone) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="lg:hidden absolute top-4 right-0 inline-flex items-center gap-1.5 rounded-full bg-surface border border-border-tag hover:border-text-dim px-2.5 py-1 text-[12px] text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
          >
            <span className="text-[12px] leading-none">◐</span>
            <span>{theme === 'light' ? 'Ink' : 'Paper'}</span>
          </button>

          <div className="w-[76px] h-[76px] sm:w-[92px] sm:h-[92px] rounded-full overflow-hidden border border-border-subtle bg-surface mb-5 sm:mb-6">
            <Image
              src="/avatar.png"
              alt="Ayushman"
              width={184}
              height={184}
              priority
              className="w-full h-full object-cover"
            />
          </div>

          <HeroText />

          <div className="text-[13.5px] text-text-secondary leading-[1.8] space-y-[14px]">
            <p>
              I&apos;m a <span className="text-text-primary font-medium">full-stack developer</span> passionate
              about building end-to-end digital products. I enjoy taking ideas from{' '}
              <span className="text-text-primary font-medium">design to code</span> and into the hands of
              users. Currently in my{' '}
              <span className="text-text-primary font-medium">4th year of B.Tech CSE</span>.
            </p>
            <p>
              My most recent adventure was building{' '}
              <button
                type="button"
                onClick={() => openProject(projects[0])}
                className="underline underline-offset-[3px] text-text-primary hover:text-text-muted transition-colors cursor-pointer"
              >
                Cook-With-Zavo
              </button>
              . I&apos;m now looking for my next challenge.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-6">
            <button
              type="button"
              onClick={copyEmail}
              title="Copy ayushmanjaiswal199@gmail.com"
              className="text-left text-[13px] text-text-primary hover:text-text-muted transition-colors cursor-pointer"
            >
              {copied ? (
                <span className="text-[#3a8a3a] font-medium break-all sm:break-normal">Copied ✓ (ayushmanjaiswal199@gmail.com)</span>
              ) : (
                'Get in touch →'
              )}
            </button>
            <div className="flex items-center gap-[14px] shrink-0">
              <a
                href="https://github.com/Ayushman9889"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={15} className="text-text-dim hover:text-text-primary transition-colors" />
              </a>
              <a
                href="https://linkedin.com/in/ayushman-jaiswal-06847228a"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} className="text-text-dim hover:text-text-primary transition-colors" />
              </a>
            </div>
          </div>
        </section>

        <section id="experience" className="mb-10 sm:mb-[52px]">
          <h2 className="font-sans text-[20px] font-bold tracking-[-0.03em] text-text-primary mb-5">
            Experience
          </h2>
          <div className="relative ml-1 pl-5 border-l border-border-subtle space-y-6">
            {experiences.map((exp) => (
              <ExperienceRow key={exp.id} experience={exp} />
            ))}
          </div>
        </section>

        <section id="work" className="mb-[52px]">
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="font-sans text-[20px] font-bold tracking-[-0.03em] text-text-primary">
              Work &amp; Projects
            </h2>
            <button
              type="button"
              onClick={() => openProject(projects[0])}
              className="text-[12px] text-text-dim hover:text-text-primary transition-colors cursor-pointer"
            >
              See all
            </button>
          </div>
          <div className="space-y-3.5">
            {projects.map((project) => (
              <ProjectRow key={project.id} project={project} onClick={() => openProject(project)} />
            ))}
          </div>
        </section>

        <section id="skills" className="mb-[52px]">
          <h2 className="font-sans text-[20px] font-bold tracking-[-0.03em] text-text-primary mb-4">
            Skills
          </h2>
          <p className="text-[13.5px] text-text-secondary leading-[1.8] mb-5">
            In pursuit of <em className="italic">infinite learning</em>, I went from solving DSA problems in
            competitive programming to{' '}
            <span className="text-text-primary font-medium">building full-stack applications</span>{' '}
            with AI integrations,{' '}
            <span className="text-text-primary font-medium">designing polished UIs</span>, and
            shipping production-ready products with auth, CDN, CMS, and serverless infrastructure.
          </p>
          <SkillBox />
        </section>

        <section id="achievements" className="mb-[52px]">
          <h2 className="font-sans text-[20px] font-bold tracking-[-0.03em] text-text-primary mb-4">
            Achievements
          </h2>
          <div className="border-t border-border-subtle">
            {achievements.map((item, i) => (
              <a
                key={i}
                href={item.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[1fr_auto] sm:grid-cols-[185px_1fr_auto] items-center gap-x-3 sm:gap-x-4 py-4 border-b border-border-subtle transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-sans text-[14px] font-semibold tracking-[-0.01em] text-text-primary group-hover:underline underline-offset-[3px]">
                      {item.platform}
                    </span>
                    <span className="text-[12px] text-text-dim group-hover:text-text-primary group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-all">
                      ↗
                    </span>
                  </div>
                  <p className="text-[12px] text-text-dim mt-[2px]">{item.sublabel}</p>
                  <p className="sm:hidden text-[12.5px] font-medium text-text-primary mt-[3px]">
                    {item.stat}
                  </p>
                </div>

                <p className="hidden sm:block text-[13px] font-medium text-text-primary">
                  {item.stat}
                </p>

                <span className="text-[11.5px] text-text-muted bg-surface border border-border-tag rounded-full px-2.5 sm:px-3 py-[3px] whitespace-nowrap justify-self-end group-hover:border-text-dim transition-colors">
                  {item.badge}
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="education" className="mb-[52px]">
          <h2 className="font-sans text-[20px] font-bold tracking-[-0.03em] text-text-primary mb-4">
            Education
          </h2>
          <p className="text-[13.5px] text-text-secondary leading-[1.8]">
            I&apos;m an undergraduate at ABES Engineering College, Ghaziabad (B.Tech CSE, 2023-2027),
            maintaining a CGPA of 8.1/10. My foundation spans Data Structures &amp; Algorithms, OOP,
            DBMS, Operating Systems, and Computer Networks — the building blocks I apply every time I
            ship something real.
          </p>
        </section>

        <section className="mb-[36px] pt-6 border-t border-border-subtle">
          <h2 className="font-sans text-[20px] font-bold tracking-[-0.03em] text-text-primary mb-4">
            What&apos;s next
          </h2>
          <p className="text-[13.5px] text-text-secondary leading-[1.8] mb-5">
            If any of the work I&apos;ve built resonates with you or something you&apos;re building,
            then{' '}
            <a
              href="mailto:ayushmanjaiswal199@gmail.com"
              className="underline underline-offset-[3px] text-text-primary hover:text-text-muted transition-colors"
            >
              let&apos;s connect!
            </a>{' '}
            I&apos;m actively looking for internships and open-source collaborations in
            full-stack development or AI-integrated products.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={copyEmail}
              title="Copy ayushmanjaiswal199@gmail.com"
              className="text-left text-[13px] text-text-primary hover:text-text-muted transition-colors cursor-pointer"
            >
              {copied ? (
                <span className="text-[#3a8a3a] font-medium break-all sm:break-normal">Copied ✓ (ayushmanjaiswal199@gmail.com)</span>
              ) : (
                'Get in touch →'
              )}
            </button>
            <div className="flex items-center gap-[14px] shrink-0">
              <a href="https://github.com/Ayushman9889" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={15} className="text-text-dim hover:text-text-primary transition-colors" />
              </a>
              <a
                href="https://linkedin.com/in/ayushman-jaiswal-06847228a"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} className="text-text-dim hover:text-text-primary transition-colors" />
              </a>
            </div>
          </div>
        </section>

        <FooterCat />

      </div>

      <ProjectPanel
        project={selectedProject}
        projects={projects}
        open={panelOpen}
        onSelect={setSelectedProject}
        close={() => setPanelOpen(false)}
      />
    </main>
  )
}
