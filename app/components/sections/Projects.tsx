'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { GitHubLogo } from '../SocialLinks'

interface Project {
  title: string
  emoji: string
  description: string
  tags: string[]
  gradient: string
  accentColor: string
  live: string
  domain: string
  github?: string
}

const projects: Project[] = [
  {
    title: 'GrowthOS',
    emoji: '⚡',
    description:
      "The world's first AI-driven personal execution operating system — combining LangGraph multi-agent orchestration, personalized recommendations, scheduling, and real-time productivity workflows into one intelligent environment.",
    tags: ['Next.js', 'FastAPI', 'LangGraph', 'PostgreSQL', 'OpenRouter AI'],
    gradient: 'from-red-900/40 to-orange-900/20',
    accentColor: '#e63946',
    live: 'https://www.growthosai.tech',
    domain: 'growthosai.tech',
    github: 'https://github.com/SurinderTech/GrowthOS',
  },
  {
    title: 'Autonomous Job Agent',
    emoji: '🤖',
    description:
      'AI-powered personal job discovery and matching system featuring 3-layer deduplication, 6-criterion LLM scoring, and instant WhatsApp & Email job alerts.',
    tags: ['Next.js 15', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis'],
    gradient: 'from-purple-900/40 to-pink-900/20',
    accentColor: '#b5179e',
    live: 'https://autonomous-job-agent-omega.vercel.app',
    domain: 'autonomous-job-agent-omega.vercel.app',
    github: 'https://github.com/SurinderTech/Autonomous_Job_Agent',
  },
  {
    title: 'Travel with Mukesh',
    emoji: '🏔️',
    description:
      'Full-stack Himalayan travel and taxi booking platform for Pathankot, Dalhousie, Dharamshala, Manali, and Kashmir — featuring curated tour packages, direct fleet booking, and FastAPI + Supabase backend.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Supabase'],
    gradient: 'from-green-900/40 to-teal-900/20',
    accentColor: '#10b981',
    live: 'https://travelwithmukesh.vercel.app',
    domain: 'travelwithmukesh.vercel.app',
  },
  {
    title: 'InterviewAI',
    emoji: '🎙️',
    description:
      'Real-time AI interview preparation platform powered by live WebRTC video avatars (Tavus) that speak, listen, and adapt with instant feedback, analytics, and personalized career guidance.',
    tags: ['Next.js', 'TypeScript', 'Tavus AI', 'WebRTC', 'Three.js'],
    gradient: 'from-blue-900/40 to-cyan-900/20',
    accentColor: '#0ea5e9',
    live: 'https://interview-ai-n.vercel.app',
    domain: 'interview-ai-n.vercel.app',
    github: 'https://github.com/SurinderTech/interview-ai',
  },
]

const DESKTOP_W = 1280
const DESKTOP_H = 800

function LiveProjectFrame({ project }: { project: Project }) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.45)
  const [loaded, setLoaded] = useState(false)
  const [interactive, setInteractive] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const el = viewportRef.current
    if (!el) return

    const updateScale = () => {
      const width = el.clientWidth
      if (width > 0) {
        setScale(width / DESKTOP_W)
      }
    }

    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleReload = () => {
    setLoaded(false)
    setReloadKey(k => k + 1)
  }

  return (
    <div
      className={`relative rounded-2xl overflow-hidden border transition-all duration-300 bg-surface shadow-2xl ${
        interactive
          ? 'border-accent/70 ring-1 ring-accent/30'
          : 'border-border hover:border-accent/40'
      }`}
    >
      {/* Browser chrome bar */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-bg/95 border-b border-border">
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>

        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-0 mx-1.5 px-2.5 py-1 bg-surface border border-border/80 rounded-md flex items-center gap-2 text-[11px] text-muted hover:text-text transition-colors"
          title={`Open ${project.live}`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
              loaded ? 'bg-green-400 animate-pulse' : 'bg-yellow-400 animate-pulse'
            }`}
          />
          <span className="truncate font-mono">{project.domain}</span>
        </a>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setInteractive(v => !v)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
              interactive
                ? 'bg-accent text-white'
                : 'bg-surface border border-border text-muted hover:text-text hover:border-accent/50'
            }`}
            title={interactive ? 'Lock scroll inside preview' : 'Interact with live site'}
          >
            {interactive ? 'Interactive' : 'Preview'}
          </button>
          <button
            type="button"
            onClick={handleReload}
            className="w-6 h-6 rounded-md bg-surface border border-border text-muted hover:text-text hover:border-accent/50 flex items-center justify-center text-xs transition-colors"
            title="Reload live preview"
            aria-label={`Reload ${project.title} preview`}
          >
            ↻
          </button>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="w-6 h-6 rounded-md bg-surface border border-border text-muted hover:text-text hover:border-accent/50 flex items-center justify-center text-xs transition-colors"
            title="Open in new tab"
            aria-label={`Open ${project.title} in new tab`}
          >
            ↗
          </a>
        </div>
      </div>

      {/* Live 16:10 desktop-scaled iframe viewport */}
      <div
        ref={viewportRef}
        className={`relative w-full aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.gradient}`}
      >
        {!loaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-bg/80 backdrop-blur-sm">
            <span className="text-4xl animate-pulse">{project.emoji}</span>
            <p className="text-xs text-muted font-mono">Loading {project.domain}...</p>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-accent hover:underline"
            >
              Open live site ↗
            </a>
          </div>
        )}

        <iframe
          key={reloadKey}
          src={project.live}
          title={`${project.title} live preview`}
          loading="lazy"
          allow="fullscreen"
          onLoad={() => setLoaded(true)}
          className={`border-0 bg-white transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${interactive ? 'pointer-events-auto' : 'pointer-events-none'}`}
          style={{
            width: DESKTOP_W,
            height: DESKTOP_H,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        />

        {/* Click-to-interact overlay when in Preview mode so page scroll isn't hijacked */}
        {!interactive && loaded && (
          <button
            type="button"
            onClick={() => setInteractive(true)}
            aria-label={`Click to interact with ${project.title}`}
            className="group/overlay absolute inset-0 z-20 flex items-end justify-end p-3 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-200 cursor-pointer"
          >
            <span className="px-3 py-1.5 rounded-full bg-bg/90 border border-border text-xs font-medium text-text shadow-lg">
              Click to interact with live UI
            </span>
          </button>
        )}
      </div>
    </div>
  )
}

export default function Projects({ onOrder }: { onOrder: (service?: string) => void }) {
  return (
    <section id="projects" className="py-24 border-t border-border/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="section-label mb-4">VENTURE SHOWCASE</p>
          <h2 className="font-display text-5xl lg:text-7xl font-black leading-tight">
            WORK THAT{' '}
            <span className="italic gradient-text">SPEAKS</span>
          </h2>
        </div>

        <div className="space-y-12">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              {/* Text side */}
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-8 bg-accent rounded-full" />
                  <h3 className="font-display text-3xl font-bold">{p.title}</h3>
                </div>
                <p className="text-muted leading-relaxed mb-6">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tags.map(tag => (
                    <span key={tag} className="pill text-xs">{tag}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface border border-border rounded-full text-sm font-medium hover:border-accent hover:text-accent transition-all"
                  >
                    🔗 Live Preview
                  </a>
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface border border-border rounded-full text-sm font-medium hover:border-accent hover:text-accent transition-all"
                    >
                      <GitHubLogo className="w-4 h-4" /> GitHub
                    </a>
                  )}
                  <button
                    onClick={() => onOrder('Custom Project')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white rounded-full text-sm font-medium hover:bg-accent/90 transition-all"
                  >
                    Order Similar →
                  </button>
                </div>
              </div>

              {/* Live interactive browser showcase */}
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <LiveProjectFrame project={p} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/SurinderTech?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted hover:text-text transition-colors text-sm"
          >
            See more projects on GitHub →
          </a>
        </div>
      </div>
    </section>
  )
}
