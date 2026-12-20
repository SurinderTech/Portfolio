'use client'
import { motion } from 'framer-motion'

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
                      💻 GitHub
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

              {/* Visual card side */}
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <motion.div
                  whileHover={{ scale: 1.02, rotateY: 3 }}
                  transition={{ duration: 0.3 }}
                  className={`relative rounded-2xl overflow-hidden border border-border bg-gradient-to-br ${p.gradient} h-64 flex items-center justify-center`}
                >
                  {/* Mock UI inside */}
                  <div className="absolute inset-0 p-6">
                    {/* Fake browser bar */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-3 h-3 rounded-full bg-red-500/60"/>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/60"/>
                      <div className="w-3 h-3 rounded-full bg-green-500/60"/>
                      <div className="flex-1 ml-2 h-5 bg-surface/60 rounded-md flex items-center px-2.5 text-[11px] text-muted truncate">
                        {p.domain}
                      </div>
                    </div>
                    {/* Fake content */}
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {[1,2,3].map(n => (
                        <div key={n} className="h-16 bg-surface/40 rounded-lg border border-white/5"/>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 bg-surface/40 rounded w-3/4"/>
                      <div className="h-3 bg-surface/40 rounded w-1/2"/>
                      <div className="h-3 bg-surface/40 rounded w-2/3"/>
                    </div>
                  </div>

                  <span className="text-8xl opacity-20 group-hover:opacity-30 transition-opacity z-10">
                    {p.emoji}
                  </span>
                </motion.div>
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
