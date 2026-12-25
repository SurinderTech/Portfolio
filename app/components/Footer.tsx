'use client'
import { useEffect, useState } from 'react'
import { useAmbientAudio } from './AudioContext'
import { SocialLinks } from './SocialLinks'

export default function Footer() {
  const { setContactOpen } = useAmbientAudio()
  const [copied, setCopied] = useState(false)
  const [istTime, setIstTime] = useState('--:-- IST')

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
        setIstTime(`${formatted} IST`)
      } catch {
        setIstTime('IST')
      }
    }
    updateClock()
    const id = setInterval(updateClock, 1000)
    return () => clearInterval(id)
  }, [])

  const copyEmail = () => {
    navigator.clipboard?.writeText('surinderkumar3182@gmail.com').catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2600)
  }

  return (
    <footer className="py-16 border-t border-[rgba(56,189,248,0.18)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Full-Width Glassmorphic Terminal Exit Callout */}
        <div className="glass-panel rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs text-[#00E5FF] tracking-widest uppercase">
              TERMINAL EXIT // READY TO BUILD
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#E2E8F0] tracking-[-0.02em]">
              Have an ambitious AI product or engineering challenge? Let&apos;s build it.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={copyEmail}
              className="px-5 py-3.5 rounded-xl bg-[#06090F] border border-[rgba(56,189,248,0.3)] font-mono text-xs text-[#E2E8F0] hover:border-[#00E5FF] transition-all"
            >
              {copied ? 'COPIED TO CLIPBOARD ✓' : 'COPY EMAIL: surinderkumar3182@gmail.com'}
            </button>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="px-6 py-3.5 rounded-xl bg-[#00E5FF] text-[#06090F] font-mono text-xs font-bold hover:brightness-110 transition-all glow-cyan"
            >
              Schedule a 15-Min Intro ↗
            </button>
          </div>
        </div>

        {/* Direct Full-Logo Links + Lichess */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SocialLinks variant="pills" showHandle />
          <a
            href="https://lichess.org"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full glass-panel font-mono text-xs text-[#94A3B8] hover:text-[#00E5FF] transition-colors"
          >
            ♟️ Lichess / Chess Arena
          </a>
        </div>

        {/* Bottom Telemetry Bar */}
        <div className="pt-6 border-t border-[rgba(56,189,248,0.14)] flex flex-col md:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[#94A3B8]">
          <span>DESIGNED &amp; ENGINEERED BY SURINDER // SURINDERTECH</span>
          <span>LOCAL TIME: {istTime}</span>
          <span className="text-[#10B981]">● STATUS: ALL SYSTEMS OPERATIONAL</span>
        </div>
      </div>
    </footer>
  )
}
