'use client'
import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { useAmbientAudio } from './AudioContext'
import CommandHudModals from './CommandHudModals'

const coordinates = [
  { label: '01. WORK', href: '/#work' },
  { label: '02. ARSENAL', href: '/#arsenal' },
  { label: '03. CHRONICLES', href: '/#chronicles' },
  { label: '04. ARENA & VAULT', href: '/#arena' },
  { label: '05. FIELD LOGS', href: '/#field-logs' },
  { label: '06. ORIGIN', href: '/#origin' },
]

export default function Navbar() {
  const {
    isAmbientOn,
    toggleAmbient,
    eqLevels,
    setPaletteOpen,
    setContactOpen,
  } = useAmbientAudio()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-[1320px] mx-auto h-16 glass-panel rounded-2xl px-4 sm:px-5 flex items-center justify-between gap-3 pointer-events-auto shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
          {/* Left Zone: Identity Anchor */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/"
              className="font-mono font-bold text-sm tracking-tight text-[#E2E8F0] hover:text-[#00E5FF] transition-colors"
            >
              SURINDER <span className="text-[#00E5FF]">//</span> TECH
            </Link>
            <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 font-mono text-[10px] text-[#10B981] tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              BUILDING AI SYSTEMS
            </span>
          </div>

          {/* Center Zone: 6 Core World Coordinates */}
          <nav className="hidden lg:flex items-center gap-1">
            {coordinates.map(item => (
              <Link
                key={item.label}
                href={item.href}
                className="px-2.5 py-1.5 rounded-lg font-mono text-[11px] tracking-wide text-[#94A3B8] hover:text-[#00E5FF] hover:bg-[#00E5FF]/10 transition-all whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Zone: Audio Equalizer, ⌘K Palette, Initiate Contact */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Ambient Audio Toggle + 4-bar Cyan Equalizer */}
            <button
              type="button"
              onClick={toggleAmbient}
              aria-label="Toggle ambient audio atmosphere"
              className={`hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border font-mono text-[10px] tracking-wider transition-all ${
                isAmbientOn
                  ? 'bg-[#00E5FF]/15 border-[#00E5FF]/50 text-[#00E5FF]'
                  : 'bg-[#06090F]/70 border-[rgba(56,189,248,0.2)] text-[#94A3B8] hover:text-[#E2E8F0]'
              }`}
            >
              <span>♪ ATMOSPHERE: {isAmbientOn ? 'ON' : 'OFF'}</span>
              <span className="flex items-end gap-[2px] h-3 w-4">
                {eqLevels.map((lvl, idx) => (
                  <span
                    key={idx}
                    className="w-[2.5px] rounded-full bg-[#00E5FF] transition-all duration-100"
                    style={{
                      height: `${Math.round(lvl * 100)}%`,
                      opacity: isAmbientOn ? 1 : 0.35,
                    }}
                  />
                ))}
              </span>
            </button>

            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#06090F]/80 border border-[rgba(56,189,248,0.22)] font-mono text-[11px] text-[#94A3B8] hover:text-[#00E5FF] hover:border-[#00E5FF]/50 transition-all"
            >
              <span>⌘K</span>
            </button>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/55 font-mono text-[11px] font-semibold text-[#00E5FF] hover:bg-[#00E5FF] hover:text-[#06090F] transition-all glow-cyan whitespace-nowrap"
            >
              INITIATE CONTACT ↗
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Toggle mobile menu"
              className="lg:hidden w-9 h-9 rounded-lg border border-[rgba(56,189,248,0.22)] flex items-center justify-center text-[#E2E8F0]"
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="lg:hidden max-w-[1320px] mx-auto mt-2 glass-panel rounded-2xl p-4 pointer-events-auto shadow-2xl"
            >
              <div className="grid grid-cols-2 gap-2 mb-3">
                {coordinates.map(item => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 rounded-xl bg-[#06090F]/70 border border-[rgba(56,189,248,0.16)] font-mono text-[11px] text-[#E2E8F0] hover:border-[#00E5FF] hover:text-[#00E5FF]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleAmbient()
                    setMobileOpen(false)
                  }}
                  className="flex-1 py-2.5 rounded-xl border border-[rgba(56,189,248,0.22)] font-mono text-[11px] text-[#00E5FF]"
                >
                  ♪ ATMOSPHERE: {isAmbientOn ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    setContactOpen(true)
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#00E5FF] text-[#06090F] font-mono text-[11px] font-bold"
                >
                  CONTACT ↗
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandHudModals />
    </>
  )
}
