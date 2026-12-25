'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import type { TechFilterKey } from './Projects'

interface TechNode {
  id: Exclude<TechFilterKey, null>
  name: string
  role: string
  behavior: string
  projects: string[]
  x: number
  y: number
  color: string
}

const NODES: TechNode[] = [
  {
    id: 'python',
    name: 'Python',
    role: 'AI & Backend Core',
    behavior: 'Cyan circuit snake illuminates downstream LangGraph, OCR & FastAPI modules.',
    projects: ['GrowthOS', 'VedaAI', 'Operator AI', 'Autonomous Job Agent'],
    x: 20,
    y: 30,
    color: '#00E5FF',
  },
  {
    id: 'cpp',
    name: 'C++ & Algorithms',
    role: '#100DaysOfCode',
    behavior: 'Real-time binary sorting pulse across algorithmic memory blocks.',
    projects: ['Competitive DSA', 'Autonomous Job Agent'],
    x: 78,
    y: 26,
    color: '#3B82F6',
  },
  {
    id: 'fastapi',
    name: 'FastAPI & REST',
    role: 'Low-Latency APIs',
    behavior: 'Bidirectional telemetry packets flashing 200 OK across async pipelines.',
    projects: ['GrowthOS', 'VedaAI', 'Operator AI', 'Travel with Mukesh'],
    x: 50,
    y: 52,
    color: '#10B981',
  },
  {
    id: 'react',
    name: 'React / Next.js / Expo',
    role: 'Interactive Interfaces',
    behavior: 'Atomic wireframe morphing between mobile device & desktop canvas.',
    projects: ['GrowthOS', 'VedaAI', 'InterviewAI', 'Travel with Mukesh'],
    x: 23,
    y: 76,
    color: '#00E5FF',
  },
  {
    id: 'n8n',
    name: 'n8n & Agentic Workflows',
    role: 'Autonomous Orchestration',
    behavior: 'Chain-reaction relay firing sequential webhook & CRM actions.',
    projects: ['GrowthOS', 'Operator AI', 'Autonomous Job Agent'],
    x: 78,
    y: 75,
    color: '#3B82F6',
  },
]

const EDGES: [number, number][] = [
  [0, 2],
  [1, 2],
  [2, 3],
  [2, 4],
  [0, 3],
  [1, 4],
  [3, 4],
]

export default function TechArsenal({
  activeTech,
  onSelectTech,
}: {
  activeTech: TechFilterKey
  onSelectTech: (tech: TechFilterKey) => void
}) {
  const [hoveredTech, setHoveredTech] = useState<Exclude<TechFilterKey, null>>('python')
  const [sortBars, setSortBars] = useState([52, 24, 88, 36, 94, 42, 76])
  const [deviceDesktop, setDeviceDesktop] = useState(true)
  const [relayStep, setRelayStep] = useState(0)

  const focusTech = activeTech || hoveredTech
  const currentNode = NODES.find(n => n.id === focusTech) || NODES[0]

  // Signature interactive micro-animations per selected/hovered node
  useEffect(() => {
    if (focusTech === 'cpp') {
      const id = setInterval(() => {
        setSortBars(prev => {
          const sorted = [...prev].sort((a, b) => a - b)
          const isSorted = prev.every((v, i) => v === sorted[i])
          return isSorted ? [68, 22, 92, 38, 84, 18, 58] : sorted
        })
      }, 1100)
      return () => clearInterval(id)
    }

    if (focusTech === 'react') {
      const id = setInterval(() => setDeviceDesktop(d => !d), 1400)
      return () => clearInterval(id)
    }

    if (focusTech === 'n8n') {
      const id = setInterval(() => setRelayStep(s => (s + 1) % 4), 650)
      return () => clearInterval(id)
    }
  }, [focusTech])

  const handleToggleNode = (id: Exclude<TechFilterKey, null>) => {
    setHoveredTech(id)
    onSelectTech(activeTech === id ? null : id)
  }

  return (
    <section id="arsenal" className="py-24 border-t border-[rgba(56,189,248,0.14)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="section-label mb-3">02 // LIVING TECH ARSENAL</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em]">
              Signature <span className="gradient-text">Node Graph</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-[#94A3B8] max-w-md">
            Hover to trigger signature node telemetry. Click any technology to filter matching shipped products in Section 01.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Force-Directed Topology (Desktop) + Swipeable/Tap Deck (Mobile) */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-5 sm:p-6 relative overflow-hidden">
            {/* Desktop interactive graph */}
            <div className="hidden sm:block relative h-[360px] w-full">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {EDGES.map(([aIdx, bIdx], idx) => {
                  const a = NODES[aIdx]
                  const b = NODES[bIdx]
                  const isConnected = a.id === focusTech || b.id === focusTech
                  return (
                    <g key={idx}>
                      <line
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={isConnected ? '#00E5FF' : 'rgba(56,189,248,0.18)'}
                        strokeWidth={isConnected ? 0.65 : 0.35}
                        strokeDasharray={isConnected && focusTech === 'python' ? '3 2' : undefined}
                      />
                      {isConnected && (
                        <circle r="1.1" fill="#00E5FF">
                          <animateMotion
                            dur={focusTech === 'fastapi' ? '0.9s' : '1.8s'}
                            repeatCount="indefinite"
                            path={`M${a.x},${a.y} L${b.x},${b.y}`}
                          />
                        </circle>
                      )}
                    </g>
                  )
                })}
              </svg>

              {NODES.map(node => {
                const isFocused = node.id === focusTech
                const isPinned = activeTech === node.id
                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setHoveredTech(node.id)}
                    onClick={() => handleToggleNode(node.id)}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute px-4 py-2.5 rounded-2xl border backdrop-blur-xl transition-all text-left ${
                      isPinned
                        ? 'bg-[#00E5FF] text-[#06090F] border-[#00E5FF] shadow-[0_0_28px_rgba(0,229,255,0.45)] scale-105'
                        : isFocused
                          ? 'bg-[#0E1624]/95 text-[#E2E8F0] border-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.25)] scale-105'
                          : 'bg-[#06090F]/85 text-[#94A3B8] border-[rgba(56,189,248,0.24)] hover:text-[#E2E8F0]'
                    }`}
                  >
                    <div className="font-mono text-[10px] opacity-80">
                      {node.role}
                    </div>
                    <div className="font-display text-sm font-bold whitespace-nowrap">
                      {node.name}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Mobile Swipeable / Tap Pill Deck */}
            <div className="sm:hidden flex gap-2.5 overflow-x-auto pb-2">
              {NODES.map(node => {
                const isSelected = node.id === focusTech
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleToggleNode(node.id)}
                    className={`shrink-0 px-4 py-3 rounded-2xl border text-left ${
                      isSelected
                        ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]'
                        : 'bg-[#06090F]/80 border-[rgba(56,189,248,0.2)] text-[#94A3B8]'
                    }`}
                  >
                    <p className="font-mono text-[10px]">{node.role}</p>
                    <p className="font-display text-sm font-bold text-[#E2E8F0]">
                      {node.name}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Signature Live Micro-Animation Inspector Panel */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[10px] text-[#00E5FF] uppercase tracking-widest">
                  ACTIVE NODE TELEMETRY
                </span>
                {activeTech && (
                  <button
                    type="button"
                    onClick={() => onSelectTech(null)}
                    className="font-mono text-[10px] text-[#10B981] hover:underline"
                  >
                    Clear Filter ✕
                  </button>
                )}
              </div>
              <h3 className="font-display text-2xl font-bold text-[#E2E8F0]">
                {currentNode.name}
              </h3>
              <p className="text-xs font-mono text-[#3B82F6] mt-0.5">
                {currentNode.role}
              </p>
              <p className="text-sm text-[#94A3B8] mt-3 leading-relaxed">
                {currentNode.behavior}
              </p>
            </div>

            {/* Node-Specific Signature Visual */}
            <div className="p-4 rounded-2xl bg-[#06090F]/90 border border-[rgba(56,189,248,0.2)] min-h-[120px] flex flex-col justify-center">
              {focusTech === 'python' && (
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[10px] text-[#00E5FF]">
                    <span>CYBERNETIC CIRCUIT TRACE</span>
                    <span>LangGraph · OCR · FastAPI</span>
                  </div>
                  <svg viewBox="0 0 260 44" className="w-full h-11">
                    <path
                      d="M10 22 Q55 6 100 22 T190 22 T250 22"
                      fill="none"
                      stroke="rgba(56,189,248,0.22)"
                      strokeWidth="3"
                    />
                    <motion.path
                      d="M10 22 Q55 6 100 22 T190 22 T250 22"
                      fill="none"
                      stroke="#00E5FF"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="48 180"
                      animate={{ strokeDashoffset: [0, -228] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                    />
                  </svg>
                </div>
              )}

              {focusTech === 'cpp' && (
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[10px] text-[#3B82F6]">
                    <span>LIVE ARRAY SORT PULSE</span>
                    <span>O(N log N)</span>
                  </div>
                  <div className="h-14 flex items-end gap-2 pt-2">
                    {sortBars.map((val, idx) => (
                      <motion.div
                        key={idx}
                        layout
                        className="flex-1 rounded-t bg-gradient-to-t from-[#3B82F6] to-[#00E5FF]"
                        style={{ height: `${val}%` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {focusTech === 'fastapi' && (
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between text-[#10B981]">
                    <span>POST /api/v1/orchestrate</span>
                    <span className="px-2 py-0.5 rounded bg-[#10B981]/15">200 OK</span>
                  </div>
                  <div className="flex items-center justify-between text-[#00E5FF]">
                    <span>GET /api/v1/telemetry</span>
                    <span className="px-2 py-0.5 rounded bg-[#00E5FF]/15">24ms</span>
                  </div>
                </div>
              )}

              {focusTech === 'react' && (
                <div className="flex items-center justify-between gap-4">
                  <div className="font-mono text-[11px] text-[#94A3B8]">
                    Viewport Morph:{' '}
                    <span className="text-[#00E5FF]">
                      {deviceDesktop ? 'Next.js Desktop' : 'Expo Mobile'}
                    </span>
                  </div>
                  <motion.div
                    animate={{
                      width: deviceDesktop ? 104 : 42,
                      height: deviceDesktop ? 58 : 66,
                    }}
                    transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                    className="rounded-lg border-2 border-[#00E5FF] bg-[#00E5FF]/10 flex items-center justify-center font-mono text-[10px] text-[#00E5FF]"
                  >
                    {deviceDesktop ? '16:9' : '9:16'}
                  </motion.div>
                </div>
              )}

              {focusTech === 'n8n' && (
                <div className="grid grid-cols-4 gap-2 text-center font-mono text-[10px]">
                  {['Trigger', 'Parse', 'Enrich', 'Dispatch'].map((step, i) => (
                    <div
                      key={step}
                      className={`py-2.5 rounded-lg border transition-all ${
                        relayStep === i
                          ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]'
                          : 'bg-[#0E1624] border-[rgba(56,189,248,0.16)] text-[#94A3B8]'
                      }`}
                    >
                      {step}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Powered Projects */}
            <div>
              <p className="font-mono text-[10px] text-[#94A3B8] uppercase mb-2">
                Powers Shipped Systems:
              </p>
              <div className="flex flex-wrap gap-2">
                {currentNode.projects.map(p => (
                  <a
                    key={p}
                    href="#work"
                    onClick={() => onSelectTech(currentNode.id)}
                    className="pill text-[11px]"
                  >
                    {p}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
