'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { GitHubLogo } from '../SocialLinks'
import { useAmbientAudio } from '../AudioContext'

export type TechFilterKey =
  | 'python'
  | 'cpp'
  | 'fastapi'
  | 'react'
  | 'n8n'
  | null

const OPERATOR_NODES = [
  {
    id: 'inbound',
    label: 'Inbound Call',
    sub: 'Voice / SIP',
    payload: `{
  "event": "call.received",
  "from": "+919876543210",
  "language": "en-IN / hinglish",
  "latency_ms": 18
}`,
  },
  {
    id: 'intent',
    label: 'LLM Intent Parser',
    sub: 'LangGraph Node',
    payload: `{
  "intent": "property_visit_booking",
  "lead_score": 0.92,
  "budget": "1.2Cr - 1.5Cr",
  "qualified": true
}`,
  },
  {
    id: 'hubspot',
    label: 'HubSpot CRM Sync',
    sub: 'Idempotent Upsert',
    payload: `{
  "crm": "hubspot_v3",
  "contact_id": "hs_849201",
  "stage": "Qualified_Visit",
  "status": "200 OK"
}`,
  },
  {
    id: 'calendar',
    label: 'Calendar Locked',
    sub: 'Conflict Checked',
    payload: `{
  "calendar": "google_oauth",
  "slot_ist": "Tomorrow 11:30 AM",
  "double_booking": false,
  "confirmed": true
}`,
  },
]

export default function Projects({
  activeTech,
  onClearFilter,
}: {
  activeTech: TechFilterKey
  onClearFilter: () => void
}) {
  const { setDucked } = useAmbientAudio()

  // GrowthOS internal interactive mode
  const [growthTab, setGrowthTab] = useState<'student' | 'leaderboard'>('student')
  // VedaAI drag-to-compare slider (0-100%)
  const [sliderPos, setSliderPos] = useState(58)
  // Operator AI selected node
  const [opNodeIdx, setOpNodeIdx] = useState(1)
  // InterviewAI live voice rubric simulation
  const [interviewLive, setInterviewLive] = useState(false)

  const matches = (techs: Exclude<TechFilterKey, null>[]) =>
    !activeTech || techs.includes(activeTech)

  const cardClass = (techs: Exclude<TechFilterKey, null>[]) =>
    `glass-panel rounded-3xl p-6 sm:p-7 transition-all duration-300 ${
      matches(techs)
        ? activeTech
          ? 'border-[#00E5FF]/70 shadow-[0_0_36px_rgba(0,229,255,0.18)]'
          : 'glass-panel-hover'
        : 'opacity-30 scale-[0.99]'
    }`

  return (
    <section id="work" className="py-24 border-t border-[rgba(56,189,248,0.14)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="section-label mb-3">01 // PROOF OVER PROMISES</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em]">
              Shipped AI{' '}
              <span className="gradient-text">Systems</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {activeTech && (
              <button
                type="button"
                onClick={onClearFilter}
                className="px-4 py-2 rounded-full bg-[#00E5FF]/15 border border-[#00E5FF]/50 font-mono text-xs text-[#00E5FF] hover:bg-[#00E5FF]/25 transition-colors"
              >
                Filtered by: {activeTech.toUpperCase()} ✕
              </button>
            )}
            <Link
              href="/services"
              className="px-4 py-2 rounded-full glass-panel font-mono text-xs text-[#94A3B8] hover:text-[#00E5FF] transition-colors"
            >
              Client Services &amp; Pricing →
            </Link>
          </div>
        </div>

        {/* ASYMMETRIC BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* ─── FLAGSHIP 1: GROWTHOS (FULL-WIDTH HERO BENTO) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`lg:col-span-12 ${cardClass(['python', 'fastapi', 'react', 'n8n'])}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 font-mono text-[10px] text-[#10B981]">
                    FLAGSHIP 01 · LIVE ECOSYSTEM
                  </span>
                  <span className="font-mono text-[11px] text-[#94A3B8]">
                    growthosai.tech
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#E2E8F0]">
                  GrowthOS
                </h3>
                <p className="text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
                  100% online-first productivity, digital learning, and competitive assessment ecosystem — combining real-time state sync, timed CSE challenges, and LangGraph AI orchestration.
                </p>

                <ul className="space-y-1.5 font-mono text-xs text-[#E2E8F0]/90">
                  <li><span className="text-[#00E5FF]">▸</span> Real-time state synchronization &amp; live ranks</li>
                  <li><span className="text-[#00E5FF]">▸</span> Timed CSE coding &amp; AI bot challenges</li>
                  <li><span className="text-[#00E5FF]">▸</span> Next.js + FastAPI + PostgreSQL + LangGraph</li>
                </ul>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="https://www.growthosai.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[#00E5FF] text-[#06090F] font-mono text-xs font-bold hover:brightness-110 transition-all"
                  >
                    Launch GrowthOS ↗
                  </a>
                  <a
                    href="https://github.com/SurinderTech/GrowthOS"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#06090F] border border-[rgba(56,189,248,0.22)] font-mono text-xs text-[#E2E8F0] hover:border-[#00E5FF] transition-colors"
                  >
                    <GitHubLogo className="w-4 h-4" /> Source
                  </a>
                </div>
              </div>

              {/* Interactive Embedded UI Preview: Toggle Student View vs Live Leaderboard */}
              <div className="lg:col-span-7 rounded-2xl bg-[#06090F]/90 border border-[rgba(56,189,248,0.22)] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-[rgba(56,189,248,0.14)]">
                  <span className="font-mono text-[11px] text-[#94A3B8]">
                    INTERACTIVE CONSOLE // TOGGLE VIEW
                  </span>
                  <div className="flex bg-[#0E1624] p-1 rounded-lg border border-[rgba(56,189,248,0.2)]">
                    <button
                      type="button"
                      onClick={() => setGrowthTab('student')}
                      className={`px-3 py-1 rounded-md font-mono text-[11px] transition-all ${
                        growthTab === 'student'
                          ? 'bg-[#00E5FF] text-[#06090F] font-bold'
                          : 'text-[#94A3B8] hover:text-[#E2E8F0]'
                      }`}
                    >
                      Student View
                    </button>
                    <button
                      type="button"
                      onClick={() => setGrowthTab('leaderboard')}
                      className={`px-3 py-1 rounded-md font-mono text-[11px] transition-all ${
                        growthTab === 'leaderboard'
                          ? 'bg-[#00E5FF] text-[#06090F] font-bold'
                          : 'text-[#94A3B8] hover:text-[#E2E8F0]'
                      }`}
                    >
                      Live Leaderboard
                    </button>
                  </div>
                </div>

                {growthTab === 'student' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2 p-4 rounded-xl bg-[#0E1624]/80 border border-[rgba(56,189,248,0.16)] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-[#00E5FF]">
                          TIMED CSE QUIZ · MODULE 04
                        </span>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981]">
                          04:18 LEFT
                        </span>
                      </div>
                      <p className="font-display text-base font-semibold text-[#E2E8F0]">
                        Graph Cycle Detection &amp; Topological Sort
                      </p>
                      <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                        <div className="p-2 rounded bg-[#06090F] border border-[#00E5FF]/40 text-[#00E5FF]">
                          A) Kahn&apos;s O(V + E) ✓
                        </div>
                        <div className="p-2 rounded bg-[#06090F] border border-[rgba(56,189,248,0.12)] text-[#94A3B8]">
                          B) Bellman O(V·E)
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#0E1624]/80 border border-[rgba(56,189,248,0.16)] flex flex-col justify-between">
                      <div>
                        <span className="font-mono text-[10px] text-[#3B82F6]">
                          AI BOT CHALLENGE
                        </span>
                        <p className="font-display text-lg font-bold text-[#E2E8F0] mt-1">
                          NOVA Agent
                        </p>
                        <p className="text-[11px] text-[#94A3B8] mt-1">
                          Active Sprint: 14-day streak · +420 XP
                        </p>
                      </div>
                      <div className="mt-3 h-1.5 rounded-full bg-[#06090F] overflow-hidden">
                        <div className="h-full w-4/5 bg-gradient-to-r from-[#00E5FF] to-[#10B981]" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 font-mono text-xs">
                    {[
                      { rank: '#01', user: 'surinder.dev', track: 'AI Systems + DSA', xp: '4,890 XP', status: 'ONLINE' },
                      { rank: '#02', user: 'arjun_cse', track: 'Backend FastAPI', xp: '4,520 XP', status: 'IN QUIZ' },
                      { rank: '#03', user: 'meera.ai', track: 'Full-Stack Next', xp: '4,210 XP', status: 'ACTIVE' },
                    ].map(row => (
                      <div
                        key={row.rank}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#0E1624]/80 border border-[rgba(56,189,248,0.14)]"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-[#00E5FF] font-bold">{row.rank}</span>
                          <span className="text-[#E2E8F0]">{row.user}</span>
                          <span className="hidden sm:inline text-[#94A3B8] text-[11px]">
                            · {row.track}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[#10B981]">{row.xp}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-[#06090F] border border-[rgba(56,189,248,0.2)] text-[#94A3B8]">
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* ─── FLAGSHIP 2: VEDAAI (DRAG-TO-COMPARE OCR GROUNDING SLIDER) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`lg:col-span-6 flex flex-col justify-between ${cardClass(['python', 'fastapi', 'react'])}`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/35 text-[#3B82F6]">
                  FLAGSHIP 02 · DOCUMENT INTELLIGENCE
                </span>
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  Drag Slider ↔
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                VedaAI
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                AI handwritten answer evaluation with hierarchical question graphs, bounding-box OCR alignment, and evidence-linked rubric grading.
              </p>

              {/* Interactive Drag-to-Compare Canvas */}
              <div className="relative h-56 rounded-2xl overflow-hidden border border-[rgba(56,189,248,0.24)] bg-[#06090F] select-none">
                {/* Right Side (Underneath): Grounded Bounding-Box AI Overlay */}
                <div className="absolute inset-0 p-4 flex flex-col justify-between bg-[#081221]">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#00E5FF]">AI VISUAL GROUNDING + RUBRIC</span>
                    <span className="px-2 py-0.5 rounded bg-[#10B981]/20 text-[#10B981]">
                      SCORE: 9.5 / 10
                    </span>
                  </div>

                  <div className="space-y-2.5 font-mono text-[11px]">
                    <div className="p-2.5 rounded-lg border-2 border-[#00E5FF] bg-[#00E5FF]/10">
                      <span className="text-[9px] text-[#00E5FF] block">
                        [BBOX Q2.a · conf 0.98]
                      </span>
                      <span className="text-[#E2E8F0]">
                        Time complexity O(V + E) derived correctly via BFS queue.
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg border-2 border-[#10B981] bg-[#10B981]/10">
                      <span className="text-[9px] text-[#10B981] block">
                        [RUBRIC STEP 2 · +4.5/5]
                      </span>
                      <span className="text-[#E2E8F0]">
                        Space complexity &amp; edge case handled cleanly.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Left Side (Clipped): Raw Scanned Handwritten Sheet */}
                <div
                  className="absolute inset-0 p-4 flex flex-col justify-between bg-[#141820]"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#94A3B8]">RAW SCANNED ANSWER SHEET</span>
                    <span className="text-[#94A3B8]">UNGRADED</span>
                  </div>
                  <div className="space-y-2 font-serif italic text-slate-300/80 text-sm leading-relaxed border-l-2 border-slate-600 pl-3">
                    <p>Q2(a): Using Breadth-First Search with adjacency list,</p>
                    <p>each vertex &amp; edge is visited at most once → O(V + E).</p>
                    <p>Queue stores frontier nodes safely without cycles.</p>
                  </div>
                  <div className="font-mono text-[10px] text-slate-500">
                    scan_page_03.png · multi-column raw input
                  </div>
                </div>

                {/* Divider line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-[#00E5FF] shadow-[0_0_12px_#00E5FF] pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                />

                {/* Range input overlay */}
                <input
                  type="range"
                  min={8}
                  max={92}
                  value={sliderPos}
                  onChange={e => setSliderPos(Number(e.target.value))}
                  aria-label="Compare raw handwritten scan with VedaAI visual grounding"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-5 mt-5 border-t border-[rgba(56,189,248,0.14)]">
              <a
                href="https://veda-ai-assingment.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#00E5FF] text-[#06090F] font-mono text-xs font-bold"
              >
                Live Demo ↗
              </a>
              <a
                href="https://github.com/SurinderTech/VedaAi-assingment"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#06090F] border border-[rgba(56,189,248,0.2)] font-mono text-xs text-[#E2E8F0] hover:border-[#00E5FF]"
              >
                <GitHubLogo className="w-4 h-4" /> GitHub
              </a>
            </div>
          </motion.div>

          {/* ─── FLAGSHIP 3: OPERATOR AI (LIVE ANIMATED NODE PIPELINE) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`lg:col-span-6 flex flex-col justify-between ${cardClass(['python', 'fastapi', 'n8n'])}`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#00E5FF]/15 border border-[#00E5FF]/35 text-[#00E5FF]">
                  FLAGSHIP 03 · AUTONOMOUS VOICE OPS
                </span>
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  Inspect Node Payload
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                Operator AI
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Multi-channel AI Sales &amp; Receptionist pipeline handling inbound voice calls, lead qualification, HubSpot CRM sync, and Google Calendar slot locking.
              </p>

              {/* Animated Node Pipeline */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {OPERATOR_NODES.map((node, idx) => {
                  const active = idx === opNodeIdx
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => setOpNodeIdx(idx)}
                      onClick={() => setOpNodeIdx(idx)}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        active
                          ? 'bg-[#00E5FF]/15 border-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.2)]'
                          : 'bg-[#06090F]/80 border-[rgba(56,189,248,0.16)] hover:border-[#00E5FF]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-[9px] text-[#00E5FF]">
                          0{idx + 1}
                        </span>
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            active ? 'bg-[#10B981] animate-pulse' : 'bg-[#3B82F6]/50'
                          }`}
                        />
                      </div>
                      <p className="font-mono text-[11px] font-semibold text-[#E2E8F0] leading-tight">
                        {node.label}
                      </p>
                      <p className="font-mono text-[9px] text-[#94A3B8] mt-0.5">
                        {node.sub}
                      </p>
                    </button>
                  )
                })}
              </div>

              {/* Exact API Payload Inspector */}
              <pre className="p-3.5 rounded-xl bg-[#06090F] border border-[rgba(56,189,248,0.2)] font-mono text-[11px] text-[#10B981] overflow-x-auto leading-relaxed">
                {OPERATOR_NODES[opNodeIdx].payload}
              </pre>
            </div>

            <div className="flex flex-wrap gap-3 pt-5 mt-5 border-t border-[rgba(56,189,248,0.14)]">
              <a
                href="https://operator-ai-ten.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#00E5FF] text-[#06090F] font-mono text-xs font-bold"
              >
                Live Platform ↗
              </a>
              <a
                href="https://github.com/SurinderTech/Operator_AI"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#06090F] border border-[rgba(56,189,248,0.2)] font-mono text-xs text-[#E2E8F0] hover:border-[#00E5FF]"
              >
                <GitHubLogo className="w-4 h-4" /> GitHub
              </a>
            </div>
          </motion.div>

          {/* ─── FLAGSHIP 4: INTERVIEWAI (AUDIO-REACTIVE WAVEFORM + RUBRIC) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`lg:col-span-7 flex flex-col justify-between ${cardClass(['react', 'python'])}`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6 space-y-3">
                <span className="inline-block font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 text-[#10B981]">
                  FLAGSHIP 04 · REAL-TIME AI AVATAR
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  InterviewAI
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  Real-time conversational WebRTC mock interviewer evaluating engineering candidates with adaptive follow-up questions and live rubric scoring.
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !interviewLive
                      setInterviewLive(next)
                      setDucked(next)
                    }}
                    className={`px-3.5 py-2 rounded-xl font-mono text-xs border transition-all ${
                      interviewLive
                        ? 'bg-[#10B981] text-[#06090F] border-[#10B981] font-bold'
                        : 'bg-[#06090F] text-[#00E5FF] border-[#00E5FF]/40'
                    }`}
                  >
                    {interviewLive ? '■ Stop Demo Simulation' : '▶ Simulate Rubric'}
                  </button>
                  <a
                    href="https://interview-ai-n.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-[#00E5FF] text-[#06090F] font-mono text-xs font-bold"
                  >
                    Live App ↗
                  </a>
                  <a
                    href="https://github.com/SurinderTech/interview-ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#06090F] border border-[rgba(56,189,248,0.2)] font-mono text-xs text-[#E2E8F0]"
                  >
                    <GitHubLogo className="w-3.5 h-3.5" /> Code
                  </a>
                </div>
              </div>

              <div className="sm:col-span-6 p-4 rounded-2xl bg-[#06090F]/90 border border-[rgba(56,189,248,0.2)] space-y-4">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#00E5FF]">PRIYA · TAVUS PHOENIX-4.5</span>
                  <span className="text-[#10B981]">
                    {interviewLive ? '● SPEAKING' : 'STANDBY'}
                  </span>
                </div>

                {/* Audio-reactive waveform */}
                <div className="h-12 flex items-center justify-center gap-1 px-2">
                  {[35, 70, 55, 95, 65, 88, 45, 92, 60, 80, 50, 72, 40].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={
                        interviewLive
                          ? { height: [`${h * 0.3}%`, `${h}%`, `${h * 0.4}%`] }
                          : { height: `${h * 0.45}%` }
                      }
                      transition={
                        interviewLive
                          ? { duration: 0.55 + (i % 4) * 0.12, repeat: Infinity }
                          : { duration: 0.3 }
                      }
                      className="w-1.5 rounded-full bg-gradient-to-t from-[#3B82F6] to-[#00E5FF]"
                    />
                  ))}
                </div>

                {/* Live Rubric Scoring Meters */}
                <div className="space-y-2">
                  {[
                    { label: 'System Design', pct: interviewLive ? 95 : 92 },
                    { label: 'DSA Clarity', pct: interviewLive ? 91 : 88 },
                    { label: 'Communication', pct: interviewLive ? 96 : 94 },
                  ].map(m => (
                    <div key={m.label} className="space-y-1">
                      <div className="flex justify-between font-mono text-[10px]">
                        <span className="text-[#94A3B8]">{m.label}</span>
                        <span className="text-[#00E5FF]">{m.pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#0E1624] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-[#10B981] transition-all duration-500"
                          style={{ width: `${m.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* ─── ADDITIONAL PRODUCTION SYSTEMS (AUTONOMOUS JOB AGENT + TRAVEL WITH MUKESH) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`lg:col-span-5 flex flex-col justify-between ${cardClass(['python', 'fastapi', 'react', 'cpp', 'n8n'])}`}
          >
            <div className="space-y-4">
              <span className="font-mono text-[10px] text-[#00E5FF] tracking-widest uppercase">
                MORE PRODUCTION DEPLOYMENTS
              </span>

              <div className="p-4 rounded-2xl bg-[#06090F]/80 border border-[rgba(56,189,248,0.16)] space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-lg font-bold text-[#E2E8F0]">
                    Autonomous Job Agent
                  </h4>
                  <a
                    href="https://autonomous-job-agent-omega.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-[#00E5FF] hover:underline"
                  >
                    Live ↗
                  </a>
                </div>
                <p className="text-xs text-[#94A3B8]">
                  3-layer deduplication, 6-criterion LLM matching &amp; instant WhatsApp alerts (Next.js 15, FastAPI, Celery, Redis).
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#06090F]/80 border border-[rgba(56,189,248,0.16)] space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-lg font-bold text-[#E2E8F0]">
                    Travel with Mukesh
                  </h4>
                  <a
                    href="https://travelwithmukesh.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-[#10B981] hover:underline"
                  >
                    Live ↗
                  </a>
                </div>
                <p className="text-xs text-[#94A3B8]">
                  Full-stack Himalayan travel &amp; fleet booking platform built with Next.js, FastAPI, and Supabase.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[rgba(56,189,248,0.14)] flex items-center justify-between font-mono text-xs">
              <a
                href="https://github.com/SurinderTech?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#94A3B8] hover:text-[#00E5FF] transition-colors"
              >
                All GitHub Repos →
              </a>
              <Link
                href="/services"
                className="text-[#00E5FF] hover:underline"
              >
                Hire / Services →
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
