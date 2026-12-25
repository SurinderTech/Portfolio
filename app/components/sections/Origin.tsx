'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const MILESTONES = [
  {
    code: '01 // FOUNDATIONS',
    title: 'C++ STL, Algorithms & #100DaysOfCode',
    detail:
      'Built strong algorithmic instincts through daily problem-solving, trees, graphs, dynamic programming, and strict #100DaysOfCode execution discipline.',
    tags: ['C++ STL', 'DSA', '#100DaysOfCode'],
  },
  {
    code: '02 // AI SYSTEMS ENGINEERING',
    title: 'Python, FastAPI, n8n & Agent Orchestration',
    detail:
      'Architected production backend APIs, Celery/Redis workers, multi-step n8n pipelines, and LangGraph state machines backed by PostgreSQL.',
    tags: ['Python', 'FastAPI', 'LangGraph', 'n8n'],
  },
  {
    code: '03 // PRODUCT & STARTUP EXECUTION',
    title: 'Launching VedaAI, Operator AI, InterviewAI & GrowthOS',
    detail:
      'Shipped full-stack AI platforms solving real bottlenecks — from OCR visual grounding and voice CRM automation to interactive AI execution ecosystems.',
    tags: ['GrowthOS', 'VedaAI', 'Operator AI', 'InterviewAI'],
  },
]

const PRINCIPLES = [
  {
    num: 'P-01',
    title: 'Execution Over Hype',
    desc: 'Ship working systems that solve measurable problems instead of chasing buzzwords.',
  },
  {
    num: 'P-02',
    title: 'Obsess Over Craft & Latency',
    desc: 'Fast, deterministic backends paired with cinematic, zero-friction interfaces.',
  },
  {
    num: 'P-03',
    title: 'Relentless Iteration',
    desc: 'Treat every product launch, chess match, and build sprint as a tight feedback loop.',
  },
]

export default function Origin() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="origin" className="py-24 border-t border-[rgba(56,189,248,0.14)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="text-center mb-20">
          <p className="section-label mb-3">06 // ORIGIN &amp; FOUNDER ETHOS</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em]">
            Engineering <span className="gradient-text">Trajectory</span>
          </h2>
        </div>

        {/* Scroll-Driven Vertical Circuit Timeline */}
        <div ref={containerRef} className="relative max-w-4xl mx-auto mb-24">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-[rgba(56,189,248,0.18)] md:-translate-x-px">
            <motion.div
              style={{ scaleY: lineScale, transformOrigin: 'top' }}
              className="w-full h-full bg-gradient-to-b from-[#00E5FF] via-[#3B82F6] to-[#10B981]"
            />
          </div>

          <div className="space-y-14">
            {MILESTONES.map((m, idx) => (
              <motion.div
                key={m.code}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 pl-14 md:pl-0 ${
                  idx % 2 === 0 ? '' : 'md:flex-row-reverse'
                }`}
              >
                <div
                  className={`flex-1 ${
                    idx % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <span className="font-mono text-xs text-[#00E5FF]">
                    {m.code}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#E2E8F0] mt-1 mb-2">
                    {m.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-3">
                    {m.detail}
                  </p>
                  <div
                    className={`flex flex-wrap gap-2 ${
                      idx % 2 === 0 ? 'md:justify-end' : ''
                    }`}
                  >
                    {m.tags.map(t => (
                      <span key={t} className="pill text-[11px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Circuit Node */}
                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#06090F] border-2 border-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.6)] flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-[#00E5FF]" />
                </div>

                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3 Core Operating Principles — Clean Architectural Rail (not heavy cards) */}
        <div className="border-y border-[rgba(56,189,248,0.2)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(56,189,248,0.2)]">
          {PRINCIPLES.map(p => (
            <div key={p.num} className="p-7 sm:p-8 space-y-2.5">
              <span className="font-mono text-xs text-[#00E5FF]">{p.num}</span>
              <h3 className="font-display text-xl font-bold text-[#E2E8F0]">
                {p.title}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
