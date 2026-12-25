'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { useAmbientAudio } from './AudioContext'
import { SocialLinks, WhatsAppLogo } from './SocialLinks'

interface QuickAction {
  id: string
  category: string
  label: string
  hint: string
  action: () => void
}

export default function CommandHudModals() {
  const router = useRouter()
  const {
    paletteOpen,
    setPaletteOpen,
    contactOpen,
    setContactOpen,
    isAmbientOn,
    toggleAmbient,
  } = useAmbientAudio()

  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!paletteOpen) setQuery('')
  }, [paletteOpen])

  const jumpTo = (href: string) => {
    setPaletteOpen(false)
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer')
    } else {
      router.push(href)
    }
  }

  const actions: QuickAction[] = [
    {
      id: 'growthos',
      category: '01. WORK',
      label: 'Inspect GrowthOS (growthosai.tech)',
      hint: 'Online AI Execution OS',
      action: () => jumpTo('/#work'),
    },
    {
      id: 'vedaai',
      category: '01. WORK',
      label: 'Inspect VedaAI (OCR Visual Grounding)',
      hint: 'Drag-to-compare demo',
      action: () => jumpTo('/#work'),
    },
    {
      id: 'operator',
      category: '01. WORK',
      label: 'Inspect Operator AI (Voice → CRM Pipeline)',
      hint: 'Live node telemetry',
      action: () => jumpTo('/#work'),
    },
    {
      id: 'arsenal',
      category: '02. ARSENAL',
      label: 'Explore Living Tech Arsenal',
      hint: 'Interactive Node Graph',
      action: () => jumpTo('/#arsenal'),
    },
    {
      id: 'chronicles',
      category: '03. CHRONICLES',
      label: 'Read Engineering Chronicles',
      hint: 'Case studies & code',
      action: () => jumpTo('/#chronicles'),
    },
    {
      id: 'chess',
      category: '04. ARENA',
      label: 'Play Chess vs Mini-Bot / Tactical Puzzle',
      hint: 'Interactive Board',
      action: () => jumpTo('/games/chess'),
    },
    {
      id: 'music',
      category: '04. VAULT',
      label: 'Coding Frequency (Taylor · Ariana · Selena)',
      hint: 'Live search & playlists',
      action: () => jumpTo('/music'),
    },
    {
      id: 'books',
      category: '04. LIBRARY',
      label: 'Open Physical Library (6 Books)',
      hint: 'Visual mental models',
      action: () => jumpTo('/books'),
    },
    {
      id: 'logs',
      category: '05. FIELD LOGS',
      label: 'View Field Logs & Hackathons',
      hint: 'INNO-TECH 2025 & trips',
      action: () => jumpTo('/#field-logs'),
    },
    {
      id: 'services',
      category: 'SERVICES',
      label: 'View Services & Pricing',
      hint: 'AI Agents, Automation, Web',
      action: () => jumpTo('/services'),
    },
    {
      id: 'github',
      category: 'PROFILE',
      label: 'View GitHub & Code Repositories',
      hint: 'github.com/SurinderTech',
      action: () => jumpTo('https://github.com/SurinderTech'),
    },
    {
      id: 'contact',
      category: 'CONTACT',
      label: 'Book a Call / Initiate Contact',
      hint: 'Open Contact Drawer',
      action: () => {
        setPaletteOpen(false)
        setContactOpen(true)
      },
    },
    {
      id: 'audio',
      category: 'SYSTEM',
      label: isAmbientOn ? 'Mute Ambient Atmosphere' : 'Enable Ambient Atmosphere ♪',
      hint: 'Web Audio Synth',
      action: () => {
        toggleAmbient()
        setPaletteOpen(false)
      },
    },
  ]

  const filtered = actions.filter(
    a =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.category.toLowerCase().includes(query.toLowerCase()) ||
      a.hint.toLowerCase().includes(query.toLowerCase())
  )

  const copyEmail = () => {
    navigator.clipboard?.writeText('surinderkumar3182@gmail.com').catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
    try {
      await fetch(`${apiUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      }).catch(() => {})
    } catch {}
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <>
      {/* ⌘K Command Palette */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-[1100] bg-[#06090F]/80 backdrop-blur-md flex items-start justify-center pt-24 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.2 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl glass-panel shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[rgba(56,189,248,0.18)]">
                <span className="font-mono text-xs text-[#00E5FF]">⌘K</span>
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Jump to project, Chess, Music Vault, Books, or Contact..."
                  className="flex-1 bg-transparent text-sm text-[#E2E8F0] placeholder:text-[#94A3B8]/60 focus:outline-none font-body"
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  className="text-[11px] font-mono px-2 py-0.5 rounded border border-[rgba(56,189,248,0.2)] text-[#94A3B8] hover:text-[#E2E8F0]"
                >
                  ESC
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                {filtered.length === 0 ? (
                  <p className="text-center py-8 text-xs font-mono text-[#94A3B8]">
                    No matching world coordinates found.
                  </p>
                ) : (
                  filtered.map(item => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.action}
                      className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left hover:bg-[#00E5FF]/10 border border-transparent hover:border-[#00E5FF]/30 transition-all group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#06090F] border border-[rgba(56,189,248,0.2)] text-[#00E5FF] shrink-0">
                          {item.category}
                        </span>
                        <span className="text-sm text-[#E2E8F0] group-hover:text-[#00E5FF] truncate transition-colors">
                          {item.label}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-[#94A3B8] shrink-0">
                        {item.hint}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Contact Drawer */}
      <AnimatePresence>
        {contactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setContactOpen(false)}
            className="fixed inset-0 z-[1100] bg-[#06090F]/75 backdrop-blur-sm flex justify-end"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-md h-full bg-[#080E1A] border-l border-[rgba(56,189,248,0.22)] p-6 sm:p-8 overflow-y-auto flex flex-col justify-between shadow-2xl"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[11px] text-[#00E5FF] tracking-widest uppercase">
                      DIRECT COMM LINK
                    </p>
                    <h2 className="font-display text-2xl font-bold text-[#E2E8F0] mt-1">
                      Initiate Contact
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setContactOpen(false)}
                    className="w-9 h-9 rounded-full border border-[rgba(56,189,248,0.2)] flex items-center justify-center text-[#94A3B8] hover:text-[#00E5FF] hover:border-[#00E5FF]"
                    aria-label="Close contact drawer"
                  >
                    ✕
                  </button>
                </div>

                {/* Email Copy Box */}
                <div className="p-4 rounded-2xl glass-panel flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-[#94A3B8] uppercase">
                      Direct Email
                    </p>
                    <p className="text-sm font-mono text-[#E2E8F0] truncate">
                      surinderkumar3182@gmail.com
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="px-3 py-1.5 rounded-lg bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-[#00E5FF] text-xs font-mono shrink-0 hover:bg-[#00E5FF]/25 transition-colors"
                  >
                    {copied ? 'COPIED ✓' : 'COPY'}
                  </button>
                </div>

                {/* WhatsApp Instant CTA */}
                <a
                  href="https://wa.me/919797486509?text=Hi%20Surinder,%20I%20explored%20your%20portfolio%20and%20want%20to%20connect!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-xl bg-[#10B981] text-[#06090F] font-bold text-sm flex items-center justify-center gap-2.5 hover:brightness-110 transition-all"
                >
                  <WhatsAppLogo className="w-5 h-5" />
                  WhatsApp Direct · +91 97974 86509
                </a>

                {/* Full Brand Social Cards */}
                <div>
                  <p className="font-mono text-[11px] text-[#94A3B8] uppercase tracking-widest mb-3">
                    Verified Channels
                  </p>
                  <SocialLinks variant="cards" />
                </div>

                {/* Quick Message Form */}
                <div className="pt-2 border-t border-[rgba(56,189,248,0.14)]">
                  <p className="font-mono text-[11px] text-[#94A3B8] uppercase tracking-widest mb-3">
                    Send Brief / Intro Note
                  </p>
                  {sent ? (
                    <div className="p-5 rounded-xl glass-panel text-center">
                      <p className="font-mono text-xs text-[#10B981] mb-1">
                        TRANSMISSION RECEIVED ✓
                      </p>
                      <p className="text-sm text-[#E2E8F0]">
                        Surinder will reply within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3">
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                        placeholder="Your name / company"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#06090F] border border-[rgba(56,189,248,0.2)] text-sm text-[#E2E8F0] placeholder:text-[#94A3B8]/60 focus:outline-none focus:border-[#00E5FF]"
                      />
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#06090F] border border-[rgba(56,189,248,0.2)] text-sm text-[#E2E8F0] placeholder:text-[#94A3B8]/60 focus:outline-none focus:border-[#00E5FF]"
                      />
                      <textarea
                        required
                        rows={3}
                        value={form.message}
                        onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                        placeholder="Tell me about the AI product, role, or engineering challenge..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#06090F] border border-[rgba(56,189,248,0.2)] text-sm text-[#E2E8F0] placeholder:text-[#94A3B8]/60 focus:outline-none focus:border-[#00E5FF] resize-none"
                      />
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-[#00E5FF] text-[#06090F] font-bold text-sm hover:brightness-110 transition-all"
                      >
                        Send Transmission →
                      </button>
                    </form>
                  )}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[rgba(56,189,248,0.12)] flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                <span>PUNJAB, INDIA (IST)</span>
                <span className="text-[#10B981]">● ONLINE</span>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
