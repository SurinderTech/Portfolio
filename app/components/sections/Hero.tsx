'use client'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useAmbientAudio } from '../AudioContext'
import { SocialLinks } from '../SocialLinks'

const CONSOLE_LINES = [
  { key: 'runtime', val: 'LangGraph + FastAPI + Next.js 16' },
  { key: 'agents', val: 'GrowthOS · VedaAI · OperatorAI · InterviewAI' },
  { key: 'ocr_grounding', val: 'Bounding-box hierarchy verified (99.2%)' },
  { key: 'telemetry', val: 'p95 latency 24ms · status 200 OK' },
]

export default function Hero() {
  const { isAmbientOn, toggleAmbient, eqLevels } = useAmbientAudio()
  const prefersReduced = useReducedMotion()
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [latency, setLatency] = useState(24)

  useEffect(() => {
    const id = setInterval(() => {
      setLatency(21 + Math.floor(Math.random() * 6))
    }, 2400)
    return () => clearInterval(id)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: ny * -8, y: nx * 10 })
  }

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden obsidian-grid"
    >
      {/* Ambient Obsidian Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[#00E5FF]/[0.06] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 w-[440px] h-[440px] rounded-full bg-[#3B82F6]/[0.08] blur-[130px]"
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* 45% Left Editorial Anchor */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel font-mono text-[11px] tracking-[0.18em] text-[#00E5FF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            AI ENGINEER • FULL-STACK ARCHITECT • FOUNDER
          </div>

          <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.65rem] font-bold tracking-[-0.03em] leading-[1.04] text-[#E2E8F0]">
            Systems That{' '}
            <span className="gradient-text">Think.</span>
            <br />
            Products That{' '}
            <span className="text-[#00E5FF]">Ship.</span>
          </h1>

          <p className="text-[#94A3B8] text-base sm:text-[17px] leading-relaxed max-w-xl">
            I architect autonomous AI agents, document intelligence engines, and
            interactive digital ecosystems—turning complex engineering into
            seamless user experiences.
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00E5FF] text-[#06090F] font-display font-bold text-sm hover:-translate-y-0.5 transition-all glow-cyan"
            >
              Explore Shipped Work ↓
            </a>

            <button
              type="button"
              onClick={toggleAmbient}
              className={`inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl glass-panel font-mono text-xs transition-all ${
                isAmbientOn
                  ? 'border-[#00E5FF]/60 text-[#00E5FF]'
                  : 'text-[#E2E8F0] hover:border-[#00E5FF]/40'
              }`}
            >
              <span>♪</span>
              <span>
                {isAmbientOn ? 'Ambient Mode: Active' : 'Enter Ambient Mode'}
              </span>
            </button>
          </div>

          {/* Direct Brand Logo Social Links */}
          <div className="pt-1">
            <SocialLinks variant="pills" />
          </div>

          {/* Minimalist Monospace Proof Strip */}
          <div className="pt-4 border-t border-[rgba(56,189,248,0.16)] font-mono text-[11px] tracking-wider text-[#94A3B8] flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="text-[#E2E8F0] font-semibold">
              4+ PRODUCTION AI PLATFORMS
            </span>
            <span className="text-[#00E5FF]">|</span>
            <span>100 DAYS OF CODE</span>
            <span className="text-[#00E5FF]">|</span>
            <span>FULL-STACK &amp; AGENTIC AI</span>
          </div>
        </motion.div>

        {/* 55% Right Interactive 3D Stage */}
        <div
          className="lg:col-span-7 flex items-center justify-center"
          style={{ perspective: 1200 }}
        >
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { rotateX: tilt.x, rotateY: tilt.y }
            }
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className="relative w-full max-w-[640px] py-6"
          >
            {/* Orbit Ring Backdrop */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-6 rounded-full border border-dashed border-[#00E5FF]/15 pointer-events-none"
            />

            {/* Main Obsidian Terminal Console */}
            <div className="relative z-10 glass-panel rounded-2xl p-5 sm:p-6 shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[rgba(56,189,248,0.16)]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00E5FF]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                  <span className="ml-2 font-mono text-[11px] text-[#94A3B8]">
                    surinder@obsidian-core:~/systems
                  </span>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30">
                  LIVE ORCHESTRATION
                </span>
              </div>

              {/* Terminal lines */}
              <div className="space-y-2.5 font-mono text-xs sm:text-[13px] mb-5">
                {CONSOLE_LINES.map(line => (
                  <div
                    key={line.key}
                    className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 px-3 py-2 rounded-lg bg-[#06090F]/75 border border-[rgba(56,189,248,0.1)]"
                  >
                    <span className="text-[#00E5FF] shrink-0">
                      $ {line.key}:
                    </span>
                    <span className="text-[#E2E8F0] truncate">{line.val}</span>
                  </div>
                ))}
              </div>

              {/* Orbit-linked Glass Satellite Modules */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* 1. Live Waveform Ring */}
                <button
                  type="button"
                  onClick={toggleAmbient}
                  className="text-left p-3.5 rounded-xl bg-[#06090F]/85 border border-[rgba(56,189,248,0.2)] hover:border-[#00E5FF]/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] text-[#94A3B8]">
                      AUDIO STEM
                    </span>
                    <span className="font-mono text-[10px] text-[#00E5FF]">
                      {isAmbientOn ? 'ACTIVE' : 'MUTED'}
                    </span>
                  </div>
                  <div className="h-9 flex items-end gap-1">
                    {[
                      eqLevels[0],
                      eqLevels[1],
                      eqLevels[2],
                      eqLevels[3],
                      eqLevels[1],
                      eqLevels[2],
                      eqLevels[0],
                      eqLevels[3],
                    ].map((v, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-sm bg-gradient-to-t from-[#3B82F6] to-[#00E5FF] transition-all duration-150"
                        style={{ height: `${Math.max(20, Math.round(v * 100))}%` }}
                      />
                    ))}
                  </div>
                </button>

                {/* 2. Miniature Glowing Chessboard */}
                <Link
                  href="/#arena"
                  className="p-3.5 rounded-xl bg-[#06090F]/85 border border-[rgba(56,189,248,0.2)] hover:border-[#00E5FF]/50 transition-all flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="font-mono text-[10px] text-[#94A3B8] block">
                      ARENA
                    </span>
                    <span className="font-mono text-xs text-[#E2E8F0] font-semibold">
                      Chess Bot ♟️
                    </span>
                    <span className="font-mono text-[10px] text-[#00E5FF] block mt-0.5">
                      Challenge →
                    </span>
                  </div>
                  <div className="grid grid-cols-4 w-12 h-12 rounded overflow-hidden border border-[#00E5FF]/30 shrink-0">
                    {Array.from({ length: 16 }).map((_, idx) => {
                      const r = Math.floor(idx / 4)
                      const c = idx % 4
                      return (
                        <div
                          key={idx}
                          className={
                            (r + c) % 2 === 0
                              ? 'bg-[#0E1624]'
                              : 'bg-[#00E5FF]/25'
                          }
                        />
                      )
                    })}
                  </div>
                </Link>

                {/* 3. Real-Time API Latency Telemetry */}
                <div className="p-3.5 rounded-xl bg-[#06090F]/85 border border-[rgba(56,189,248,0.2)] flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[#94A3B8]">
                      API LATENCY
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  </div>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="font-display text-2xl font-bold text-[#10B981]">
                      {latency}ms
                    </span>
                    <span className="font-mono text-[10px] text-[#94A3B8]">
                      200 OK
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#3B82F6]">
                    edge: sin1 · fast-path
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
