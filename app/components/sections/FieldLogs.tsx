'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { galleryPhotos } from '@/app/data/world'

const TABS = ['ALL LOGS', 'HACKATHONS', 'BUILDER SHOOTS', 'LIVE DEMOS'] as const

export default function FieldLogs() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('ALL LOGS')
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  const filtered =
    tab === 'ALL LOGS'
      ? galleryPhotos
      : galleryPhotos.filter(p => p.category === tab)

  useEffect(() => {
    if (activeIdx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null)
      else if (e.key === 'ArrowRight')
        setActiveIdx(i => (i === null ? null : (i + 1) % filtered.length))
      else if (e.key === 'ArrowLeft')
        setActiveIdx(i =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        )
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIdx, filtered.length])

  const activePhoto = activeIdx !== null ? filtered[activeIdx] : null

  return (
    <section
      id="field-logs"
      className="py-24 border-t border-[rgba(56,189,248,0.14)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="section-label mb-3">05 // FIELD LOGS</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em]">
              In The <span className="gradient-text">Arena</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TABS.map(t => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTab(t)
                  setActiveIdx(null)
                }}
                className={`px-3.5 py-2 rounded-full font-mono text-[11px] border transition-all ${
                  tab === t
                    ? 'bg-[#00E5FF] text-[#06090F] border-[#00E5FF] font-bold'
                    : 'bg-[#0E1624]/70 text-[#94A3B8] border-[rgba(56,189,248,0.2)] hover:text-[#E2E8F0]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Bento Gallery with Viewfinder HUD Overlays */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              onClick={() => setActiveIdx(idx)}
              className="break-inside-avoid group relative w-full text-left rounded-2xl overflow-hidden border border-[rgba(56,189,248,0.2)] bg-[#06090F] block"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
              />

              {/* Camera Viewfinder HUD Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#06090F]/95 via-[#06090F]/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 p-4 flex flex-col justify-between">
                {/* Viewfinder brackets */}
                <div className="flex items-center justify-between font-mono text-[10px] text-[#00E5FF]">
                  <span className="px-2 py-0.5 rounded bg-[#06090F]/80 border border-[#00E5FF]/40">
                    [REC // FIELD LOG 0{idx + 1}]
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40">
                    {item.outcome}
                  </span>
                </div>

                <div>
                  <p className="font-mono text-[10px] text-[#94A3B8]">
                    {item.date} · 📍 {item.location}
                  </p>
                  <p className="font-display text-lg font-bold text-[#E2E8F0]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-1 line-clamp-2">
                    {item.story}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Cinematic Full-Resolution Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-[1100] bg-[#06090F]/95 backdrop-blur-md p-4 sm:p-8 flex flex-col justify-between"
          >
            <div
              className="max-w-6xl w-full mx-auto flex items-center justify-between"
              onClick={e => e.stopPropagation()}
            >
              <div>
                <p className="font-mono text-xs text-[#00E5FF]">
                  [FIELD LOG] · {activePhoto.category} · {activePhoto.date}
                </p>
                <h3 className="font-display text-xl font-bold text-[#E2E8F0]">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                className="w-10 h-10 rounded-full border border-[rgba(56,189,248,0.3)] text-[#E2E8F0] hover:border-[#00E5FF]"
              >
                ✕
              </button>
            </div>

            <div
              className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-6 my-4 max-w-6xl w-full mx-auto overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[72vh] max-w-full rounded-2xl border border-[rgba(56,189,248,0.25)] object-contain"
              />
              <div className="lg:w-80 glass-panel rounded-2xl p-5 space-y-2 shrink-0">
                <span className="inline-block font-mono text-[10px] px-2.5 py-1 rounded bg-[#10B981]/15 text-[#10B981]">
                  {activePhoto.outcome}
                </span>
                <p className="font-mono text-xs text-[#94A3B8]">
                  📍 {activePhoto.location}
                </p>
                <p className="text-sm text-[#E2E8F0] leading-relaxed">
                  {activePhoto.story}
                </p>
              </div>
            </div>

            <div
              className="max-w-6xl w-full mx-auto flex items-center justify-between font-mono text-xs"
              onClick={e => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveIdx(i =>
                    i === null ? null : (i - 1 + filtered.length) % filtered.length
                  )
                }
                className="px-4 py-2 rounded-xl glass-panel text-[#E2E8F0] hover:border-[#00E5FF]"
              >
                ← PREV
              </button>
              <span className="text-[#94A3B8]">
                {(activeIdx ?? 0) + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveIdx(i =>
                    i === null ? null : (i + 1) % filtered.length
                  )
                }
                className="px-4 py-2 rounded-xl glass-panel text-[#E2E8F0] hover:border-[#00E5FF]"
              >
                NEXT →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
